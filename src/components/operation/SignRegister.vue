<template>
  <div>
    <a-divider orientation="left">{{  showTitle }}</a-divider>
    <a-row>
         <!-- 账号密码登录 -->
        <a-col v-if="nowChoose == 1" :offset="1" class="animate__animated animate__fadeInBottomRight">
          <a-form :model="loginUserPwd" name="normal_login" class="login-form" layout="vertical" @finish="onFinish" @finishFailed="onFinishFailed">
            <a-form-item label="账号" name="loginPhone">
              <a-input v-model:value="loginUserPwd.username" :allow-clear="true">
                <template #prefix>
                  <UserOutlined class="site-form-item-icon" />
                </template>
              </a-input>
            </a-form-item>

            <a-form-item label="密码" name="password">
              <a-input-password v-model:value="loginUserPwd.password">
                <template #prefix>
                  <LockOutlined class="site-form-item-icon" />
                </template>
              </a-input-password>
            </a-form-item>

            <a-form-item>
              <a-button :disabled="disabled" type="primary" class="login-form-button" @click="userNamePasswordLogin" :loading="loginUserPwdBtnLoad">
                <template #icon><BulbTwoTone /></template>
                登录
              </a-button>
              &nbsp;&nbsp;&nbsp;<span class="change-login" @click="changeLoginMethod">换个方式登录</span>&nbsp;&nbsp;&nbsp;OR&nbsp;&nbsp;
              <a href="#" @click="nowChoose = 3">去注册一个</a>
            </a-form-item>
          </a-form>
        </a-col>

        <!-- 手机验证码登录 -->
        <a-col v-else-if="nowChoose == 2" :offset="1" class="animate__animated animate__fadeInTopRight">
          <a-form :model="phoneCodeLoginForm" name="normal_login" class="login-form" layout="vertical" @finish="onFinish" @finishFailed="onFinishFailed">
            <a-form-item label="手机号" name="loginPhone" :rules="[{ required: true, message: '请输入手机号' }]">
              <a-input v-model:value="phoneCodeLoginForm.phone" :allow-clear="true" :maxlength="11">
                <template #prefix>
                  <PhoneFilled class="site-form-item-icon" />
                </template>
              </a-input>
            </a-form-item>

            <a-form-item label="验证码" style="width: 135px;" name="loginCode" :rules="[{ required: true, message: '请输入验证码' }]" >
              <a-input id="inputNumber" v-model:value="phoneCodeLoginForm.code" :maxlength="6" :allow-clear="true">
                <template #prefix>
                  <RedditSquareFilled class="site-form-item-icon" />
                </template>
              </a-input>
            </a-form-item>
            <a-button style="position: absolute; top: 116px; left: 150px" type="primary" class="login-form-button mybtn">
              发送验证码
            </a-button>

            <a-form-item>
              <a-button :disabled="disabled" type="primary" html-type="submit" class="login-form-button">
                登录
              </a-button>
              &nbsp;&nbsp;&nbsp;<span class="change-login" @click="changeLoginMethod">换个方式登录</span>&nbsp;&nbsp;&nbsp;OR&nbsp;&nbsp;
              <a href="#" @click="nowChoose = 3">去注册一个</a>
            </a-form-item>
          </a-form>
        </a-col>
        <!-- 注册账号 -->
        <a-col v-else-if="nowChoose == 3" :offset="1" class="animate__animated animate__fadeInRight">
          <a-form :model="registerForm" name="normal_login" class="login-form" layout="vertical" @finish="onFinish" @finishFailed="onFinishFailed">
            <a-form-item label="手机号" name="retgisterPhone" :rules="[{ required: true, message: '请输入手机号' }]">
              <a-input v-model:value="registerForm.phone" :allow-clear="true">
                <template #prefix>
                  <PhoneFilled class="site-form-item-icon" />
                </template>
              </a-input>
            </a-form-item>

            <a-form-item label="验证码" style="width: 135px;" name="retgisterCode" :rules="[{ required: true, message: '请输入验证码' }]">
              <a-input v-model:value="registerForm.code" :maxlength="6" :allow-clear="true">
                <template #prefix>
                  <RedditSquareFilled class="site-form-item-icon" />
                </template>
              </a-input>
            </a-form-item>
            <a-button style="position: absolute; top: 116px; left: 150px" type="primary" class="login-form-button mybtn">
              发送验证码
            </a-button>

            <a-form-item>
              <a-button :disabled="disabled" type="primary" html-type="submit" class="login-form-button">
                注册账号
              </a-button>
              &nbsp;&nbsp;
              <a href="#" @click="nowChoose = 1">去登录</a>
            </a-form-item>
          </a-form>
        </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import 'animate.css';
import {reactive, computed, ref, toRefs} from 'vue';
import { UserOutlined, LockOutlined, PhoneFilled,RedditSquareFilled,BulbTwoTone } from '@ant-design/icons-vue';
import { allChatStore} from "../../store";
import { message } from 'ant-design-vue';
import {allChatStorage} from '../../rquest/storage.ts'

import {LoginUser} from "../../type/userType.ts"; // 引入类型
import {usernamePwdLoginApi} from "../../api/userApi.ts"

const state = allChatStore();
const {hasLogin, nick} = toRefs(state);

// 定义props
// const props = defineProps<{
//   nowOpt: number;
// }>();
// 定义emits
const emit = defineEmits(['updateValue']);

// 账号密码登录
const loginUserPwd = ref<LoginUser>({
  username: '',
  password: ''
});
const loginUserPwdBtnLoad = ref<boolean>(false)
const userNamePasswordLogin = () => {
  loginUserPwdBtnLoad.value = true;
  usernamePwdLoginApi(loginUserPwd.value)
      .then( (res:any) => {
        if ( res.code == 200 ) { // 账号密码登录成功
          // 昵称存进来
          nick.value = res.data.userInfo.nick
          // 存入token
          allChatStorage.set('chattoken', res.data.chatToken);
          // 修改pinia的登录状态
          hasLogin.value = true;
          const newValue = 2;
          emit('updateValue', newValue);
        } else { // 失败
          message.error({
            content: () => res.data.msg,
          });
        }
        loginUserPwdBtnLoad.value = false;
      }).catch( err =>{
        console.log(err)
        loginUserPwdBtnLoad.value = false;
      })
}

const nowChoose = ref<number>(1); // 现在选择的是哪个

// 手机号验证码登录数据
const phoneCodeLoginForm = reactive({
  phone: '',
  code: ''
});

// 注册表单数据
const registerForm = reactive({
  phone: '',
  code: ''
});

// 计算属性
let showTitle = computed<string>(()=>{
  switch (nowChoose.value) {
    case 1:
      return '账号密码登录';
    case 2:
      return '手机号验证码登录';
    default:
      return '注册账户';
  }
})
const changeLoginMethod = ()=>{
  if (nowChoose.value == 1 ) nowChoose.value = 2;
  else if (nowChoose.value == 2 ) nowChoose.value = 1;
}

const onFinish = (values: any) => {
  console.log('Success:', values);
};

const onFinishFailed = (errorInfo: any) => {
  console.log('Failed:', errorInfo);
};
const disabled = computed(() => {
  return !(loginUserPwd.value.username && loginUserPwd.value.password);
});



</script>

<style scoped>
.mybtn{
  padding: 0;
  text-align: center;
  font-size: 12px;
  width: 80px;
}
.change-login{
  cursor: pointer;
  color: darkgray;
  transition: 0.3s;
}
.change-login:hover{
  color: orange;
}

#components-form-demo-normal-login .login-form {
  max-width: 300px;
}
#components-form-demo-normal-login .login-form-forgot {
  float: right;
}
#components-form-demo-normal-login .login-form-button {
  width: 100%;
}
</style>