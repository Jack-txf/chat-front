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

export {usernamePwdLoginApi,getFriendsApi}