<template>
  <div class="info-box">
    <div class="nick-box">
      <span style="width: 70px; padding: 0; margin: 0">chat号:</span>
      <a-input-group compact>
        <a-input :disabled="true" v-model:value="username" style="width: calc(100% - 80px)" />
        <a-tooltip title="复制chat号">
          <a-button @click="copyUsername()">
            <template #icon><CopyOutlined /></template>
          </a-button>
        </a-tooltip>
      </a-input-group>
    </div>
    <div class="nick-box">
      <div>昵称: &nbsp;&nbsp;&nbsp;</div>
      <div>
        <a-input v-model:value="nickName" placeholder="请输入昵称">
          <template #prefix>
            <user-outlined />
          </template>
        </a-input>

        <a-tooltip title="修改">
          <a-button :disabled="btn1" size="small" :icon="h(ToolTwoTone)" @click="updateNickFun">修改</a-button>
        </a-tooltip>
      </div>
    </div>

    <div class="nick-box">
      <div>旧密码: &nbsp;&nbsp;&nbsp;</div>
      <div>
        <a-input-password v-model:value="oldPassword" placeholder="请输入旧密码" :maxlength="20">
          <template #prefix>
            <ApiTwoTone />
          </template>
        </a-input-password>
      </div>
    </div>

    <div class="nick-box">
      <div>新密码: &nbsp;&nbsp;&nbsp;</div>
      <div>
        <a-input-password v-model:value="password" placeholder="请输入新密码" :maxlength="20">
          <template #prefix>
            <SmileTwoTone />
          </template>
        </a-input-password>

        <a-tooltip title="修改">
          <a-button :disabled="btn2" @click="updatePwdFun" size="small" :icon="h(ToolTwoTone)">修改</a-button>
        </a-tooltip>
      </div>
    </div>


  </div>
</template>

<script lang="ts" setup>
import {ref, h, onMounted, toRefs, watch} from "vue";
import { CopyOutlined,UserOutlined,ToolTwoTone,ApiTwoTone,SmileTwoTone } from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
// 引入api
import {getBaseInfoApi, updateNickApi, updatePwdApi} from "../../api/userApi";
// pinia
import {allChatStore} from "../../store";
const state = allChatStore();
const {hasLogin, nick, username} = toRefs(state)


const nickName = ref<string>('')
const oldPassword = ref<string>('')
const password = ref<string>('')
const btn1 = ref<boolean>(false)
const btn2 = ref<boolean>(false)

const copyUsername = ()=>{
  console.log('复制到剪切板')
}
onMounted(()=>{
  watch( () => hasLogin, (newVal, oldVal)=> {
    console.log('新' + newVal);
    console.log('旧' + oldVal);
  })

  if (hasLogin.value)getMyBaseInfo(); // 获取一下基本信息
  nickName.value = nick.value
})


const getMyBaseInfo = () => { // 获取基本信息的方法
  getBaseInfoApi()
    .then( (res:any)=>{
      if ( res.code == 200 ) { // 得到基本信息ok
        nickName.value = res.data.myBaseInfo.nick
        username.value = res.data.myBaseInfo.username
      } else {
        message.error('基本信息获取失败: ' + res.data.msg);
      }
    }).catch((err:any)=>{
      message.error('出错了: ' + err);
    })
}
const updateNickFun = () => { // 修改昵称的方法, 记得把store里面的nick也修改了
  btn1.value = true;
  updateNickApi(nickName.value)
    .then((res:any)=>{
      if ( res.code == 200 ) {
        nick.value = res.data.myBaseInfo.nick //把store里面的nick也修改了
        nickName.value = nick.value
        username.value = res.data.myBaseInfo.username
        message.success('昵称更新成功！')
        btn1.value = false;
      } else {
        message.error('更新昵称出错: ' + res.data.msg);
        btn1.value = false;
      }
    }).catch((err:any)=>{
      message.error('出错了: ' + err);
      btn1.value = false;
    })
}
const updatePwdFun = () => { // 修改密码的方法
  btn2.value = true;
  if ( oldPassword.value.length == 0 || password.value.length == 0 ) {
    message.error('密码长度不能为0！');
    btn2.value = false;
    return ;
  }
  updatePwdApi(oldPassword.value, password.value)
    .then((res:any)=>{
      if ( res.code == 200 ) {
        message.success(res.data.msg)
        password.value = ''
        oldPassword.value = ''
      } else {
        message.error('修改密码出错: ' + res.data.msg);
        password.value = ''
        oldPassword.value = ''
      }
      btn2.value = false;
    }).catch((err:any)=>{
      message.error('出错了: ' + err);
      btn2.value = false;
      password.value = ''
      oldPassword.value = ''
    })
}

</script>

<style scoped>
.info-box{
  display: flex;
  justify-content: flex-start;
  flex-direction: column;
  align-items: flex-start;
}
.nick-box {
  display: flex;
  justify-content: flex-start;
  flex-direction: row;
  align-items: center;

  margin-top: 25px;
  margin-left: 20px;
}
</style>