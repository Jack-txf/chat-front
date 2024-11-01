import http from "../rquest/request";
import {LoginUser} from "../type/userType"

async function usernamePwdLoginApi( loginUser:LoginUser){
    // console.log('账号密码登录请求')
    // console.log(loginUser)
    const res = await http.post('/api/chatUser/login1', loginUser)
    console.log(res);
    return res;
}

export {usernamePwdLoginApi}