'use strict';
const __harnessFs = require('node:fs');
const __harnessPath = require('node:path');
const __harnessCrypto = require('node:crypto');
const __harnessManifest = {"version":1,"files":{"1128.975b0d413eee1c7f.cjs":{"size":21254,"sha256":"d4ce0fa1b660037e1495651a73656888e16ae792f84babab36c256583da44f4c","preflight":"size"},"1186.8f2f5424addbeebe.cjs":{"size":132691,"sha256":"6f8837c9be9355d765973d1cdcf3282fa150733341513856414a1da14df5245d","preflight":"size"},"1560.f0a5bd21fb018c0a.cjs":{"size":134418,"sha256":"74ad164a8f18f1ba0690e9dcb37935f8c2bf0141bd34c0e74dea952be309a836","preflight":"size"},"2141.32ead03de2d1c647.cjs":{"size":12645293,"sha256":"2b0808f32366442b4c0ae7a51b82018722d35f0911dd0758cb6c5b1b07b7da38","preflight":"size"},"2348.7fbd7ef56396bd29.cjs":{"size":1493825,"sha256":"d80a1caf67e92c54e7e11731024d70526844389371d3ad5b29041e3fd0598134","preflight":"size"},"2740.aa3ec3cf6bf64362.cjs":{"size":102992,"sha256":"6a1d48dd0b99e3b1e90a2e871995fa55778ff329d04350af1d20d2fdc6c5893d","preflight":"size"},"2898.c50a68c800b35822.cjs":{"size":138462,"sha256":"6384905e5b0d641fa3afea18549ef921e986e7b8b8c9d3ec9b9335c2fc1c173f","preflight":"size"},"3410.7e3b108818d102fe.cjs":{"size":94472,"sha256":"d2bd0e794872c799632c48bc9504c99a32073e78935e4be0fc76e6318aff0d16","preflight":"size"},"368.79cd217a99e7ec86.cjs":{"size":76495,"sha256":"71704535096211dcc9e63860d577c9348e332851a8385d0b19827c605795b5ec","preflight":"size"},"3682.2a714130d2699108.cjs":{"size":927525,"sha256":"ace2e1f6bf01db6db2c1f404ce4d196edb73e78516bc65017509a036f0683186","preflight":"size"},"3809.c5f2e9b5c2777900.cjs":{"size":71709,"sha256":"37edfe06c3ee428f6ae4e3ac961c77e5686552e207b667fa46faa74a80b8a271","preflight":"size"},"4166.a24da221477e88e5.cjs":{"size":117513,"sha256":"eef2fcc5e05209d3845058cf5d7a02dcc75e2627264d78a2cd55429f73dac335","preflight":"size"},"4417.08025fcb3c80de6c.cjs":{"size":1312709,"sha256":"1b21d0a488cd59e7657b61d69c752326fbe8d717c809142756380d54a4ae76ad","preflight":"size"},"4470.bfb8b158de9cb710.cjs":{"size":108770,"sha256":"3a602aa36ded5a6eca7899f458b8e147e98b52b39178c6f443c81b5cf52d282e","preflight":"size"},"5118.c32c82a1caa3a4b1.cjs":{"size":147185,"sha256":"61c1149899ea37d3827416041962ef87e53697d8e51f06e9672c7e189a979f18","preflight":"size"},"5243.1043912e10594be6.cjs":{"size":6024635,"sha256":"323078593d880d625f48455b94d73150b77291711ef05c9dfb5e27d3ceb10875","preflight":"size"},"5905.7bf5150ecbfcf68b.cjs":{"size":122757,"sha256":"9fb68073f77c3b3d803f57ce7c8e088282ba0a55ed09b0717b9ed293d43114a6","preflight":"size"},"5918.374f9be59e4d7cac.cjs":{"size":480716,"sha256":"1c898f93bf343c629b6caf9eec86d3a23b6579c616d7014cf795a39e68f3b8e7","preflight":"size"},"6172.4b9e0a566ff945e8.cjs":{"size":151778,"sha256":"74abe4a74b9519f0735b870386a7a4f6c7bd2ff093475d591399cad0c8e707b5","preflight":"size"},"6725.3b9c8a5634b59399.cjs":{"size":244794,"sha256":"1ab771606e9a1b73addba122a37076d67a533b6c4ec971319b116dc2ab69abeb","preflight":"size"},"6994.c6a8f10af90990bc.cjs":{"size":971256,"sha256":"7d7710ed17843c238e9839bbb9f1246ff3f88c8545b559cd0d53de271ad86d51","preflight":"size"},"7374.87cfe44e6b78d77f.cjs":{"size":607654,"sha256":"9e60a116ea3e7377fd48da99849a075f797954d18cce1da2ca093731446d1ab4","preflight":"size"},"7410.033f23752912cad6.cjs":{"size":116155,"sha256":"580e83bac514a6a9ca50f6ec2d361f58c7446a883bcdc6822f423b9581682bfa","preflight":"size"},"7539.615fab70d843116b.cjs":{"size":107890,"sha256":"8ccbd6777dcc459935a33a73320bbd2e81505844dfc06172993e412ed23c66f2","preflight":"size"},"7734.78ac4c8778c19f27.cjs":{"size":527820,"sha256":"009df827fbfc68c940ef5b44581fca12cd6eb556eff7287ed2b5b97a77882c40","preflight":"size"},"8077.bc61a482ba5e5cd7.cjs":{"size":69851,"sha256":"80dd2d1608fb85bdf5f721eaa3edda810af6a284a3b89f60a8fa4cb523d44d16","preflight":"size"},"8608.29df44a3ac673149.cjs":{"size":138712,"sha256":"70df8e561322294e3d725322052850c241c3b048d07b07eca6abb4822c40bd64","preflight":"size"},"8721.3e4e9fb48275e6af.cjs":{"size":111932,"sha256":"72ca302954502ed1815a6c0982020343a32db27054006bf9618ee49d4728aaf4","preflight":"size"},"9064.55dc0707cca817b5.cjs":{"size":1907896,"sha256":"cab1e7c3e329478fea9728e0673a9e343bfee53928b78cd25e4b6813c1f759f7","preflight":"size"},"9758.3e76e53db4698662.cjs":{"size":416957,"sha256":"1cafc9304bac8d7e3c50df70dce9876f47e5a3da509fd9ce4da84b8747be0ffe","preflight":"size"},"9780.84da5b5173d88839.cjs":{"size":130603,"sha256":"f04c6af72a60e7e4c8e79d194c4bc39d5fd1259f2fa745cb99ce4db26f9d2694","preflight":"size"},"af7785fffcd60469.js":{"size":60225,"sha256":"1d3af82239d3875e4cef91452a354d0539a787b46a26b8f004044d74b342cfe8","preflight":"hash"},"agent-server.cjs":{"size":218767,"sha256":"bf2b6adc879bbcdccdcfaa1e996e159131ea98a42c78da9d3b30a2b1ff84f878","preflight":"hash"},"codebuddy.js":{"size":60,"sha256":"f6f119f429324e4793c5b36b987f82aac4af2a95682dfac74337b820f8f085d3","preflight":"hash"},"component-agent-discovery.cjs":{"size":95410,"sha256":"925ab3b933b3b9d6661fe4baff540b92129456a06d0d9131c1a32ec4ae53fe7e","preflight":"hash"},"component-config-files.cjs":{"size":53643,"sha256":"14c1bc2d630e362af9cc08047e5ec7ebac0e2417c8f08bca60651349f6d288a4","preflight":"hash"},"component-functional-hooks.cjs":{"size":104695,"sha256":"5d53b1ecb014a174ac67cfb42306c497c0346431f4b55551e5213b387f178c54","preflight":"hash"},"component-http.cjs":{"size":2483,"sha256":"c018c7e59fac0751af82a19331c1b957c0798cbee2e0aeb0508db8123a329ae7","preflight":"hash"},"component-managed-auth-runtime.cjs":{"size":13363,"sha256":"d95830cc643c60156c3e516a801a07b5278ad60099114e81e8c653ca579b1590","preflight":"hash"},"component-managed-auth.cjs":{"size":4656,"sha256":"8ed90e4c30ec508f4f9c8efa0ed83a9d6e0672b8ecb11fef011cecac578123eb","preflight":"hash"},"component-mcp-tool-names.cjs":{"size":2788,"sha256":"4322a776d7154734f89bdfaf30f7941b271544b56516b65cc43c38be607b5430","preflight":"hash"},"component-plugins.cjs":{"size":128143,"sha256":"352d1bc87f9203f80bc0e87ceeaa1c056607b3210ace496f3401d2ba58887b18","preflight":"hash"},"component-product.cjs":{"size":6533,"sha256":"a97f6404999cb02d4f5fcd556471094b03b0f61069d764d0d588f17799a7f592","preflight":"hash"},"component-question-elicitation.cjs":{"size":3186,"sha256":"b9eed7386dba375690207ea46cc25636a2f3c197051a71a4181c6fd0aba47787","preflight":"hash"},"component-runtime-assets-probe.cjs":{"size":104802,"sha256":"b0f0ea3527c4eca380e7cec92b1f751d3698a7c2d5536e72d7c8f064d3f8eb5e","preflight":"hash"},"component-runtime-assets.cjs":{"size":816,"sha256":"5a0bde00d360e5a7301f8955bd81342d7db3f8e55ab70a86403eb36e4463fdc8","preflight":"hash"},"component-sandbox-center.cjs":{"size":140300,"sha256":"6269aa3c813114d6f56e930896b31e27c8f74460f75cde5635fffbb5a6500d45","preflight":"hash"},"component-sandbox.cjs":{"size":1078,"sha256":"77f8200eae19da58f474c057ea13f68cb73fc3a44eee2b6292729f2cd6390443","preflight":"hash"},"component-session-config.cjs":{"size":71564,"sha256":"899185afd9b8105f0791d571b9230e8d6b57a7e11b030d1e562403bda088c268","preflight":"hash"},"component-session-files.cjs":{"size":155740,"sha256":"2ae602b69fcc61abd83a521d38b8071dabb76f66dbaf4dd0fddf4fc7be225338","preflight":"hash"},"component-session-replay.cjs":{"size":81605,"sha256":"d167f83ae349fcd8b3d3638e3051cd58edd9881a021f536309ea45b1ff2454fa","preflight":"hash"},"component-user-mcp.cjs":{"size":14180,"sha256":"295168742f87ca94956f02fd7da18f63166e630ba302185e0de4893fae23e1cb","preflight":"hash"},"f7178a72dfe8ebdd.js":{"size":112714,"sha256":"8d82f8ba09f92f56cd40daefdf57aec373d9dfd03db7f2b61c56e93da4472bf2","preflight":"hash"},"image-process-worker.cjs":{"size":376517,"sha256":"4eeb4a66c5b0f23ef88c4081af194c6e18c420dee6f6205be3381d3cab1e4e05","preflight":"hash"},"lite/errors.js":{"size":3797,"sha256":"45c33bcb61c68ca8ffc7a9ae3d12427dd67ca51e3b2bd45c0438c7a909b79cc8","preflight":"hash"},"lite/in-memory-session-store.js":{"size":10716,"sha256":"b8622e86fe03cf11467813ae9004ab917b2b4df8dabaad993c4d388fd445d598","preflight":"hash"},"lite/tool-presets.js":{"size":4257,"sha256":"3edd29edb92a90b796d009adacc881fd3d09059a890ebc2331af6a5f2dbd3a25","preflight":"hash"},"runtime.cjs":{"size":3610,"sha256":"faa041f4660691d56d7173c1ca3fbcf3c4f598558c4d287fd3ab74735547b19e","preflight":"hash"}}};
const __harnessEntryDeps = {"agent-server.cjs":["1560.f0a5bd21fb018c0a.cjs","2898.c50a68c800b35822.cjs","368.79cd217a99e7ec86.cjs","3682.2a714130d2699108.cjs","3809.c5f2e9b5c2777900.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5118.c32c82a1caa3a4b1.cjs","5243.1043912e10594be6.cjs","5918.374f9be59e4d7cac.cjs","6172.4b9e0a566ff945e8.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7374.87cfe44e6b78d77f.cjs","7410.033f23752912cad6.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8077.bc61a482ba5e5cd7.cjs","8608.29df44a3ac673149.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.84da5b5173d88839.cjs","agent-server.cjs","runtime.cjs"],"component-functional-hooks.cjs":["368.79cd217a99e7ec86.cjs","4417.08025fcb3c80de6c.cjs","5118.c32c82a1caa3a4b1.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","component-functional-hooks.cjs","runtime.cjs"],"component-product.cjs":["4417.08025fcb3c80de6c.cjs","6725.3b9c8a5634b59399.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","component-product.cjs","runtime.cjs"],"component-http.cjs":["9758.3e76e53db4698662.cjs","component-http.cjs","runtime.cjs"],"component-plugins.cjs":["1186.8f2f5424addbeebe.cjs","1560.f0a5bd21fb018c0a.cjs","368.79cd217a99e7ec86.cjs","3682.2a714130d2699108.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5118.c32c82a1caa3a4b1.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7410.033f23752912cad6.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.84da5b5173d88839.cjs","component-plugins.cjs","runtime.cjs"],"component-user-mcp.cjs":["3410.7e3b108818d102fe.cjs","368.79cd217a99e7ec86.cjs","4417.08025fcb3c80de6c.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","9780.84da5b5173d88839.cjs","component-user-mcp.cjs","runtime.cjs"],"component-managed-auth.cjs":["1560.f0a5bd21fb018c0a.cjs","2740.aa3ec3cf6bf64362.cjs","368.79cd217a99e7ec86.cjs","3682.2a714130d2699108.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5118.c32c82a1caa3a4b1.cjs","5243.1043912e10594be6.cjs","5905.7bf5150ecbfcf68b.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7374.87cfe44e6b78d77f.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.84da5b5173d88839.cjs","component-managed-auth.cjs","runtime.cjs"],"component-managed-auth-runtime.cjs":["1560.f0a5bd21fb018c0a.cjs","2740.aa3ec3cf6bf64362.cjs","368.79cd217a99e7ec86.cjs","3682.2a714130d2699108.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5118.c32c82a1caa3a4b1.cjs","5243.1043912e10594be6.cjs","5905.7bf5150ecbfcf68b.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7374.87cfe44e6b78d77f.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.84da5b5173d88839.cjs","component-managed-auth-runtime.cjs","runtime.cjs"],"component-config-files.cjs":["368.79cd217a99e7ec86.cjs","4166.a24da221477e88e5.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","component-config-files.cjs","runtime.cjs"],"component-session-files.cjs":["1560.f0a5bd21fb018c0a.cjs","2898.c50a68c800b35822.cjs","368.79cd217a99e7ec86.cjs","3682.2a714130d2699108.cjs","3809.c5f2e9b5c2777900.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5118.c32c82a1caa3a4b1.cjs","5243.1043912e10594be6.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7374.87cfe44e6b78d77f.cjs","7410.033f23752912cad6.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8077.bc61a482ba5e5cd7.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.84da5b5173d88839.cjs","component-session-files.cjs","runtime.cjs"],"component-agent-discovery.cjs":["1560.f0a5bd21fb018c0a.cjs","368.79cd217a99e7ec86.cjs","4417.08025fcb3c80de6c.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","component-agent-discovery.cjs","runtime.cjs"],"component-session-replay.cjs":["1560.f0a5bd21fb018c0a.cjs","2898.c50a68c800b35822.cjs","368.79cd217a99e7ec86.cjs","3682.2a714130d2699108.cjs","3809.c5f2e9b5c2777900.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5118.c32c82a1caa3a4b1.cjs","5243.1043912e10594be6.cjs","5918.374f9be59e4d7cac.cjs","6172.4b9e0a566ff945e8.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7374.87cfe44e6b78d77f.cjs","7410.033f23752912cad6.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8077.bc61a482ba5e5cd7.cjs","8608.29df44a3ac673149.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.84da5b5173d88839.cjs","component-session-replay.cjs","runtime.cjs"],"component-session-config.cjs":["1560.f0a5bd21fb018c0a.cjs","2898.c50a68c800b35822.cjs","368.79cd217a99e7ec86.cjs","3682.2a714130d2699108.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5118.c32c82a1caa3a4b1.cjs","5243.1043912e10594be6.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7374.87cfe44e6b78d77f.cjs","7410.033f23752912cad6.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8077.bc61a482ba5e5cd7.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.84da5b5173d88839.cjs","component-session-config.cjs","runtime.cjs"],"component-sandbox-center.cjs":["368.79cd217a99e7ec86.cjs","4417.08025fcb3c80de6c.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","component-sandbox-center.cjs","runtime.cjs"],"component-runtime-assets-probe.cjs":["1560.f0a5bd21fb018c0a.cjs","368.79cd217a99e7ec86.cjs","3682.2a714130d2699108.cjs","4417.08025fcb3c80de6c.cjs","4470.bfb8b158de9cb710.cjs","5118.c32c82a1caa3a4b1.cjs","5243.1043912e10594be6.cjs","5918.374f9be59e4d7cac.cjs","6725.3b9c8a5634b59399.cjs","6994.c6a8f10af90990bc.cjs","7374.87cfe44e6b78d77f.cjs","7539.615fab70d843116b.cjs","7734.78ac4c8778c19f27.cjs","8721.3e4e9fb48275e6af.cjs","9064.55dc0707cca817b5.cjs","9780.84da5b5173d88839.cjs","component-runtime-assets-probe.cjs","runtime.cjs"],"component-sandbox.cjs":["368.79cd217a99e7ec86.cjs","4417.08025fcb3c80de6c.cjs","7734.78ac4c8778c19f27.cjs","component-sandbox.cjs","runtime.cjs"]};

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
