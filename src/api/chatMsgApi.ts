import http from "../rquest/request";
import {FriendPreview} from "../type/FriendLanMu";

// 同意或者拒绝
async function loadChatSegmentApi(currentFriend:FriendPreview) {
    return await http.get(`/chatMsg/getHistorySegment/${currentFriend.uid}`);
}
export {
    loadChatSegmentApi
}