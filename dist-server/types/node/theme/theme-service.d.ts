import { BehaviorSubject } from 'rxjs';
import { type IPrewarmStateService } from '../prewarm/prewarm-protocol';
import { SettingsManager, ThemeName } from '../settings';
import { Theme, ThemeService } from './theme-types';
export declare class ThemeServiceImpl implements ThemeService {
    currentTheme: BehaviorSubject<Theme>;
    protected resolveReady: () => void;
    readonly ready: Promise<void>;
    protected explicitThemeName?: ThemeName;
    protected currentThemeKey: ThemeName;
    protected readonly settingsManager: SettingsManager;
    protected readonly prewarmState?: IPrewarmStateService;
    /** 终端背景极性（OSC 11 探测结果）；显式主题保持用户选择，仅随主题下发元数据。 */
    protected terminalPolarity?: 'light' | 'dark';
    setTerminalPolarity(polarity: 'light' | 'dark'): void;
    /**
     * 显式 dark 系主题落在亮底终端时的文本灰度适配：dark 主题的浅色文本位
     * （text/primary/secondary 等近白、浅灰）被亮底终端直接渲染时几乎不可读
     * （模型名、capsule 按键、退出摘要、dim 消息全线发灰）。整体借用 light 主题
     * 的文本灰度位（黑字 + #666666 次要灰），彩色语义位（brand/warning/info 等
     * 用户已认可的可读色）与背景位一律不动；ANSI 命名色主题不参与。
     */
    private applyLightBgTextAdaptation;
    init(): void;
    getCurrentTheme(): Theme;
    getExplicitThemeName(): ThemeName | undefined;
    setExplicitThemeName(themeName: ThemeName | undefined): void;
    setTheme(themeKey: ThemeName): void;
    toggleTheme(): void;
}
