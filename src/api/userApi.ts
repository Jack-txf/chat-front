import http from "../rquest/request";
import {LoginUser} from "../type/userType"

async function usernamePwdLoginApi( loginUser:LoginUser){
    return await http
        .post('/chatUser/login1', loginUser);
}

async function getFriendsApi(){
    return await http
        .get('/chatUser/getMyFriends');
}

async function userLogoutApi() {
    return await http.post('/chatUser/logout')
}

async function getBaseInfoApi() {
    return await http.get('/chatUser/getMyInfo')
}
async function updateNickApi(nick:string) {
    let updateForm = {
        nick: nick
    }
    return await http.post('/chatUser/updateNick', updateForm)
}

async function updatePwdApi(oldPassword:string, password:string) {
    let updateForm = {
        oldPassword: oldPassword,
        password: password
    }
    return await http.post('/chatUser/updatePwd', updateForm)
}

async function findFriendsByChatNoApi(chatNo:string) {
    return await http
        .get(`/chatUser/findFriendsByChatNo/${chatNo}`)
}

async function sendFriendInviteApi(uid:number, username:string) {
    let params:any = {
        uid: uid,
        username: username
    }
    return await http
        .post(`/chatUser/sendFriendInvite`, params)
}

export {usernamePwdLoginApi,getFriendsApi,userLogoutApi,
    getBaseInfoApi, updateNickApi, updatePwdApi, findFriendsByChatNoApi,
    sendFriendInviteApi}