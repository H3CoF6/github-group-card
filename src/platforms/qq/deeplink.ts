export function generateQQDeepLink(groupUin: string, authKey: string): string {
    const timeStamp = Date.now();

    const paramObj = {
        groupUin: groupUin,
        timeStamp: timeStamp,
        authKey: authKey,
        auth: ""
    };

    const jsonString = JSON.stringify(paramObj);
    const hexParam = Buffer.from(jsonString, 'utf-8').toString('hex').toUpperCase();

    return `tencent://groupwpa/?subcmd=all&param=${hexParam}&jump_from=`;
}