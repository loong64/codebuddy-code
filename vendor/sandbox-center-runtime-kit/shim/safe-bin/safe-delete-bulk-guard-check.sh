# tmp 豁免判定，以及非 tmp 目标的一次 safe-delete-bulk-guard.cjs check。
# safe-delete-common.sh 与 codebuddy-toybox-dispatch 都 source 这份文件。

_safe_delete_run_node() {
    local node_bin="$1"
    shift
    # 不用 PATH 上的 env：用户目录里的 env 包装脚本会丢掉参数并返回 0，
    # 批量确认的退出码就被吃掉，rm 会继续进回收站。
    (
        unset NODE_OPTIONS
        if [ "${CODEBUDDY_NODE_RUN_AS_NODE:-}" = "1" ]; then
            export ELECTRON_RUN_AS_NODE=1
        fi
        "$node_bin" "$@"
    )
}

safe_delete_to_unix_path_if_possible() {
    local p="$1"
    if command -v cygpath >/dev/null 2>&1; then
        cygpath -u "$p" 2>/dev/null && return 0
    fi
    printf '%s' "$p"
}

# 结果写入 SAFE_DELETE_UNIX_PATH。沙箱内每次子进程约 0.3s：单斜杠开头的 Unix 路径
# cygpath -u 原样返回，直接跳过；UNC 与盘符路径仍交给 cygpath。
safe_delete_to_unix_path_var() {
    case "$1" in
        //*) ;;
        /*) SAFE_DELETE_UNIX_PATH="$1"; return 0 ;;
    esac
    SAFE_DELETE_UNIX_PATH="$(safe_delete_to_unix_path_if_possible "$1")"
}

# 折叠路径中残留的 . / .. 与连续斜杠（仅在 cd -P 未能覆盖时调用）。
_safe_delete_collapse_dots_var() {
    local input="$1" prefix="" rest seg resolved=""
    case "$input" in
        [A-Za-z]:/*)
            prefix="${input%%/*}"
            rest="${input#*/}"
            ;;
        //[!/]*/[!/]*)
            local without_slashes="${input#//}"
            local host="${without_slashes%%/*}"
            local after_host="${without_slashes#*/}"
            local share="${after_host%%/*}"
            prefix="//$host/$share"
            rest="${after_host#"$share"}"
            ;;
        /*)
            rest="${input#/}"
            ;;
        *)
            rest="$input"
            ;;
    esac
    while [ -n "$rest" ]; do
        seg="${rest%%/*}"
        case "$rest" in
            */*) rest="${rest#*/}" ;;
            *) rest="" ;;
        esac
        case "$seg" in
            ""|.) ;;
            ..)
                case "$resolved" in
                    "") ;;
                    */*) resolved="${resolved%/*}" ;;
                    *) resolved="" ;;
                esac
                ;;
            *) resolved="${resolved}/$seg" ;;
        esac
    done
    case "$prefix" in
        [A-Za-z]:)
            SAFE_DELETE_COLLAPSED="${prefix}${resolved:-/}"
            ;;
        ?*)
            SAFE_DELETE_COLLAPSED="${prefix}${resolved}"
            ;;
        *)
            SAFE_DELETE_COLLAPSED="${resolved:-/}"
            ;;
    esac
}

# 结果写入 SAFE_DELETE_ABS。
safe_delete_abs_path_var() {
    local p="$1"
    local abs dir base old_pwd old_oldpwd directory_operand=
    # 纯 bash fallback：cd -P 解析物理路径（含符号链接），cygpath 转 Unix 风格。
    # 不依赖 python：Windows Store python3 stub 每次调用 1-4 秒且 stdout 为空，
    # WorkBuddy 沙箱自带 python 启动也可能慢/卡，fallback 更快更可靠。
    case "$p" in
        /*|[A-Za-z]:/*) abs="$p" ;;
        # ${PWD%/} 去掉 $PWD 尾部斜杠：$PWD=/ 时裸拼接会产出 //foo，
        # 被 Windows 解释为 UNC \\foo 触发网络解析卡死 120s。
        *)              abs="${PWD%/}/$p" ;;
    esac
    # 尾斜杠使最后一级符号链接也按目录解析；必须在去斜杠之前保留这个语义。
    # 否则 /tmp/link/ 指向工作区时会被误判为 tmp，跳过批量确认并走原生真删。
    case "$abs" in */) directory_operand=1 ;; esac
    while [ "$abs" != "/" ] && [ "${abs%/}" != "$abs" ]; do
        case "$abs" in
            [A-Za-z]:/) break ;;
        esac
        abs="${abs%/}"
    done
    # 用 bash 内置参数展开替代 dirname/basename 外部命令，
    # 避免 Git Bash 每次 fork 子 shell ~200ms 的开销。
    case "$abs" in
        */*) dir="${abs%/*}"; [ -z "$dir" ] && dir="/" ;;
        *)    dir="." ;;
    esac
    base="${abs##*/}"
    if [ -n "$directory_operand" ] || [ "$base" = "." ] || [ "$base" = ".." ]; then
        dir="$abs"
        base=""
    fi
    if [ "$dir" != "." ] && { [ -z "$base" ] || [ "$dir" != "$abs" ]; }; then
        old_pwd="$PWD"
        case "$old_pwd" in
            /*) [ -d "$old_pwd" ] || old_pwd="" ;;
            *) old_pwd="" ;;
        esac
        if [ -z "$old_pwd" ]; then
            # 当前目录已不存在时无法切回，退回子 shell。
            abs="$(CDPATH= cd -P -- "$dir" 2>/dev/null && { if [ -n "$base" ]; then printf '%s/%s' "${PWD%/}" "$base"; else printf '%s' "${PWD:-/}"; fi; } || printf '%s' "$abs")"
        else
            old_oldpwd="${OLDPWD-}"
            if CDPATH= cd -P -- "$dir" 2>/dev/null; then
                if [ -n "$base" ]; then
                    abs="${PWD%/}/$base"
                else
                    abs="${PWD:-/}"
                fi
                if ! cd -- "$old_pwd" 2>/dev/null; then
                    echo "[safe-delete][SAFE_DELETE_CWD_RESTORE_FAILED] cwd=$old_pwd" >&2
                    exit 1
                fi
            fi
            OLDPWD="$old_oldpwd"
        fi
    fi
    case "$abs" in
        */.|*/..|*/./*|*/../*|?*//* )
            _safe_delete_collapse_dots_var "$abs"
            abs="$SAFE_DELETE_COLLAPSED"
            ;;
    esac
    # 出口兜底：cd -P -- // 在部分 shell 下 $PWD 会保留为 //（POSIX 允许实现选择
    # // 开头的根），上面两处 ${PWD%/} 只剥一层，//foo 这类输入仍可能漏网。
    # 在这里统一收口：规范化单组件 // 前缀为 /，保留 //server/share 多组件 UNC 形态。
    case "$abs" in
        //*/*) ;;
        //*) abs="/${abs#//}" ;;
    esac
    safe_delete_to_unix_path_var "$abs"
    SAFE_DELETE_ABS="$SAFE_DELETE_UNIX_PATH"
}

safe_delete_tmp_root_allowed() {
    local root="$1"
    [ -n "$root" ] || return 1
    [ "$root" != "/" ] || return 1
    [ -d "$root" ] || return 1
    return 0
}

_safe_delete_init_os_tmp_dirs() {
    local seen="|" candidate root raw_tmp out=""
    safe_delete_to_unix_path_var "${TMPDIR:-${TMP:-${TEMP:-/tmp}}}"
    raw_tmp="$SAFE_DELETE_UNIX_PATH"
    while [ "$raw_tmp" != "/" ] && [ "${raw_tmp%/}" != "$raw_tmp" ]; do raw_tmp="${raw_tmp%/}"; done
    for candidate in \
        "$raw_tmp" \
        "/tmp" \
        "/private/tmp"
    do
        [ -n "$candidate" ] || continue
        safe_delete_abs_path_var "$candidate"
        for root in "$SAFE_DELETE_ABS" "$candidate"; do
            while [ "$root" != "/" ] && [ "${root%/}" != "$root" ]; do root="${root%/}"; done
            safe_delete_tmp_root_allowed "$root" || continue
            case "$seen" in
                *"|$root|"*) ;;
                *)
                    seen="${seen}${root}|"
                    out="${out}${root}
"
                    ;;
            esac
        done
    done
    SAFE_DELETE_OS_TMP_DIRS="$out"
}

safe_delete_build_os_tmp_dirs() {
    local SAFE_DELETE_OS_TMP_DIRS=""
    _safe_delete_init_os_tmp_dirs
    printf '%s' "$SAFE_DELETE_OS_TMP_DIRS"
}

# 输入已是 safe_delete_abs_path_var 解析后的绝对路径；纯字符串判定，不触碰文件系统。
safe_delete_abs_under_os_tmp_dir() {
    [ -n "${SAFE_DELETE_OS_TMP_DIRS+x}" ] || _safe_delete_init_os_tmp_dirs
    local abs="$1"
    while [ "$abs" != "/" ] && [ "${abs%/}" != "$abs" ]; do abs="${abs%/}"; done

    # 用位置参数分片而不是 heredoc/here-string 遍历 tmp 目录列表：heredoc 在 bash 内部
    # 会落一个临时文件再 unlink（/tmp/sh-thd-*），在沙箱 broker 场景下这次 unlink
    # 会被 Seatbelt 的 file-write-unlink 监控误判为一次“受保护文件修改”拦截，
    # 抢在批量删除确认信号之前触发提权 UI。位置参数分片不产生任何文件系统操作且兼容 POSIX sh。
    local tmp_dir
    local __sdiotd_old_ifs="$IFS"
    IFS='
'
    set -f
    # shellcheck disable=SC2086
    set -- $SAFE_DELETE_OS_TMP_DIRS
    set +f
    IFS="$__sdiotd_old_ifs"

    for tmp_dir in "$@"; do
        [ -n "$tmp_dir" ] || continue
        case "${OS:-${OSTYPE:-}}" in
            MINGW*|MSYS*|CYGWIN*|msys*|cygwin*)
                local abs_lower tmp_lower
                if [ -n "${BASH_VERSION:-}" ]; then
                    eval 'abs_lower="${abs,,}"; tmp_lower="${tmp_dir,,}"'
                else
                    abs_lower="$(printf '%s' "$abs" | tr 'A-Z' 'a-z')"
                    tmp_lower="$(printf '%s' "$tmp_dir" | tr 'A-Z' 'a-z')"
                fi
                case "$abs_lower" in
                    "$tmp_lower"/*) return 0 ;;
                esac
                continue
                ;;
        esac
        case "$abs" in
            "$tmp_dir"/*) return 0 ;;
        esac
    done
    return 1
}

safe_delete_is_under_os_tmp_dir() {
    safe_delete_abs_path_var "$1"
    safe_delete_abs_under_os_tmp_dir "$SAFE_DELETE_ABS"
}

# 输入同 safe_delete_abs_under_os_tmp_dir：父目录已按物理路径解析，最后一级未跟随链接，
# 因此经链接落到 node_modules 外的对象不会命中。只认最内层 node_modules 且须为真实目录。
safe_delete_abs_under_node_modules() {
    local abs="$1" dir
    case "$abs" in
        */node_modules) dir="$abs" ;;
        */node_modules/*) dir="${abs%/node_modules/*}/node_modules" ;;
        *) return 1 ;;
    esac
    [ -d "$dir" ] && [ ! -L "$dir" ]
}

safe_delete_is_native_delete_path() {
    safe_delete_abs_path_var "$1"
    safe_delete_abs_under_os_tmp_dir "$SAFE_DELETE_ABS" || safe_delete_abs_under_node_modules "$SAFE_DELETE_ABS"
}

safe_delete_bulk_guard_non_tmp_check() {
    safe_delete_bulk_guard_check_stream non_tmp "$@"
}

# dispatch 专用：额外跳过 rm 的选项参数（-f/-r/-- 之前的 -* 以及 --）。
safe_delete_bulk_guard_non_tmp_option_filtered_check() {
    safe_delete_bulk_guard_check_stream non_tmp_filtered "$@"
}

# mode: all（全部送检）| non_tmp（跳过 OS 临时目录与 node_modules 下的目标）| non_tmp_filtered（non_tmp 且跳过选项参数）。
# 每个目标只解析一次绝对路径；需要送检的目标收进数组后经 stdin（NUL 分隔）一次性交给一个 Node 守卫进程，
# 全部被豁免时零次 Node 启动。不走 argv：万级目标会撞 ARG_MAX，也避免 Node 侧再解析超长命令行。
safe_delete_bulk_guard_check_stream() {
    local mode="$1"
    shift
    [ "$#" -gt 0 ] || return 0
    if [ "${CODEBUDDY_SAFE_DELETE_BULK_BROKER:-}" != 1 ]; then
        [ -n "${CODEBUDDY_SAFE_DELETE_BULK_STATE_DIR:-}" ] || return 0
    fi
    [ -n "${CODEBUDDY_TOOL_CALL_ID:-}" ] || return 0

    # 拷到数组并清空 "$@"：Bash 每次调用函数都会 O(N) 保存调用者的位置参数。
    local items=("$@")
    set --
    local i p after_dd= kept=() abs
    # glob 展开后的目标通常成片落在同一目录：目录前缀相同的普通文件名直接复用上一目标的
    # 「物理父目录 + 是否在 tmp 下」，每个目标只剩几次字符串展开（避免每个目标两次 cd -P 与 tmp 判定）。
    local key base last_key= have_last= last_dir= last_tmp=
    for i in "${!items[@]}"; do
        p="${items[$i]}"
        if [ "$mode" = rm_targets ] && [ -n "${broker_operands[$i]}" ]; then
            if [ "${CODEBUDDY_SAFE_DELETE_BULK_BROKER:-}" = 1 ]; then
                kept+=("${broker_operands[$i]}")
            else
                # 原操作数已判定需要预检，本地按实际删除对象计数。
                safe_delete_abs_path_var "$p"
                kept+=("$SAFE_DELETE_ABS")
            fi
            continue
        fi
        if [ "$mode" = "non_tmp_filtered" ] && [ -z "$after_dd" ]; then
            case "$p" in
                --) after_dd=1; continue ;;
                -*) continue ;;
            esac
        fi
        base="${p##*/}"
        key="${p%"$base"}"
        case "$base" in
            ""|.|..) have_last= ;;
            *)
                if [ -n "$have_last" ] && [ "$key" = "$last_key" ]; then
                    abs="$last_dir/$base"
                    if [ "$last_tmp" = 1 ] && [ "$mode" != "all" ]; then continue; fi
                    if [ "$mode" != "all" ] && safe_delete_abs_under_node_modules "$abs"; then continue; fi
                    kept+=("$abs")
                    continue
                fi
                ;;
        esac
        safe_delete_abs_path_var "$p"
        abs="$SAFE_DELETE_ABS"
        last_tmp=0
        if [ "$mode" != "all" ] && safe_delete_abs_under_os_tmp_dir "$abs"; then
            last_tmp=1
        fi
        case "$base" in
            ""|.|..) ;;
            *)
                case "$abs" in
                    */"$base") have_last=1; last_key="$key"; last_dir="${abs%"/$base"}" ;;
                    *) have_last= ;;
                esac
                ;;
        esac
        if [ "$last_tmp" = 1 ]; then continue; fi
        if [ "$mode" != "all" ] && safe_delete_abs_under_node_modules "$abs"; then continue; fi
        kept+=("$abs")
    done
    [ "${#kept[@]}" -gt 0 ] || return 0

    if [ "${CODEBUDDY_SAFE_DELETE_BULK_BROKER:-}" = 1 ]; then
        local shim_dir="${SAFE_DELETE_BIN_DIR%/safe-bin}"
        local broker_cli="${shim_dir}/native/universal/broker-cli"
        local default_helper="${shim_dir}/safe-delete-broker-delete.cjs"
        local helper="${CODEBUDDY_SAFE_DELETE_BROKER_DELETE:-}"
        if [ -x "$broker_cli" ] \
            && [ -n "${CODEBUDDY_SANDBOX_BROKER_IPC_ADDRESS:-}" ] \
            && [ -n "${CODEBUDDY_SANDBOX_BROKER_SESSION_ID:-}" ] \
            && [ -n "${CODEBUDDY_SANDBOX_HOST_FILE_OPERATION_COMMAND:-}" ] \
            && { [ -z "$helper" ] || [ "$helper" = "$default_helper" ] || [ "$helper" -ef "$default_helper" ]; }; then
            printf '%s\0' "${kept[@]}" | "$broker_cli" safe-delete --reserve-stdin0
            return $?
        fi
        if [ -z "${CODEBUDDY_NODE_BIN:-}" ] || [ ! -f "$helper" ]; then
            echo "[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR] broker helper unavailable" >&2
            return 1
        fi
        printf '%s\0' "${kept[@]}" | _safe_delete_run_node "$CODEBUDDY_NODE_BIN" \
            "$helper" --reserve-stdin0
        return $?
    fi

    if [ -z "${CODEBUDDY_NODE_BIN:-}" ] || [ -z "${CODEBUDDY_SAFE_DELETE_BULK_GUARD:-}" ] || [ ! -f "$CODEBUDDY_SAFE_DELETE_BULK_GUARD" ]; then
        echo "[safe-delete][SAFE_DELETE_BULK_GUARD_ERROR] msg=helper-unavailable guard=${CODEBUDDY_SAFE_DELETE_BULK_GUARD:-unset}" >&2
        return 1
    fi
    printf '%s\0' "${kept[@]}" | _safe_delete_run_node "$CODEBUDDY_NODE_BIN" \
        "$CODEBUDDY_SAFE_DELETE_BULK_GUARD" check --targets-stdin0
}

safe_delete_bulk_guard_check() {
    safe_delete_bulk_guard_check_stream all "$@"
}
