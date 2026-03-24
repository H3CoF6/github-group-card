// src/app/api/card/route.tsx
import { NextRequest, NextResponse } from 'next/server';
import { getTheme } from '@/themes';
import satori from 'satori';
import { getGroupData } from '@/platforms';
import { RequestParams } from '@/core/types';
import { GroupCard } from '@/components/GroupCard';
import { ErrorCard } from '@/components/ErrorCard';
import { readFileSync } from 'fs';
import { join } from 'path';

const fontPath = join(process.cwd(), 'public/fonts/NotoSansSC-Regular.ttf');
const fontBuffer = readFileSync(fontPath);
const fontData = new Uint8Array(fontBuffer).buffer;

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);

    const platform = searchParams.get('platform') || 'qq';
    const typeStr = searchParams.get('type');
    const type = (typeStr === 'group_id' || typeStr === 'share_code') ? typeStr : 'share_code';
    const v = searchParams.get('v');

    const themeName = searchParams.get('theme') || 'light';
    const simplify = searchParams.get('simplify') === 'true';
    const deeplink = searchParams.get('deeplink') !== 'false';
    const group_name = searchParams.get('group_name') || undefined;
    const background = searchParams.get('background') || undefined;

    const themeConfig = getTheme(themeName);

    const satoriOptions = {
        width: 400,
        height: 200,
        fonts: [{
            name: 'NotoSansSC',
            data: fontData,
            weight: 400 as const,
            style: 'normal' as const},
        // {
        //     name: 'NotoSansSC-Bold',
        //     data: fontData,
        //     weight: 600 as const,
        //     style: 'normal' as const
        // }
        ],
    };

    if (!v) {
        const errorSvg = await satori(
            <ErrorCard theme={themeConfig} message={'No Input !! '} />,
            satoriOptions
        );
        return new NextResponse(errorSvg, {
            headers: {
                'Content-Type': 'image/svg+xml',
                'Cache-Control': 'public, max-age=3600, stale-while-revalidate=600',
            },
        });
    }

    const params: RequestParams = {
        platform, type, v, theme: themeName, simplify, deeplink, group_name
    };

    try {
        const groupData = await getGroupData(params);
        console.log(groupData);

        const svgString = await satori(
            <GroupCard
                data={groupData}
                theme={themeConfig}
                platform={platform}
                simplify={simplify}
                backgroundUrl={background}
            />,
            satoriOptions
        );

        return new NextResponse(svgString, {
            headers: {
                'Content-Type': 'image/svg+xml',
                'Cache-Control': 'public, max-age=3600, stale-while-revalidate=600',
            },
        });

    } catch (error: any) {
        console.error('[Generate Card Error]:', error.message);
        const errorSvg = await satori(
            <ErrorCard
                theme={themeConfig}
                message={error.message || `Failed to fetch data for ${platform}.`}
            />,
            satoriOptions
        );

        return new NextResponse(errorSvg, {
            headers: {
                'Content-Type': 'image/svg+xml',
                'Cache-Control': 'public, max-age=3600, stale-while-revalidate=600',
            },
        });
    }
}