# Plugin Marketplaces

A plugin marketplace is a plugin catalog file used to distribute and manage CodeBuddy Code extensions. Through marketplaces, you can discover and install plugins from different sources without building them yourself.

## Core Features

- **Centralized Discovery**: Browse plugins from multiple sources in one place
- **Version Management**: Automatically track and update plugin versions
- **Auto-Update**: Support enabling auto-update to periodically sync marketplace content
- **Team Distribution**: Share required plugins within organizations
- **Flexible Sources**: Support for GitHub repositories, Git URLs, local paths, and HTTP URLs
- **Two-Step Flow**: Add a marketplace first, then install individual plugins

## Runtime Projection and Management Ownership

Agent CLI's initial plugin projection is cache-first: the process reads only `enabledPlugins` from each settings scope, the `installed_plugins.json` registry, and the immutable plugin cache referenced by that registry. The initial projection does not scan marketplaces, access remote sources, or repair or migrate on-disk state. The dependency closure of enabled plugins is also resolved only from the same registry and cache.

An Agent CLI runtime with management permissions starts one background reconcile after the initial projection is committed. It synchronizes marketplaces, installs missing plugins, migrates legacy caches, applies policies, and cleans up orphaned state. After committing, it submits the active plugin snapshot through the same serialized transaction queue so that management and projection passes do not overlap. Within the transaction, MCP/LSP and Product projections are prepared in parallel; after the Product projection is committed, Command, Output Style, and Agent are rebuilt in parallel. If the active snapshot produced by the background reconcile is unchanged, downstream components are not reprojected; when it changes, only affected components are refreshed. After the initial projection assumes management ownership, a change to the persisted `enabledPlugins` or `extraKnownMarketplaces` content immediately queues a full configured reconcile in the same long-running runtime. Direct edits to settings files from outside the process are also handled by ConfigWatchService, which invalidates the cache and emits the same settings change. Repeated changes are coalesced through generation + single-flight, so cache materialization does not need to wait until the next task is created.

`install` and `enable` have different semantics. An explicit `plugin install` synchronously resolves dependencies, writes to the versioned `cache/<marketplace>/<plugin>/<version>`, commits `installed_plugins.json`, and writes the enabled state by standard default. `plugin enable` only declares desired state: even if the plugin can already be discovered from a Marketplace but has not yet been installed, the enable operation does not write the cache or registry. After a short-lived `plugin enable` command exits, the next regular Agent startup performs the reconcile; in a long-running Host, the settings-change reconcile described above immediately takes over materialization. This keeps the install, enable, and startup boundaries consistent.

`plugin update` likewise follows the immutable semantics of the versioned cache. If the version declared by the Marketplace matches the currently installed version, it is treated as up to date without rewriting the cache, registry, or dependency state. When the declared version changes, a new version directory is written and the registry is switched atomically, while existing Sessions continue to reference the old directory. Only an `unknown` cache for which neither a declared version nor a Git SHA can actually be obtained may attempt an in-place refresh. If other Session markers still exist, the old contents and their payload metadata are retained and the refresh is deferred to a later update/reconcile; a safe deferral is not returned as HTTP 500. This keeps the update and cache boundaries consistent.

Long-running hosts can also call `POST /api/v1/plugins/reconcile` to idempotently materialize the complete configured state declared by Product/settings and rebuild the runtime projection afterward. This endpoint does not accept a host name, marketplace name, or local path, so it does not create a WorkBuddy-specific management branch. Concurrent requests share the same underlying pass. HTTP waiters have a fixed upper bound; a timeout or client disconnect ends only the current wait and does not cancel the underlying materialization, which remains protected by a cross-process lock. Later requests can still join or retry. Marketplace/cache state that was atomically committed before a strict aggregate failure is projected first as a partial/last-good state. When the same route receives a body containing `requiredPluginIds`, its semantics are the opposite: it only projects and strictly validates the already committed roots and dependency closure; it does not install plugins, update Marketplaces, or write cache/registry/settings. If a startup/settings producer is already running, validation may join that existing flight once and then recheck. Validation itself never creates a new management write merely because a task is starting.

Regular TUI, `--print`, headless, stream-json, ACP, and serve invocations share the same initial boundary: at startup they build the complete runtime projection from the committed registry/cache and wait for that projection to complete before the first actual Agent dispatch. They do not insert a foreground Marketplace download based on the protocol mode or defer downstream projection until a Session control request. A missing cache or load failure for one plugin only leaves that plugin absent and records a plugin error; other plugins and the Agent continue to run. The background reconcile restores the missing plugin and reprojects after committing it. Hosts such as WorkBuddy that declare explicit required roots for the current Session should prepare the cache during configuration/install/startup and perform only read-only validation before starting the worker. After the process starts, it consumes that committed state directly instead of repeating reconcile before `session/new|load|resume`. With explicit `--no-plugin-management`, Agent CLI builds the complete projection only from the existing registry/cache and performs no management writes.

A Directory Marketplace follows standard installation semantics: the marketplace registration record retains the source directory, but installed plugins still go through standard dependency resolution, are materialized into `cache/<marketplace>/<plugin>/<version>`, and are then committed to `installed_plugins.json`. At runtime, plugins are loaded only from that versioned snapshot; the mutable marketplace source is not treated directly as an installed plugin. Directory and remote marketplaces declared by Product reuse this flow, and processes with management permissions idempotently restore missing cache/registry state.

`--no-plugin-management` is a generic explicit read-only switch intended only for special runtimes where the host can already guarantee a complete registry/cache closure. In this mode, marketplace and plugin installation, update, removal, enablement, disablement, and repair APIs are rejected before any I/O. Regular CLI and Session runtimes retain standard management capabilities by default; Agent CLI does not switch to this mode automatically based on host branding or topology.

Marketplace write operations acquire cross-process locks by `source → stable storage name`. An add operation holds the source lock before any clone, download, or swap and checks again for duplicates by normalized source while holding the lock, closing the TOCTOU window between concurrent check and install operations. A remote add first writes to a separate staging directory and cleans up the old directory only after the registry commit succeeds. Concurrent updates in the same process share one remote synchronization, while cross-process update and remove operations follow the same lock order. Removing a marketplace cleans up all of its registry/settings records in user, project, and local scopes, along with orphaned caches, plugin configuration, and MCP OAuth credentials. Product-managed built-in marketplaces cannot be removed or replaced through ordinary operations.

Remote marketplaces also have a single lifecycle owned by Agent CLI: Product declares only `source`, `url`, and optional `versionUrl` and `autoUpdate` values. ZIP sources check freshness in the order `versionUrl → ZIP URL version → ETag/Last-Modified`; routine automatic updates do not clear this check metadata or force a download. ZIP freshness applies only when `marketplace.json` and every local plugin directory declared in it are complete. Any missing directory bypasses the version/ETag short-circuit and downloads a complete snapshot again. Both ZIP and URL sources finish downloading and fully validating their manifests in a separate directory before atomically replacing the live source. If any plugin manifest in a URL source fails validation, the entire refresh fails and no partial directory is published. Git sources likewise perform a shallow clone and full manifest validation next to the live checkout, then use backup + rename to promote it atomically only after a new commit is ready. The same commit is a no-op, and clone, authentication, network, or manifest failures preserve the old checkout. If any remote registry record points to a missing or incomplete local source snapshot, the background reconcile treats it as requiring rematerialization rather than considering it installed merely because the source metadata matches. If a declarative Directory source is temporarily unavailable, its registration record and existing plugin cache are conservatively retained instead of overwriting the last-good state with an empty directory. A failed refresh does not commit a new marketplace record or rewrite the installed registry/cache; the existing version continues to run as last-good. Installed plugins from a marketplace are rematerialized only when its source content actually changes. Declarative source replacement and recovery from interrupted state reuse the same materialization path instead of changing only marketplace metadata and leaving an old plugin cache behind. `force` is only for explicit user recovery or diagnostics, not an alternative host updater.

Stable marketplace names declared by Product take precedence over historical URL-derived aliases for the same source: the standard registration transaction retires an old alias after committing the new record. Agent CLI does not recognize WorkBuddy, Desktop, or any other platform brand; hosts should not maintain an additional version file, timer, or forced-refresh RPC.

## Official Marketplace

The official marketplace is available automatically when CodeBuddy Code starts. Run `/plugin` and open the **Discover** tab to browse available plugins.

### Installing Plugins from the Official Marketplace

Use the following command to install a plugin from the official marketplace:

```bash
/plugin install <plugin-name>@<official-marketplace-name>
```

For example, to install the GitHub integration:

```bash
/plugin install github@codebuddy-plugins-official
```

## Adding a Marketplace

Use the `/plugin marketplace add` command to add marketplaces from different sources.

> 💡 **Shortcut**: You can use `/plugin market` instead of `/plugin marketplace`, and `rm` instead of `remove`

### GitHub Repositories

Add a GitHub repository that contains a `.codebuddy-plugin/marketplace.json` file, using the `owner/repo` format:

```bash
/plugin marketplace add your-org/codebuddy-plugins
```

### Other Git Hosts

Add repositories from GitLab, Bitbucket, or other Git services:

Using HTTPS:
```bash
/plugin marketplace add https://gitlab.com/company/plugins.git
```

Using SSH:
```bash
/plugin marketplace add git@gitlab.com:company/plugins.git
```

Specify a particular branch or tag:
```bash
/plugin marketplace add https://gitlab.com/company/plugins.git#v1.0.0
```

### Local Paths

Add a local directory or a `marketplace.json` file (for development and testing):

```bash
# Add a local directory containing .codebuddy-plugin/marketplace.json
/plugin marketplace add ./my-marketplace

# Directly add a marketplace.json file path
/plugin marketplace add ./path/to/marketplace.json
```

### Remote URLs

Add a hosted `marketplace.json` file through an HTTP(S) URL:

```bash
/plugin marketplace add https://example.com/marketplace.json
```

> ⚠️ **Note**: URL-based marketplaces have some limitations compared with Git-based marketplaces. If you run into a "path not found" error while installing a plugin, see [Troubleshooting](#relative-path-issues-in-url-based-marketplaces)

## Installing Plugins

After adding a marketplace, you can install plugins directly (installed to the user scope by default):

```bash
/plugin install <plugin-name>@<marketplace-name>
```

### Choosing an Installation Scope

Use the interactive interface to choose an [installation scope](./plugins-reference.md#ii-plugin-installation-scopes):

1. Run `/plugin` to open the plugin manager
2. Open the **Discover** tab
3. Press **Enter** on a plugin to view the scope options:
   - **User scope** (default): Install for yourself across all projects
   - **Project scope**: Install for all collaborators in this repository (added to `.codebuddy/settings.json`)
   - **Local scope**: Install for yourself in this repository only (not shared with collaborators)
   - **Managed scope**: Installed by an administrator through [managed settings](./settings.md#plugin-settings) (cannot be changed)

> 📌 **Tip**: Run `/plugin` and open the **Installed** tab to view plugins grouped by scope

## Managing Installed Plugins

Run `/plugin` and open the **Installed** tab to view, enable, disable, or uninstall plugins. Type text to filter the plugin list.

### Quick Management Commands

Disable a plugin (without uninstalling):
```bash
/plugin disable <plugin-name>@<marketplace-name>
```

Re-enable a disabled plugin:
```bash
/plugin enable <plugin-name>@<marketplace-name>
```

Fully uninstall a plugin:
```bash
/plugin uninstall <plugin-name>@<marketplace-name>
```

Specify a particular scope:
```bash
/plugin install <plugin-name>@<marketplace-name> --scope project
/plugin uninstall <plugin-name>@<marketplace-name> --scope project
```

### Applying Changes Without Restarting

After installing, enabling, or disabling plugins, run `/reload-plugins` to load all changes without restarting:

```bash
/reload-plugins
```

CodeBuddy Code reloads all active plugins and displays statistics for the number of plugins, skills, agents, hooks, plugin MCP servers, and plugin LSP servers.

## Managing Marketplaces

Manage marketplaces through the interactive `/plugin` interface or from the command line.

### Managing in the Interactive Interface

Run `/plugin` and open the **Marketplaces** tab to:

- View all added marketplaces with their sources and status
- Add a new marketplace
- Update the marketplace list to get the latest plugins
- Remove marketplaces you no longer need

### Managing from the Command Line

List all configured marketplaces:
```bash
/plugin marketplace list
```

Refresh a marketplace's plugin list:
```bash
/plugin marketplace update <marketplace-name>
```

Remove a marketplace:
```bash
/plugin marketplace remove <marketplace-name>
```

> ⚠️ **Warning**: Removing a marketplace uninstalls all plugins installed from it

### Configuring Auto-Update

CodeBuddy Code can automatically update marketplaces and their installed plugins at startup. When marketplace auto-update is enabled, CodeBuddy Code refreshes marketplace data and updates installed plugins to the latest versions. If any plugin is updated, you see a notification prompting you to run `/reload-plugins`.

**Toggle auto-update for a single marketplace through the UI**:

1. Run `/plugin` to open the plugin manager
2. Select **Marketplaces**
3. Select a marketplace from the list
4. Select **Enable auto-update** or **Disable auto-update**

The official marketplace has auto-update enabled by default. Third-party and local development marketplaces have auto-update disabled by default.

**Disable all auto-updates**:

Setting the `DISABLE_AUTOUPDATER` environment variable disables auto-updates for CodeBuddy Code and all plugins. See [Auto-Update](./env-vars.md#telemetry-and-reporting).

**Keep plugin auto-updates while disabling CodeBuddy Code auto-updates**:

Set `FORCE_AUTOUPDATE_PLUGINS=1` and `DISABLE_AUTOUPDATER=1`:

```bash
export DISABLE_AUTOUPDATER=1
export FORCE_AUTOUPDATE_PLUGINS=1
```

This lets you manage CodeBuddy Code updates manually while still receiving plugin updates automatically.

## Official Marketplace Contents

The official marketplace contains plugins in several categories:

### Code Intelligence

Code intelligence plugins enable CodeBuddy Code's built-in LSP tools, so the AI can jump to definitions, find references, inspect type errors, and more. These plugins configure [Language Server Protocol](https://microsoft.github.io/language-server-protocol/) connections, the same code intelligence you get in VS Code.

These plugins require a language server binary installed on your system. If a language server is already installed, CodeBuddy Code may prompt you to install the matching plugin when you open a project.

| Language | Plugin | Required binary |
|------|------|----------------|
| C/C++ | `clangd-lsp` | `clangd` |
| C# | `csharp-lsp` | `csharp-ls` |
| Go | `gopls-lsp` | `gopls` |
| Java | `jdtls-lsp` | `jdtls` |
| Kotlin | `kotlin-lsp` | `kotlin-language-server` |
| Lua | `lua-lsp` | `lua-language-server` |
| PHP | `php-lsp` | `intelephense` |
| Python | `pyright-lsp` | `pyright-langserver` |
| Rust | `rust-analyzer-lsp` | `rust-analyzer` |
| Swift | `swift-lsp` | `sourcekit-lsp` |
| TypeScript | `typescript-lsp` | `typescript-language-server` |

You can also [create your own LSP plugin](./plugins-reference.md#_5-lsp-servers) for other languages

> ⚠️ **Note**: If you see `Executable not found in $PATH` in the `/plugin` errors tab, install the required binary from the table above.

#### What Code Intelligence Plugins Do

Once a code intelligence plugin is installed and the language server binary is available, CodeBuddy Code gains two capabilities:

* **Automatic diagnostics**: After every edit, the language server automatically analyzes the change and reports errors and warnings. CodeBuddy Code can see type errors, missing imports, and syntax problems without running a compiler or linter. If it introduces an error, it notices and fixes it in the same turn. This works without any configuration. Press **Ctrl+O** to view diagnostics inline.
* **Code navigation**: CodeBuddy Code can use the language server to jump to definitions, find references, get type information, and more. These operations provide more precise navigation than grep-based search, although availability may vary by language and environment.

If you run into problems, see [Code Intelligence Issues](#code-intelligence-issues)

### External Integrations

These plugins bundle preconfigured [MCP servers](./mcp.md), so you can connect CodeBuddy Code to external services without manual setup:

* **Source control**: `github`, `gitlab`
* **Project management**: `atlassian` (Jira/Confluence), `asana`, `linear`, `notion`
* **Design**: `figma`
* **Infrastructure**: `vercel`, `firebase`, `supabase`
* **Communication**: `slack`
* **Monitoring**: `sentry`

### Development Workflows

Plugins that add commands and agents for common development tasks:

* **commit-commands**: Git commit workflows, including committing, pushing, and PR creation
* **pr-review-toolkit**: Specialized agents for reviewing pull requests
* **plugin-dev**: A toolkit for creating your own plugins

### Output Styles

Customize how CodeBuddy Code responds:

* **explanatory-output-style**: Educational insights about implementation choices
* **learning-output-style**: An interactive learning mode for skill building

## Try It: Add a Third-Party Marketplace

In addition to the official marketplace, you can add third-party marketplaces for more plugins. The complete workflow is below:

### 1. Add a Marketplace

Add a marketplace by running the `plugin marketplace add` command from inside CodeBuddy Code:

```bash
/plugin marketplace add your-org/codebuddy-plugins
```

This downloads the marketplace catalog and makes its plugins available to you.

### 2. Browse Available Plugins

Run `/plugin` to open the plugin manager. This opens a tabbed interface where you can switch tabs with **Tab** (or **Shift+Tab** to move backward):

* **Discover**: Browse available plugins across all marketplaces
* **Installed**: View and manage installed plugins
* **Marketplaces**: Add, remove, or update marketplaces
* **Errors**: View any plugin loading errors

Open the **Discover** tab to see plugins from the marketplace you just added.

### 3. Install a Plugin

Select a plugin to view its details, then choose an installation scope:

* **User scope**: Install for yourself across all projects
* **Project scope**: Install for all collaborators in this repository
* **Local scope**: Install for yourself in this repository only

For example, select **commit-commands** (a plugin that adds Git workflow commands) and install it at user scope.

You can also install directly from the command line:

```bash
/plugin install commit-commands@your-org-codebuddy-plugins
```

See [Configuring Scopes](./plugins-reference.md#ii-plugin-installation-scopes) to learn more about scopes.

### 4. Use the New Plugin

After installing, run `/reload-plugins` to activate the plugin. Plugin commands are namespaced by plugin name, so **commit-commands** provides commands such as `/commit-commands:commit`.

Try it by modifying a file and running:

```bash
/commit-commands:commit
```

This stages your changes, generates a commit message, and creates a commit.

Every plugin works differently. Check the plugin description in the **Discover** tab or its homepage to learn about the commands and features it provides.

## Team Marketplace Configuration

Team administrators can automatically install marketplaces for a project by adding marketplace configuration to `.codebuddy/settings.json`. When team members trust the repository folder, CodeBuddy Code prompts them to install these marketplaces and plugins.

Add `extraKnownMarketplaces` to the project's `.codebuddy/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "my-team-tools": {
      "source": {
        "source": "github",
        "repo": "your-org/codebuddy-plugins"
      }
    }
  }
}
```

For the complete configuration options (including `extraKnownMarketplaces` and `enabledPlugins`), see [Plugin Settings](./settings.md#plugin-settings)

## Security

Plugins and marketplaces are highly trusted components that can execute arbitrary code on your machine with your user privileges. Install plugins and add marketplaces only from sources you trust. Organizations can use [managed marketplace restrictions](./settings.md#extraknownmarketplaces) to limit the marketplaces users are allowed to add.

## Troubleshooting

### The /plugin Command Is Not Recognized

If you see "unknown command" or the `/plugin` command does not appear:

1. **Check the version**: Run `codebuddy --version` to see the installed version
2. **Update CodeBuddy Code**:
   * **npm**: `npm update -g @tencent-ai/codebuddy-code`
   * **Local installer**: Re-run the installation command in [Installation](./installation.md)
3. **Restart CodeBuddy Code**: After updating, restart the terminal and run `codebuddy` again

### Common Issues

* **Marketplace fails to load**: Verify the URL is accessible and `.codebuddy-plugin/marketplace.json` exists at the path
* **Plugin installation fails**: Check that the plugin source URL is accessible and the repository is public (or that you have access)
* **Files not found after installation**: Plugins are copied into a cache, so file paths that reference files outside the plugin directory do not work
* **Plugin skills do not appear**: Clear the cache with `rm -rf ~/.codebuddy/plugins/cache`, restart CodeBuddy Code, and reinstall the plugin

For more troubleshooting options, see the [complete troubleshooting guide](./troubleshooting.md). For debugging tools, see [Debugging and Development Tools](./plugins-reference.md#vii-debugging-and-development-tools)

### Code Intelligence Issues

* **Language server does not start**: Verify the binary is installed and on `$PATH`. Check the `/plugin` errors tab for details
* **High memory usage**: Language servers such as `rust-analyzer` and `pyright` can consume a lot of memory on large projects. If you run into memory problems, disable the plugin with `/plugin disable <plugin-name>` and rely on CodeBuddy Code's built-in search tools
* **False-positive diagnostics in a monorepo**: If the workspace is configured incorrectly, the language server may report unresolved import errors for internal packages. This does not affect CodeBuddy Code's ability to edit code

### Relative Path Issues in URL-Based Marketplaces

A URL-based marketplace is a catalog distribution mechanism: Agent CLI fetches `marketplace.json` and fetches `plugin.json` for relative-path entries, but it cannot recursively mirror arbitrary plugin files through HTTP directory listings. Therefore, relative paths can be used only by plugins whose functionality is fully inlined in the manifest. Plugins that include skills, commands, hooks, or local code should declare a materializable remote source such as Git or NPM in their entries, or publish the entire marketplace through Git or ZIP. This makes the boundary between the catalog and plugin payload explicit and prevents a downloaded `plugin.json` from being mistaken for a complete plugin directory.

## Creating Your Own Marketplace

### Creating the Marketplace File

Create `.codebuddy-plugin/marketplace.json` in the repository:

```json
{
  "name": "company-tools",
  "owner": {
    "name": "DevTools Team",
    "email": "[email protected]"
  },
  "plugins": [
    {
      "name": "code-formatter",
      "source": "./plugins/formatter",
      "description": "Automatic code formatting on save",
      "version": "2.1.0"
    },
    {
      "name": "deployment-tools",
      "source": {
        "source": "github",
        "repo": "company/deploy-plugin"
      },
      "description": "Deployment automation tools"
    }
  ]
}
```

For the complete marketplace and plugin configuration options, see [Plugin Reference](./plugins-reference.md).

### Marketplace Schema

#### Required Fields

| Field | Type | Description |
|------|------|------|
| name | string | Marketplace identifier (kebab-case, no spaces) |
| owner | object | Marketplace maintainer information |
| plugins | array | List of available plugins |

#### Optional Metadata Fields

| Field | Type | Description |
|------|------|------|
| description | string | Brief marketplace description |
| version | string | Marketplace version |

### Plugin Entry Configuration

#### Required Fields

| Field | Type | Description |
|------|------|------|
| name | string | Plugin identifier (kebab-case, no spaces) |
| source | string/object | Plugin source location |
| description | string | Brief plugin description |

#### Optional Metadata Fields

| Field | Type | Description |
|------|------|------|
| version | string | Plugin version |
| author | object | Plugin author information |
| homepage | string | Plugin homepage or documentation URL |
| repository | string | Source code repository URL |
| license | string | SPDX license identifier (e.g., MIT, Apache-2.0) |
| keywords | array | Tags for plugin discovery and categorization |
| category | string | Plugin category |
| strict | boolean | Require plugin.json in plugin folder (default: true) |

#### Component Configuration Fields

| Field | Type | Description |
|------|------|------|
| commands | string/array | Custom path to command files or directories |
| agents | string/array | Custom path to agent files |
| skills | string/array | Custom path to skill files |
| hooks | string/object | Custom hooks configuration or hooks file path |
| mcpServers | string/object | MCP server configuration or MCP config path |

**About the strict field**:

- `strict: true` (default): Plugin must contain a `plugin.json` manifest file, marketplace fields supplement these values
- `strict: false`: `plugin.json` is optional. If missing, the marketplace entry serves as the complete plugin manifest

### Plugin Source Types

#### 1. Relative Path (Local)

For plugins in the same repository:

```json
{
  "name": "my-plugin",
  "source": "./plugins/my-plugin",
  "description": "My local plugin"
}
```

#### 2. GitHub Repository

```json
{
  "name": "github-plugin",
  "source": {
    "source": "github",
    "repo": "owner/plugin-repo"
  },
  "description": "Plugin from GitHub"
}
```

#### 3. Git URL

```json
{
  "name": "git-plugin",
  "source": {
    "source": "url",
    "url": "https://gitlab.com/team/plugin.git"
  },
  "description": "Plugin from Git URL"
}
```

### Advanced Plugin Entry Example

```json
{
  "name": "enterprise-tools",
  "source": {
    "source": "github",
    "repo": "company/enterprise-plugin"
  },
  "description": "Enterprise workflow automation tools",
  "version": "2.1.0",
  "author": {
    "name": "Enterprise Team",
    "email": "[email protected]"
  },
  "homepage": "https://docs.company.com/plugins/enterprise-tools",
  "repository": "https://github.com/company/enterprise-plugin",
  "license": "MIT",
  "keywords": ["enterprise", "workflow", "automation"],
  "category": "productivity",
  "commands": [
    "./commands/core/",
    "./commands/enterprise/",
    "./commands/experimental/preview.md"
  ],
  "agents": [
    "./agents/security-reviewer.md",
    "./agents/compliance-checker.md"
  ],
  "skills": [
    "./skills/deployment.md",
    "./skills/monitoring.md"
  ],
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [{
          "type": "command",
          "command": "${CODEBUDDY_PLUGIN_ROOT}/scripts/validate.sh"
        }]
      }
    ]
  },
  "mcpServers": {
    "enterprise-db": {
      "command": "${CODEBUDDY_PLUGIN_ROOT}/servers/db-server",
      "args": ["--config", "${CODEBUDDY_PLUGIN_ROOT}/config.json"]
    }
  },
  "strict": false
}
```

**Note**: `${CODEBUDDY_PLUGIN_ROOT}` is an environment variable that resolves to the plugin's installation directory.

## Hosting and Distributing Marketplaces

### 1. Hosting on GitHub (Recommended)

**Steps**:

1. Create a repository: Set up a new repository for the marketplace
2. Add the marketplace file: Create `.codebuddy-plugin/marketplace.json` and define plugins
3. Share with your team: Team members add it using `/plugin marketplace add owner/repo`

**Advantages**: Built-in version control, issue tracking, and team collaboration features

### 2. Hosting on Other Git Services

Any git hosting service can be used for marketplace distribution. For example, using GitLab:

```bash
/plugin marketplace add https://gitlab.com/company/plugins.git
```

### 3. Hosting via HTTP URL

You can host the marketplace.json file on any HTTP(S) server:

```bash
/plugin marketplace add https://example.com/path/to/marketplace.json
```

### 4. Using Local Marketplaces for Development

Test marketplaces locally before distribution:

```bash
# Add a local marketplace for testing
/plugin marketplace add ./my-local-marketplace

# Test plugin installation
/plugin install test-plugin@my-local-marketplace
```

## Marketplace Management Operations

### List Known Marketplaces

```bash
/plugin marketplace list
```

Displays all configured marketplaces along with their sources and status.

### Update Marketplace Metadata

```bash
/plugin marketplace update marketplace-name
```

Refreshes the plugin list and metadata from the marketplace source.

### Remove a Marketplace

```bash
/plugin marketplace remove marketplace-name
```

Removes the marketplace from configuration.

**⚠️ Warning**: Removing a marketplace will uninstall all plugins installed from it.

### Managing Auto-Updates

You can enable auto-update for marketplaces, and CodeBuddy Code checks and updates enabled marketplaces automatically at startup.

**Built-in marketplaces**: Auto-update is enabled by default

**Third-party marketplaces**: Auto-update is disabled by default and can be enabled in the following ways:

#### Method 1: Enable globally through an environment variable

Enable auto-update for all third-party marketplaces:

```bash
export CODEBUDDY_AUTO_UPDATE_THIRD_PARTY_MARKETPLACES=true
codebuddy
```

#### Method 2: Manage each marketplace through the UI

1. Run the `/plugin` command to open the plugin management interface
2. Select "Marketplaces" to view the marketplace list
3. Select the marketplace you want to configure
4. Select "Enable auto-update" or "Disable auto-update" to toggle the status

**Auto-Update Mechanism**:

- Executed with a 5-second delay on startup, does not affect main flow
- Only updates marketplaces that haven't been updated in over 24 hours
- Updates between multiple marketplaces are spaced 2 seconds apart to avoid resource contention
- Update failures do not affect other marketplaces, errors are logged

**Priority**: The environment variable takes precedence over an individual marketplace's UI toggle.

## Implementation Details

### Marketplace Types

CodeBuddy Code supports the following marketplace types:

1. **Directory (Local Directory)**: Load plugins from the local filesystem
2. **GitHub**: Clone and update plugins from GitHub repositories
3. **Git**: Clone and update plugins from any Git repository
4. **URL (HTTP)**: Download marketplace.json from HTTP(S) URLs

### Marketplace Factory Pattern

The `MarketplaceFactory` creates different marketplace instances based on configuration:

```typescript
// Create the corresponding marketplace instance based on source type
switch (sourceType) {
    case MarketplaceType.Directory:
        marketplace = new DirectoryMarketplace();
        break;
    case MarketplaceType.Github:
    case MarketplaceType.Git:
        marketplace = new GithubMarketplace();
        break;
    case MarketplaceType.URL:
        marketplace = new HttpMarketplace();
        break;
    default:
        marketplace = new BaseMarketplace();
        break;
}
```

### Installation Flow

1. **Parse Source**: Determine marketplace type based on input string (local path, GitHub repo, Git URL, HTTP URL)
2. **Download/Clone**: Download or clone marketplace content based on marketplace type
3. **Read Manifest**: Parse the `.codebuddy-plugin/marketplace.json` file
4. **Save Configuration**: Save marketplace information to local storage
5. **Update Cache**: Refresh plugin cache and marketplace list

### Plugin Installers

CodeBuddy Code uses plugin installers (PluginInstaller) to handle different plugin source types:

- **Local Installer**: Handles relative path plugins
- **Git Installer**: Handles GitHub and Git URL plugins

Each installer implements the following methods:

- `support(source)`: Determine if this plugin source is supported
- `isInstalled(plugin, targetDir)`: Check if the plugin is already installed
- `install(plugin, targetDir)`: Install the plugin
- `update(plugin, installedPath)`: Update the plugin

## Troubleshooting

### Common Issues

#### 1. Marketplace Fails to Load

**Symptoms**: Cannot add marketplace or cannot see its plugins

**Solutions**:

- Verify the marketplace URL is accessible
- Check that `.codebuddy-plugin/marketplace.json` exists at the specified path
- Ensure JSON syntax is valid
- For private repositories, confirm you have access permissions

#### 2. Plugin Installation Fails

**Symptoms**: Marketplace displays but plugin installation fails

**Solutions**:

- Verify the plugin source URL is accessible
- Check that the plugin directory contains required files
- For GitHub sources, ensure the repository is public or you have access
- Manually test the plugin source by cloning/downloading

#### 3. Git Operations Fail

**Symptoms**: Errors when cloning or pulling repositories

**Solutions**:

- Ensure Git is installed and available in the command line
- Check network connection and proxy settings
- Verify Git credentials are configured correctly
- Use the `--debug` flag to view detailed logs

### Debugging Tips

1. **Enable Debug Logging**:

```bash
codebuddy --debug
```

2. **Manually Verify Marketplace File**:

```bash
# Check marketplace.json format
cat .codebuddy-plugin/marketplace.json | jq
```

3. **Test Git Clone**:

```bash
# Manually test if Git clone succeeds
git clone https://github.com/owner/repo.git /tmp/test-clone
```

## Next Steps

### For Marketplace Users

- Discover community marketplaces: Search for CodeBuddy Code plugin collections on GitHub
- Contribute feedback: Report issues and suggest improvements to marketplace maintainers
- Share useful marketplaces: Help your team discover valuable plugin collections

### For Marketplace Creators

- Build plugin collections: Create themed marketplaces around specific use cases
- Establish versioning: Implement clear versioning and update strategies
- Community engagement: Gather feedback and maintain an active marketplace community
- Documentation: Provide clear README files explaining marketplace contents

### For Organizations

- Private marketplaces: Set up internal marketplaces for proprietary tools
- Governance policies: Establish plugin approval and security review guidelines
- Training resources: Help teams effectively discover and adopt useful plugins

## Related Resources

- [Plugin System](./plugins.md) - Plugin system overview
- [Skills System](./skills.md) - Creating and using skills
- [Slash Commands](./slash-commands.md) - Creating custom commands
- [Hooks](./hooks.md) - Creating event hooks
- [Settings](./settings.md) - Plugin configuration options
