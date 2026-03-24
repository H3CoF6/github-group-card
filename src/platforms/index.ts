import { RequestParams, StandardGroupData } from '@/core/types';
import { qqFetcher } from './qq/fetcher';

export async function getGroupData(params: RequestParams): Promise<StandardGroupData> {
    const { platform } = params;

    switch (platform.toLowerCase()) {
        case 'qq':
            return qqFetcher(params);
        default:

            throw new Error(`Platform '${platform}' is not supported yet.`);
    }
}