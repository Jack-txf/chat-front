import http from "../rquest/request";

// 获取消息
async function getUnReadSysMsgsApi(page:number, size:number, type:number) {
    return await http.get(`/chatmsg/getSysMsgs?page=${page}&size=${size}&type=${type}`);
}

// 同意或者拒绝
async function agreeOrRejectApi(sysmsgId:number, isAccept:number) {
    let params = {
        sysmsgId: sysmsgId,
        isAccept: isAccept
    }
    return await http.post(`/chatmsg/tackleMsg`, params);
}
export {
    getUnReadSysMsgsApi, agreeOrRejectApi
}