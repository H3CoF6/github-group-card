import { ThemeConfig } from '@/core/types';

interface ErrorCardProps {
    theme: ThemeConfig;
    message: string;
}

export const ErrorCard = ({ theme, message }: ErrorCardProps) => {
    return (
        <div
            style={{ backgroundColor: theme.colors.background, borderColor: theme.colors.border }}
            tw="flex w-full h-full items-center justify-center rounded-xl border-2"
        >
            <div tw="flex flex-col items-center">
                <svg tw="w-16 h-16 mb-4" style={{ color: theme.colors.iconPrimary }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span tw="text-2xl font-bold tracking-tight" style={{ color: theme.colors.textPrimary }}>
          Generation Failed
        </span>
                <span tw="text-base mt-2 max-w-[80%] text-center" style={{ color: theme.colors.textSecondary }}>
          {message}
        </span>
            </div>
        </div>
    );
};