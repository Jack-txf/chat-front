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

export {usernamePwdLoginApi,getFriendsApi,userLogoutApi}