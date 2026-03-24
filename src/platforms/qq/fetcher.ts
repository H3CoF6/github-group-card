import { RequestParams, StandardGroupData } from '@/core/types';
import { generateQQDeepLink } from './deeplink';
import { extractNuxtData } from './parser';

export async function qqFetcher(params: RequestParams): Promise<StandardGroupData> {
    const { type, v, group_name, deeplink } = params;

    if (type === 'group_id') {
        return {
            id: v,
            name: group_name || 'QQ群聊',
            avatarUrl: `https://p.qlogo.cn/gh/${v}/${v}/`,
            url: `tencent://groupwpa/?subcmd=all&param=${Buffer.from(`{"groupUin":"${v}"}`).toString('hex').toUpperCase()}`,
        };
    }

    if (type === 'share_code') {
        const initialUrl = `https://qm.qq.com/q/${v}`;

        const response = await fetch(initialUrl, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            }
        });

        if (!response.ok) {
            throw new Error(`QQ fetch failed with status: ${response.status}`);
        }

        const finalUrl = response.url;
        const urlObj = new URL(finalUrl);
        const authKey = urlObj.searchParams.get('authKey') || '';

        const html = await response.text();
        const parsedData = extractNuxtData(html);

        if (!parsedData) {
            throw new Error('Failed to parse QQ Nuxt data.');
        }

        const { groupinfo,  member_info } = parsedData;
        const groupId = groupinfo.groupcode;

        const tags: StandardGroupData['tags'] = [];

        if (!params.simplify) {
            if (member_info?.member_tags) {
                member_info.member_tags.forEach(tag => {
                    tags.push({
                        label: tag.title,
                        value: tag.subtitle?.[0]?.item || '',
                        color: tag.color
                    });
                });
            }
        }

        return {
            id: groupId,
            name: group_name || groupinfo.name,
            avatarUrl: `https://p.qlogo.cn/gh/${groupId}/${groupId}/`, // 直接用最高清的通用接口
            memberCount: groupinfo.memberCnt,
            memberAvatars: groupinfo.memberAvatars,
            tags: tags.length > 0 ? tags : undefined,
            url: deeplink && authKey
                ? generateQQDeepLink(groupId, authKey)
                : finalUrl,
        };
    }

    throw new Error('Invalid type parameter for QQ fetcher.');
}