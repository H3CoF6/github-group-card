import { StandardGroupData, ThemeConfig } from '@/core/types';
import { BsTencentQq } from "react-icons/bs";

interface GroupCardProps {
    data: StandardGroupData & { url?: string; memberAvatars?: string[] };
    theme: ThemeConfig;
    platform: string;
    simplify: boolean;
    backgroundUrl?: string;
}

export const GroupCard = ({ data, theme, platform, simplify, backgroundUrl }: GroupCardProps) => {

    const getBackgroundElement = () => {
        if (backgroundUrl) {
            return (
                <img
                    src={backgroundUrl}
                    tw="absolute inset-0 w-full h-full"
                    style={{ objectFit: 'cover', opacity: 0.15 }}
                    alt={''}
                />
            );
        }

        return (
            <div tw="absolute inset-0 flex overflow-hidden pointer-events-none">
                <div
                    style={{
                        position: 'absolute',
                        bottom: -40,
                        right: -30,
                        display: 'flex',
                        transform: 'rotate(-10deg)',
                    }}
                >
                    {platform.toLowerCase() === 'qq' ? (
                        <BsTencentQq
                            style={{
                                width: 200,
                                height: 200,
                                color: theme.colors.textPrimary,
                                opacity: 0.04
                            }}
                        />
                    ) : (
                        <span
                            tw="font-black uppercase tracking-widest"
                            style={{ fontSize: 140, color: theme.colors.textPrimary, opacity: 0.03 }}
                        >
                            {platform}
                        </span>
                    )}
                </div>
            </div>
        );
    };

    const Wrapper = data.url ? 'a' : 'div';

    return (
        <Wrapper
            {...(data.url ? { href: data.url } : {})} // 注入跳转链接
            style={{
                backgroundColor: theme.colors.background,
                borderColor: theme.colors.border,
                borderWidth: '1px',
                borderStyle: 'solid',
                width: '400px',
                height: 'auto',
                padding: '16px',
                textDecoration: 'none',
                color: 'inherit',
                display: 'flex',
            }}
            tw="flex flex-col rounded-lg relative"
        >
            {getBackgroundElement()}

            <div tw="flex flex-col w-full h-full relative">
                <div tw="flex items-center w-full">
                    <img
                        src={data.avatarUrl}
                        tw="w-16 h-16 rounded-full shadow-lg border-2 border-white/10"
                        alt={''}
                    />
                    <div tw="flex flex-col ml-5 justify-center">
                        <span tw="text-lg font-bold tracking-tight" style={{ color: theme.colors.textPrimary }}>
                            {data.name}
                        </span>

                        <div tw="flex items-center mt-1 space-x-3 text-sm" style={{ color: theme.colors.textSecondary }}>

                            {data.memberAvatars && data.memberAvatars.length > 0 && (
                                <div tw="flex items-center">
                                    {data.memberAvatars.map((avatar, idx) => (
                                        <img
                                            key={idx}
                                            src={avatar.replace('http://', 'https://')}
                                            tw="w-4 h-4 rounded-full"
                                            style={{
                                                marginLeft: idx > 0 ? '-6px' : '0',
                                                border: `1.5px solid ${theme.colors.background}`,
                                            }}
                                            alt={''}
                                        />
                                    ))}
                                </div>
                            )}

                            {data.memberCount !== undefined && (
                                <span tw="flex items-center">
                                    <svg tw="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                    {data.memberCount} 人
                                </span>
                            )}

                            <span tw="flex items-center">
                                <br></br>
                                <svg tw="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                                </svg>
                                {data.id}
                            </span>
                        </div>
                    </div>
                </div>

                {!simplify && data.tags && data.tags.length > 0 && (
                    <div tw="flex flex-col mt-auto w-full">
                        <span tw="text-xs mb-2 font-medium uppercase tracking-wider" style={{ color: theme.colors.textSecondary }}>
                            Group Tags
                        </span>
                        <div tw="flex flex-wrap w-full">
                            {data.tags.map((tag, idx) => (
                                <div
                                    key={idx}
                                    style={{ backgroundColor: theme.colors.tagBackground }}
                                    tw="flex items-center rounded-lg px-3 py-1.5 mr-2 mb-2 shadow-sm" // ！！！没动！！！
                                >
                                    <div tw="flex flex-col">
                                        <span tw="text-[10px] font-bold" style={{ color: tag.color || theme.colors.textPrimary }}>
                                            {tag.label}
                                        </span>
                                        <span tw="text-sm mt-0.5" style={{ color: theme.colors.textPrimary }}>
                                            {tag.value}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Wrapper>
    );
};