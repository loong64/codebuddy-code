/** center 下发的密文邻接上下文（`ManagedCipherEntry.occurrences` 的元素）。 */
export interface ManagedCipherOccurrence {
    /** 密文左侧紧邻的至多 2 个字符（密文在串首为空串）。 */
    left: string;
    /** 密文右侧紧邻的至多 2 个字符（密文在串尾为空串）。 */
    right: string;
}
export interface ManagedCipherEntry {
    id: string;
    plaintext: string;
    cipher: string;
    enabled: boolean;
    decidedBy?: 'ai';
    /**
     * 每处密文在 maskedContent 中的左右邻接上下文（2026-12-08 新增）：前端按
     * 「至少一侧邻接与任一条一致」区分「模型引用脱敏片段」与「模型自写号码恰好
     * 含同一密文」——前者出锁可还原，后者不出锁（防错位还原）。同一密文出现多处
     * 时按出现次序记录多条。老数据无本字段时回退旧口径（按密文匹配出锁）。
     */
    occurrences?: ReadonlyArray<ManagedCipherOccurrence>;
}
/** 单次替换命中在输出字符串中的精确区间与替换后的密文串。 */
export interface KnownStringReplacementHit {
    start: number;
    end: number;
    replacement: string;
}
/**
 * 预编译一次 Trie 替换器，用于对嵌套对象/数组内多个字符串字段做最长匹配优先替换，
 * 避免每条字符串都 O(N × M) 遍历候选列表或重复建表。
 * 可选传入 `onReplace` 回调，在替换当趟同步记录密文在输出文本中的精确区间，避免事后二次全文扫描。
 */
export declare function createKnownStringReplacer(replacements: ReadonlyMap<string, string>): (source: string, onReplace?: (hit: KnownStringReplacementHit) => void) => string;
/** Replace registered ciphertexts once, without rescanning inserted plaintext. */
export declare function replaceKnownStrings(source: string, replacements: ReadonlyMap<string, string>): string;
/**
 * 按还原判定替换已登记的密文，无法判定还原的命中原地保留。
 *
 * 与 {@link replaceKnownStrings} 的区别：数字型明文落在更长的数字串内部、或同一密文
 * 多处出现时，一律保留密文原样，避免把模型自写的号码改残。
 */
export declare function restoreKnownStrings(source: string, index: ReadonlyMap<string, Readonly<ManagedCipherEntry>>): string;
export interface SensitiveCipherProtectionRange {
    /** 密文在展示文本中的起始偏移（左闭）。 */
    start: number;
    /** 密文在展示文本中的结束偏移（右开）。 */
    end: number;
}
export interface SensitiveCipherProtectionItem {
    ciphertext: string;
    plaintext?: string;
    protectionId?: string;
    ruleNames?: string[];
    decidedBy?: 'ai';
    /**
     * 密文在展示文本中出现的位置。老数据没有该字段，只能退化为按密文全量查找；
     * 带该字段时投影只认这些位置，避免把模型自写数字里巧合出现的密文当成引用。
     */
    ranges?: SensitiveCipherProtectionRange[];
    /**
     * 每处密文在 maskedContent 中的左右邻接上下文（透传
     * `ManagedCipherEntry.occurrences`）：嵌入数字串中的密文按「至少一侧邻接一致」
     * 判定引用，不一致判定为模型自写、不出锁。老数据缺省回退旧口径。
     */
    occurrences?: ManagedCipherOccurrence[];
}
export interface SensitiveCipherProtectionMetadata {
    version: 1;
    items: SensitiveCipherProtectionItem[];
}
export interface SensitivePlaintextProtectionItem {
    start: number;
    end: number;
    ciphertext?: string;
    /**
     * 该区间对应的明文，用于「点击锁还原」。
     *
     * `start`/`end` 的坐标基准是「明文流」（见 `managed-cipher-stream-restorer`）：
     * 显示文本（密文投影）与明文流等长对齐、同区间内容相反，UI 按显示文本切片只会
     * 切到密文。因此条目必须携带明文，点击还原时优先用它，缺失才退回切片兜底。
     */
    plaintext?: string;
    protectionId?: string;
    ruleNames?: string[];
    decidedBy?: 'ai';
}
export interface SensitivePlaintextProtectionMetadata {
    version: 2;
    items: SensitivePlaintextProtectionItem[];
}
export type SensitiveProtectionItem = SensitiveCipherProtectionItem | SensitivePlaintextProtectionItem;
export type SensitiveProtectionMetadata = SensitiveCipherProtectionMetadata | SensitivePlaintextProtectionMetadata;
/**
 * 按 Unicode 标量值（code point）从 `end` 向前截取至多 `count` 个完整字符，
 * 与 Rust 端 `.chars()` 切窗口径一致，避免代理对（emoji / 扩展汉字）被按 UTF-16 code unit 截断。
 */
export declare function takeTrailingCodePoints(value: string, end: number, count: number): string;
/**
 * 按 Unicode 标量值（code point）从 `start` 向后截取至多 `count` 个完整字符，
 * 与 Rust 端 `.chars()` 切窗口径一致。
 */
export declare function takeLeadingCodePoints(value: string, start: number, count: number): string;
/**
 * 密文左右邻接是否与任一条下发上下文一致（至少一侧）。
 *
 * 无 occurrences（老数据）恒为 true——回退旧口径（按密文匹配出锁）。
 */
export declare function occurrenceContextMatch(content: string, start: number, end: number, occurrences: ReadonlyArray<ManagedCipherOccurrence> | undefined): boolean;
/**
 * 判断一处密文命中能否还原（2026-12-08 上下文指纹口径，替代 12-07 的数字邻接拒绝）：
 *
 * - 无明文的条目只渲染不可点击的密文标签，恒可匹配；
 * - 非数字型明文/密文（品牌 token、高熵串）不做数字邻接判定，恒可匹配；
 * - 密文左右邻接都不是数字（模型用空格/标点断句的引用）——安全引用，恒可匹配；
 * - 密文嵌在数字串中（左右至少一侧邻接数字）——需与 center 下发的 occurrences
 *   至少一侧邻接一致才判定为「引用」（模型照抄脱敏原文），否则判为「模型自写号码
 *   恰好含同一密文」、不还原不出锁；无 occurrences 的老数据回退旧口径（可匹配）。
 *
 * 与 conversation-render 的同名判定必须保持一致。
 */
export declare function restorableCiphertextMatch(content: string, start: number, end: number, plaintext: string | undefined, occurrences?: ReadonlyArray<ManagedCipherOccurrence>): boolean;
export declare function readItemRanges(value: unknown, ciphertext: string): SensitiveCipherProtectionRange[] | undefined;
export declare function readItemOccurrences(value: unknown): ManagedCipherOccurrence[] | undefined;
export declare function sanitizeSensitiveProtectionMetadata(content: string, candidate: unknown): SensitiveProtectionMetadata | undefined;
/** Merge same-version sidebands. A runtime plaintext range wins over persisted ciphertext metadata. */
export declare function mergeSensitiveProtectionMetadataCandidates(...candidates: unknown[]): SensitiveProtectionMetadata | undefined;
export declare function createSensitiveProtectionMetadata(content: string, entries: ReadonlyArray<Readonly<ManagedCipherEntry>>, ruleNames?: readonly string[]): SensitiveCipherProtectionMetadata | undefined;
export declare function mergeSensitiveProtectionMetadata(content: string, ...candidates: unknown[]): SensitiveProtectionMetadata | undefined;
/** Validate Center-issued entries before they enter a sensitive-content restore path. */
export declare function buildManagedCipherEntryIndex<T extends ManagedCipherEntry = ManagedCipherEntry>(expectedKeys: ReadonlySet<string> | undefined, entries: unknown, key: 'cipher' | 'plaintext' | 'id'): Map<string, Readonly<T>> | undefined;
