'use strict';
const __harnessFs = require('node:fs');
const __harnessPath = require('node:path');
const __harnessCrypto = require('node:crypto');
const __harnessManifest = {"version":1,"files":{"1128.c918c595ae8d0808.cjs":{"size":21254,"sha256":"af711c69e4acf77931fadb1854970aa61e1cc05948632d69e726bd0a37d64a64","preflight":"size"},"1186.8f2f5424addbeebe.cjs":{"size":132691,"sha256":"6f8837c9be9355d765973d1cdcf3282fa150733341513856414a1da14df5245d","preflight":"size"},"1560.e3b259bd7aca8861.cjs":{"size":86786,"sha256":"175eabaa7dfda6044c37f7104d666d6c2ded799b7d7892887db4ca60cfa41a2d","preflight":"size"},"2141.7128d58d41f42f1a.cjs":{"size":12645293,"sha256":"1b85c1fea9114300dbc924dacef60578447c309638d8c996acb37d01ff6e3b7d","preflight":"size"},"2348.3b55374fbd3169d1.cjs":{"size":1503191,"sha256":"a4b3f314cce02cd350a5e924a3125461d95d0f06e83b6ffb00bc455078e22759","preflight":"size"},"2740.a4ec8d6c84120a57.cjs":{"size":102992,"sha256":"1e5cc63f3d814077cb7f31a294fae1e2b9e9f835a6d0d5b78561a609ff776dd8","preflight":"size"},"2898.c50a68c800b35822.cjs":{"size":138462,"sha256":"6384905e5b0d641fa3afea18549ef921e986e7b8b8c9d3ec9b9335c2fc1c173f","preflight":"size"},"3410.7e3b108818d102fe.cjs":{"size":94472,"sha256":"d2bd0e794872c799632c48bc9504c99a32073e78935e4be0fc76e6318aff0d16","preflight":"size"},"368.79cd217a99e7ec86.cjs":{"size":76495,"sha256":"71704535096211dcc9e63860d577c9348e332851a8385d0b19827c605795b5ec","preflight":"size"},"3682.acc4d96f9c827387.cjs":{"size":924367,"sha256":"d705fd37e2b3767b31b1eaf577aa6c4e654b6b3e82e4d4de1dfddbc69e6f87d8","preflight":"size"},"3809.35188a2e68814ab1.cjs":{"size":71709,"sha256":"665a9bc134323ce4a7dda61dba971706bb381710bf52bade8a94c612bca921ac","preflight":"size"},"4166.a24da221477e88e5.cjs":{"size":117513,"sha256":"eef2fcc5e05209d3845058cf5d7a02dcc75e2627264d78a2cd55429f73dac335","preflight":"size"},"4417.67866ad71351c625.cjs":{"size":871742,"sha256":"e67d4814df3e264bdfc2b5c80c1cf70a6cd300def90afa7408dd4c7adf106351","preflight":"size"},"4470.fae97a248cab90f1.cjs":{"size":118872,"sha256":"02636b6f02eb7f2f6b3092cfa3a43e429ce22f887b2cb5126306b4326cb37fca","preflight":"size"},"5118.c32c82a1caa3a4b1.cjs":{"size":147185,"sha256":"61c1149899ea37d3827416041962ef87e53697d8e51f06e9672c7e189a979f18","preflight":"size"},"5243.77212813e2c3b4d1.cjs":{"size":5986228,"sha256":"9500849e1c0343bd7f2740df7ee5915d84c3385f3e940b95572f27778d932ca4","preflight":"size"},"5905.58b797a2d4c3209c.cjs":{"size":122757,"sha256":"74a3c828f4bd04aad3d52774026c7d1936ba4a53a6f0ba5222a437ece0108605","preflight":"size"},"5918.374f9be59e4d7cac.cjs":{"size":480716,"sha256":"1c898f93bf343c629b6caf9eec86d3a23b6579c616d7014cf795a39e68f3b8e7","preflight":"size"},"6172.ae1ce7804363a639.cjs":{"size":149842,"sha256":"2c8bbd8f9453da8aeefad43229562c092232c6788862a4a89e39c7e8fe3f7a83","preflight":"size"},"6725.329f1aa9a7273fad.cjs":{"size":244794,"sha256":"61caa9996b376369cb750e2dbdb9dba2923b0af32659b316d0400d8bf95c81eb","preflight":"size"},"6994.bf71809279435482.cjs":{"size":951434,"sha256":"b6355f925f2b6a97b0dab6d50726d5fc90579b3bc27658346696b80ac81af8f6","preflight":"size"},"7374.ed099117040b0b5e.cjs":{"size":607654,"sha256":"b704083095da03585df1a2258c2b7ed1094b043e49867849e3c12bcf284d9778","preflight":"size"},"7410.033f23752912cad6.cjs":{"size":116155,"sha256":"580e83bac514a6a9ca50f6ec2d361f58c7446a883bcdc6822f423b9581682bfa","preflight":"size"},"7539.70575964a582175c.cjs":{"size":107538,"sha256":"aea38f7029c1c7e73ef5b6366bfa94115810ad388ca8acf7b2a16346a7d6fcd2","preflight":"size"},"7734.dde953c22751f248.cjs":{"size":527820,"sha256":"f1e9f6373081637509474a3ec4c081e785f2d32103a175f8afb100bb44b656b6","preflight":"size"},"8077.bc61a482ba5e5cd7.cjs":{"size":69851,"sha256":"80dd2d1608fb85bdf5f721eaa3edda810af6a284a3b89f60a8fa4cb523d44d16","preflight":"size"},"8608.29df44a3ac673149.cjs":{"size":138712,"sha256":"70df8e561322294e3d725322052850c241c3b048d07b07eca6abb4822c40bd64","preflight":"size"},"8721.3e4e9fb48275e6af.cjs":{"size":111932,"sha256":"72ca302954502ed1815a6c0982020343a32db27054006bf9618ee49d4728aaf4","preflight":"size"},"9064.55dc0707cca817b5.cjs":{"size":1907896,"sha256":"cab1e7c3e329478fea9728e0673a9e343bfee53928b78cd25e4b6813c1f759f7","preflight":"size"},"9758.3e76e53db4698662.cjs":{"size":416957,"sha256":"1cafc9304bac8d7e3c50df70dce9876f47e5a3da509fd9ce4da84b8747be0ffe","preflight":"size"},"9780.2716586f3d156165.cjs":{"size":130603,"sha256":"6b0eb57b4aee9d3ad0a035dc3a552640bde027df07a5763496ce01e0367c8b6a","preflight":"size"},"af7785fffcd60469.js":{"size":60225,"sha256":"1d3af82239d3875e4cef91452a354d0539a787b46a26b8f004044d74b342cfe8","preflight":"hash"},"agent-server.cjs":{"size":189632,"sha256":"9a285f6a05bd60df6b29849b6e8c8f2af4387b020da60628d31c0a0e5f09f398","preflight":"hash"},"codebuddy.js":{"size":60,"sha256":"f6f119f429324e4793c5b36b987f82aac4af2a95682dfac74337b820f8f085d3","preflight":"hash"},"component-agent-discovery.cjs":{"size":105512,"sha256":"229c2170e1fbe55888d643e22e9fc9f20dfb59d3ed53f6c58c6f63ed14bf5b06","preflight":"hash"},"component-config-files.cjs":{"size":43541,"sha256":"2aafaee842981357ebd3c2c81f8bf27aa0082b486e51797d9ffee1121c84a0cb","preflight":"hash"},"component-functional-hooks.cjs":{"size":104695,"sha256":"3ce7fbd09d241a3d4286efb5ec61c6014255953bae0899fe347039671b29355e","preflight":"hash"},"component-http.cjs":{"size":2483,"sha256":"c018c7e59fac0751af82a19331c1b957c0798cbee2e0aeb0508db8123a329ae7","preflight":"hash"},"component-managed-auth-runtime.cjs":{"size":13363,"sha256":"f906411b3c368ce5e0081d2b39a581432289ee5809591f073a969e46f2e9c340","preflight":"hash"},"component-managed-auth.cjs":{"size":4656,"sha256":"8ed90e4c30ec508f4f9c8efa0ed83a9d6e0672b8ecb11fef011cecac578123eb","preflight":"hash"},"component-mcp-tool-names.cjs":{"size":2788,"sha256":"4322a776d7154734f89bdfaf30f7941b271544b56516b65cc43c38be607b5430","preflight":"hash"},"component-plugins.cjs":{"size":128143,"sha256":"352d1bc87f9203f80bc0e87ceeaa1c056607b3210ace496f3401d2ba58887b18","preflight":"hash"},"component-product.cjs":{"size":6533,"sha256":"a97f6404999cb02d4f5fcd556471094b03b0f61069d764d0d588f17799a7f592","preflight":"hash"},"component-question-elicitation.cjs":{"size":3186,"sha256":"b9eed7386dba375690207ea46cc25636a2f3c197051a71a4181c6fd0aba47787","preflight":"hash"},"component-runtime-assets-probe.cjs":{"size":104802,"sha256":"4c09eca4b69a14db6390df1f2fa1f0e249b6768a6fe4351d590e02b9ea1a4507","preflight":"hash"},"component-runtime-assets.cjs":{"size":816,"sha256":"5a0bde00d360e5a7301f8955bd81342d7db3f8e55ab70a86403eb36e4463fdc8","preflight":"hash"},"component-sandbox-center.cjs":{"size":131645,"sha256":"f75d28932942d438b0728722b896b8b8dc98081ad91d5eaed96b7c4811b6fbe4","preflight":"hash"},"component-sandbox.cjs":{"size":1078,"sha256":"77f8200eae19da58f474c057ea13f68cb73fc3a44eee2b6292729f2cd6390443","preflight":"hash"},"component-session-config.cjs":{"size":71564,"sha256":"549809ddf12814b5350675c60389e96b60819ccf4b2e9acb27879451ca55abb2","preflight":"hash"},"component-session-files.cjs":{"size":156045,"sha256":"ec2e621641b54884c5926375d7ba3304cb6a0b4e34737cc7db714e52e133ef04","preflight":"hash"},"component-session-replay.cjs":{"size":81411,"sha256":"138f555f2c6344407f9e5e5e7ee9f7ba9158f6e62763a6824e98fb66f4745aa4","preflight":"hash"},"component-user-mcp.cjs":{"size":14180,"sha256":"295168742f87ca94956f02fd7da18f63166e630ba302185e0de4893fae23e1cb","preflight":"hash"},"f7178a72dfe8ebdd.js":{"size":112714,"sha256":"8d82f8ba09f92f56cd40daefdf57aec373d9dfd03db7f2b61c56e93da4472bf2","preflight":"hash"},"image-process-worker.cjs":{"size":372480,"sha256":"2852653f6fd3482fc04ebf92e696206dd3fa8477b3d35cb9e38917f882431cf0","preflight":"hash"},"lite/errors.js":{"size":2903,"sha256":"118b37318398b0f21f101d7398296ca2a760c84ec9cdbd349c054d3a4ea2c798","preflight":"hash"},"lite/in-memory-session-store.js":{"size":10716,"sha256":"b8622e86fe03cf11467813ae9004ab917b2b4df8dabaad993c4d388fd445d598","preflight":"hash"},"lite/tool-presets.js":{"size":4257,"sha256":"3edd29edb92a90b796d009adacc881fd3d09059a890ebc2331af6a5f2dbd3a25","preflight":"hash"},"runtime.cjs":{"size":3610,"sha256":"b04f2325d74c7512640e734c97a91689bb405cbe14a70e7dac9a1cef626bd706","preflight":"hash"}}};
const __harnessEntryDeps = {"agent-server.cjs":["1560.e3b259bd7aca8861.cjs","2898.c50a68c800b35822.cjs","368.79cd217a99e7ec86.cjs","3682.acc4d96f9c827387.cjs","3809.35188a2e68814ab1.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5118.c32c82a1caa3a4b1.cjs","5243.77212813e2c3b4d1.cjs","5918.374f9be59e4d7cac.cjs","6172.ae1ce7804363a639.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7374.ed099117040b0b5e.cjs","7410.033f23752912cad6.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8077.bc61a482ba5e5cd7.cjs","8608.29df44a3ac673149.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.2716586f3d156165.cjs","agent-server.cjs","runtime.cjs"],"component-functional-hooks.cjs":["368.79cd217a99e7ec86.cjs","4417.67866ad71351c625.cjs","5118.c32c82a1caa3a4b1.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","component-functional-hooks.cjs","runtime.cjs"],"component-product.cjs":["4417.67866ad71351c625.cjs","6725.329f1aa9a7273fad.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","component-product.cjs","runtime.cjs"],"component-http.cjs":["9758.3e76e53db4698662.cjs","component-http.cjs","runtime.cjs"],"component-plugins.cjs":["1186.8f2f5424addbeebe.cjs","1560.e3b259bd7aca8861.cjs","368.79cd217a99e7ec86.cjs","3682.acc4d96f9c827387.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5118.c32c82a1caa3a4b1.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7410.033f23752912cad6.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.2716586f3d156165.cjs","component-plugins.cjs","runtime.cjs"],"component-user-mcp.cjs":["3410.7e3b108818d102fe.cjs","368.79cd217a99e7ec86.cjs","4417.67866ad71351c625.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","9780.2716586f3d156165.cjs","component-user-mcp.cjs","runtime.cjs"],"component-managed-auth.cjs":["1560.e3b259bd7aca8861.cjs","2740.a4ec8d6c84120a57.cjs","368.79cd217a99e7ec86.cjs","3682.acc4d96f9c827387.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5118.c32c82a1caa3a4b1.cjs","5243.77212813e2c3b4d1.cjs","5905.58b797a2d4c3209c.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7374.ed099117040b0b5e.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.2716586f3d156165.cjs","component-managed-auth.cjs","runtime.cjs"],"component-managed-auth-runtime.cjs":["1560.e3b259bd7aca8861.cjs","2740.a4ec8d6c84120a57.cjs","368.79cd217a99e7ec86.cjs","3682.acc4d96f9c827387.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5118.c32c82a1caa3a4b1.cjs","5243.77212813e2c3b4d1.cjs","5905.58b797a2d4c3209c.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7374.ed099117040b0b5e.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.2716586f3d156165.cjs","component-managed-auth-runtime.cjs","runtime.cjs"],"component-config-files.cjs":["368.79cd217a99e7ec86.cjs","4166.a24da221477e88e5.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","component-config-files.cjs","runtime.cjs"],"component-session-files.cjs":["1560.e3b259bd7aca8861.cjs","2898.c50a68c800b35822.cjs","368.79cd217a99e7ec86.cjs","3682.acc4d96f9c827387.cjs","3809.35188a2e68814ab1.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5118.c32c82a1caa3a4b1.cjs","5243.77212813e2c3b4d1.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7374.ed099117040b0b5e.cjs","7410.033f23752912cad6.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8077.bc61a482ba5e5cd7.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.2716586f3d156165.cjs","component-session-files.cjs","runtime.cjs"],"component-agent-discovery.cjs":["1560.e3b259bd7aca8861.cjs","368.79cd217a99e7ec86.cjs","4417.67866ad71351c625.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","component-agent-discovery.cjs","runtime.cjs"],"component-session-replay.cjs":["1560.e3b259bd7aca8861.cjs","2898.c50a68c800b35822.cjs","368.79cd217a99e7ec86.cjs","3682.acc4d96f9c827387.cjs","3809.35188a2e68814ab1.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5118.c32c82a1caa3a4b1.cjs","5243.77212813e2c3b4d1.cjs","5918.374f9be59e4d7cac.cjs","6172.ae1ce7804363a639.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7374.ed099117040b0b5e.cjs","7410.033f23752912cad6.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8077.bc61a482ba5e5cd7.cjs","8608.29df44a3ac673149.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.2716586f3d156165.cjs","component-session-replay.cjs","runtime.cjs"],"component-session-config.cjs":["1560.e3b259bd7aca8861.cjs","2898.c50a68c800b35822.cjs","368.79cd217a99e7ec86.cjs","3682.acc4d96f9c827387.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5118.c32c82a1caa3a4b1.cjs","5243.77212813e2c3b4d1.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7374.ed099117040b0b5e.cjs","7410.033f23752912cad6.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8077.bc61a482ba5e5cd7.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.2716586f3d156165.cjs","component-session-config.cjs","runtime.cjs"],"component-sandbox-center.cjs":["368.79cd217a99e7ec86.cjs","4417.67866ad71351c625.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","component-sandbox-center.cjs","runtime.cjs"],"component-runtime-assets-probe.cjs":["1560.e3b259bd7aca8861.cjs","368.79cd217a99e7ec86.cjs","3682.acc4d96f9c827387.cjs","4417.67866ad71351c625.cjs","4470.fae97a248cab90f1.cjs","5118.c32c82a1caa3a4b1.cjs","5243.77212813e2c3b4d1.cjs","5918.374f9be59e4d7cac.cjs","6725.329f1aa9a7273fad.cjs","6994.bf71809279435482.cjs","7374.ed099117040b0b5e.cjs","7539.70575964a582175c.cjs","7734.dde953c22751f248.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.2716586f3d156165.cjs","component-runtime-assets-probe.cjs","runtime.cjs"],"component-sandbox.cjs":["368.79cd217a99e7ec86.cjs","4417.67866ad71351c625.cjs","7734.dde953c22751f248.cjs","component-sandbox.cjs","runtime.cjs"]};

function __harnessVerifyArtifact(relative, expected, checkHashes) {
    const file = __harnessPath.join(__dirname, relative);
    let stats;
    try { stats = __harnessFs.statSync(file); }
    catch { return relative + ' (missing)'; }
    if (!stats.isFile()) { return relative + ' (not a regular file)'; }
    if (stats.size !== expected.size) {
        return relative + ' (expected ' + expected.size + ' bytes, found ' + stats.size + ')';
    }
    if (!checkHashes && expected.preflight !== 'hash') { return undefined; }
    const digest = __harnessCrypto.createHash('sha256')
        .update(__harnessFs.readFileSync(file)).digest('hex');
    if (digest !== expected.sha256) { return relative + ' (sha256 mismatch)'; }
    return undefined;
}

function __harnessCollectIssues(checkHashes, targets) {
    const issues = [];
    const list = targets ?? Object.keys(__harnessManifest.files);
    for (const relative of list) {
        const expected = __harnessManifest.files[relative];
        if (!expected) { continue; }
        const issue = __harnessVerifyArtifact(relative, expected, checkHashes);
        if (issue !== undefined) { issues.push(issue); }
    }
    return issues;
}

function __harnessIntegrityError(details, cause) {
    const error = new Error(
        'Agent Harness runtime artifact integrity check failed under ' + __dirname + ': ' + details
        + '. The installation is incomplete or corrupted, for example after a partially applied upgrade. '
        + 'Reinstall WorkBuddy/Agent Harness or rebuild the package.');
    error.name = 'HarnessRuntimeIntegrityError';
    error.code = 'HARNESS_RUNTIME_INTEGRITY_FAILED';
    if (cause !== undefined) { error.cause = cause; }
    return error;
}

const __harnessVerified = new Set();
let __harnessRuntimeWrapped = false;

function __harnessEnsureAllVerified() {
    const pending = Object.keys(__harnessManifest.files).filter(file => !__harnessVerified.has(file));
    if (pending.length === 0) { return; }
    const issues = __harnessCollectIssues(false, pending);
    if (issues.length > 0) { throw __harnessIntegrityError(issues.join(', ')); }
    for (const file of pending) { __harnessVerified.add(file); }
}

function __harnessWrapAsyncChunkLoader() {
    if (__harnessRuntimeWrapped || !Object.hasOwn(__harnessManifest.files, 'runtime.cjs')) { return; }
    const runtime = require('./runtime.cjs');
    if (!runtime || !runtime.f || typeof runtime.f.require !== 'function' || typeof runtime.u !== 'function') {
        // If an async chunk loader exists with a drifted internal shape, fail closed via full preflight.
        if (runtime && typeof runtime.e === 'function') {
            __harnessRuntimeWrapped = true;
            __harnessEnsureAllVerified();
        }
        return;
    }
    __harnessRuntimeWrapped = true;
    const original = runtime.f.require;
    runtime.f.require = function(chunkId, promises) {
        const relative = runtime.u(chunkId);
        if (typeof relative === 'string' && Object.hasOwn(__harnessManifest.files, relative) && !__harnessVerified.has(relative)) {
            const issue = __harnessVerifyArtifact(relative, __harnessManifest.files[relative], false);
            if (issue !== undefined) { throw __harnessIntegrityError(issue); }
            __harnessVerified.add(relative);
        }
        try {
            return original.call(this, chunkId, promises);
        } catch (error) {
            const targeted = typeof relative === 'string' ? __harnessCollectIssues(true, [relative]) : [];
            if (targeted.length > 0) { throw __harnessIntegrityError(targeted.join(', '), error); }
            const issues = __harnessCollectIssues(true);
            if (issues.length > 0) { throw __harnessIntegrityError(issues.join(', '), error); }
            throw error;
        }
    };
}

function __harnessEnsureEntryVerified(request) {
    const relative = request.startsWith('./') ? request.slice(2) : request;
    const deps = __harnessEntryDeps[relative] ?? Object.keys(__harnessManifest.files);
    const pending = deps.filter(file => !__harnessVerified.has(file));
    if (pending.length === 0) { return; }
    const issues = __harnessCollectIssues(false, pending);
    if (issues.length > 0) { throw __harnessIntegrityError(issues.join(', ')); }
    for (const file of pending) { __harnessVerified.add(file); }
}

function __harnessLoad(request) {
    __harnessEnsureEntryVerified(request);
    try {
        __harnessWrapAsyncChunkLoader();
        return require(request);
    } catch (error) {
        const issues = __harnessCollectIssues(true);
        if (issues.length > 0) { throw __harnessIntegrityError(issues.join(', '), error); }
        throw error;
    }
}

exports["agent-server"] = () => __harnessLoad("./agent-server.cjs");
exports["component-mcp-tool-names"] = () => __harnessLoad("./component-mcp-tool-names.cjs");
exports["component-functional-hooks"] = () => __harnessLoad("./component-functional-hooks.cjs");
exports["component-product"] = () => __harnessLoad("./component-product.cjs");
exports["component-http"] = () => __harnessLoad("./component-http.cjs");
exports["component-plugins"] = () => __harnessLoad("./component-plugins.cjs");
exports["component-user-mcp"] = () => __harnessLoad("./component-user-mcp.cjs");
exports["component-managed-auth"] = () => __harnessLoad("./component-managed-auth.cjs");
exports["component-managed-auth-runtime"] = () => __harnessLoad("./component-managed-auth-runtime.cjs");
exports["component-config-files"] = () => __harnessLoad("./component-config-files.cjs");
exports["component-session-files"] = () => __harnessLoad("./component-session-files.cjs");
exports["component-agent-discovery"] = () => __harnessLoad("./component-agent-discovery.cjs");
exports["component-session-replay"] = () => __harnessLoad("./component-session-replay.cjs");
exports["component-session-config"] = () => __harnessLoad("./component-session-config.cjs");
exports["component-sandbox-center"] = () => __harnessLoad("./component-sandbox-center.cjs");
exports["component-runtime-assets"] = () => __harnessLoad("./component-runtime-assets.cjs");
exports["component-runtime-assets-probe"] = () => __harnessLoad("./component-runtime-assets-probe.cjs");
exports["component-sandbox"] = () => __harnessLoad("./component-sandbox.cjs");
exports["component-question-elicitation"] = () => __harnessLoad("./component-question-elicitation.cjs");
