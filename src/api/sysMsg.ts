import http from "../rquest/request";

async function getUnReadSysMsgsApi(page:number, size:number) {
    return await http.get(`/chatmsg/getSysMsgs?page=${page}&size=${size}`);
}

export {
    getUnReadSysMsgsApi
}