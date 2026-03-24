export interface BaseRequestsParams {
    platform: string
    theme?: string
    font?: string
    background?: string
}

export interface QQRequestsParams {
    type: 'share_code' | 'group_id'
    v: string
    simplify?: boolean
    deeplink?: boolean
    group_name?: string
}

export type PlatformRequestsParams = QQRequestsParams

export interface RequestParams extends BaseRequestsParams, PlatformRequestsParams {

}


export interface StandardGroupData {
    id: string;
    name: string;
    avatarUrl: string;
    memberCount?: number;
    desc?: string;
    memberAvatars?: string[];
    url?: string;

    tags?: Array<{ label: string; value: string | number; color?: string }>;
}

export interface ThemeConfig {
    name: string;
    colors: {
        background: string;
        textPrimary: string;
        textSecondary: string;
        iconPrimary: string;
        border: string;
        tagBackground: string;
        tagText: string;
    };
}


export interface PlatformAdapter {
    platformName: string;
    fetchData: (params: RequestParams) => Promise<StandardGroupData>;
}