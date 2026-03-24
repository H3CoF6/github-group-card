import { ThemeConfig } from '../core/types';

export const lightTheme: ThemeConfig = {
    name: 'light',
    colors: {
        background: '#FFFFFF',
        textPrimary: '#000000',
        textSecondary: '#6B6B70', // QQ 官方灰
        iconPrimary: '#4D4D4D',
        border: '#E5E5E5',
        tagBackground: '#F2F2F2',
        tagText: '#000000',
    }
};

export const darkTheme: ThemeConfig = {
    name: 'dark',
    colors: {
        background: '#1E1E1E',
        textPrimary: '#FFFFFF',
        textSecondary: '#A1A1AA',
        iconPrimary: '#D4D4D8',
        border: '#333333',
        tagBackground: '#2D2D2D',
        tagText: '#FFFFFF',
    }
};

export const themes: Record<string, ThemeConfig> = {
    light: lightTheme,
    dark: darkTheme,
};

export const getTheme = (name: string = 'light'): ThemeConfig => {
    return themes[name] || themes.light;
};