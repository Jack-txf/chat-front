import http from "../rquest/request";
import {FriendPreview} from "../type/FriendLanMu";

// 同意或者拒绝
async function loadChatSegmentApi(currentFriend:FriendPreview) {
    return await http.get(`/chatMsg/getHistorySegment/${currentFriend.uid}`);
}

// 同意或者拒绝
async function getHistoryPageApi(uid:number, page:number, size:number) {
    return await http.get(`/chatMsg/getHistoryPage?uid=${uid}&page=${page}&pageSize=${size}`);
}
export {
    loadChatSegmentApi,getHistoryPageApi
}