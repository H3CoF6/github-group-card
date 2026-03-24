import * as cheerio from 'cheerio';

export interface QQParsedData {
    groupinfo: {
        name: string;
        avatar: string;
        memberCnt: number;
        groupcode: string;
        memberAvatars: string[];
    };
    activity?: Array<{ desc: string; count: number; percentage: number }>;
    member_info?: {
        member_tags: Array<{ title: string; subtitle: Array<{item: string}>; color?: string }>;
    };
}

export function extractNuxtData(htmlStr: string): QQParsedData | null {
    try {
        const $ = cheerio.load(htmlStr);
        const scriptContent = $('#__NUXT_DATA__').text();

        if (!scriptContent) return null;

        const nuxtArray = JSON.parse(scriptContent);
        if (!Array.isArray(nuxtArray)) return null;

        for (const item of nuxtArray) {
            if (typeof item === 'string' && item.includes('"groupinfo"') && item.includes('"base_info"')) {
                try {
                    const parsedObj = JSON.parse(item);
                    if (parsedObj && parsedObj.groupinfo && parsedObj.groupinfo.groupcode) {
                        // console.log(parsedObj.groupinfo.memberAvatars);
                        return parsedObj as QQParsedData;
                    }
                } catch  {
                }
            }
        }
        return null;
    } catch {
        return null;
    }
}