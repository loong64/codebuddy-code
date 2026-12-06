import type { ModelRequest, ModelResponse } from '@openai/agents-core';
export declare function createToolNameNormalizer(request: Pick<ModelRequest, 'tools' | 'handoffs'>): (output: ModelResponse['output']) => void;
//# sourceMappingURL=tool-name-normalization.d.ts.map