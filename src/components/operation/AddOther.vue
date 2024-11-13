<template>
  <div class="add-box">
    <a-segmented v-model:value="nowOpt" block :options="data" style="margin-top: 40px"/>

    <br />
    <a-input-search style="width: 300px;"
        v-model:value="chatNo"
        :placeholder="msgs[nowOpt]"
        enter-button="搜搜"
        :maxlength="20"
        @search="findFriend"
        size="normal">
      <template #prefix>
        <user-outlined v-if="nowOpt==0"/>
        <team-outlined v-if="nowOpt==1"/>
      </template>
    </a-input-search>

    <a-card v-if="findState === 0" hoverable style="margin-top: 20px">
      请输入您想搜索的内容
    </a-card>

    <a-spin v-if="findState === 1" style="margin-top: 20px" />

    <a-card v-if="findState === 2" hoverable style="margin-top: 20px">
      <template #actions>
        <plus-outlined key="setting" v-if="invite_state === 0" @click="sendFriendInvite"/>
        <span v-if="invite_state === 1">已经是您的好友</span>
        <span v-if="invite_state === 2">已发送好友申请</span>
      </template>
      <a-card-meta :title="friendObj.nick" :description="friendObj.username">
        <template #avatar>
          <a-avatar>{{friendObj.nick.charAt(0)}}</a-avatar>
        </template>
      </a-card-meta>
    </a-card>

    <a-empty v-if="findState === 3" :description="null" style="margin-top: 20px"/>

  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import { UserOutlined,TeamOutlined,PlusOutlined} from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import {findFriendsByChatNoApi, sendFriendInviteApi} from "../../api/userApi.ts";

const data = reactive([{label:'寻找好友', value:0}, {label:'寻找群聊', value: 1}]);
const nowOpt = ref(data[0].value);
const msgs = reactive(['请输入对方chat号','请输入群聊号'])
const chatNo = ref<string>(''); // chat号
// 搜索出来的用户
const findState = ref(0); // 0-初始状态  1-搜索中  2-有结果了  3-搜索出了问题
const friendObj = reactive({
  uid: 0,
  nick: '',
  username: ''
})
const invite_state = ref(-1); // 用户与当前搜索的好友的状态
// 点击按钮“搜搜”触发的事件
const findFriend = ()=>{
  findState.value = 1
  if ( chatNo.value.length == 0 ) {
    message.error('请输入您想寻找的内容')
    findState.value = 0
    return ;
  }
  findFriendsByChatNoApi(chatNo.value)
    .then((res:any)=>{
      if ( res.code == 200 ) {
        message.success('找到了，你看看是不是的')
        friendObj.nick = res.data.friend.nick
        friendObj.username = res.data.friend.username
        friendObj.uid = res.data.friend.uid
        findState.value = 2
        invite_state.value = res.data.sign;
      } else {
        message.error(res.data.msg)
        findState.value = 3
      }
    }).catch((err:any)=>{
      findState.value = 3
      message.error('系统出现异常了，请重新登录试试' + err)
    })
}

// 点击加号触发发送好友申请事件
const sendFriendInvite = () => {
  sendFriendInviteApi(friendObj.uid, friendObj.username)
    .then((res:any)=>{
      if ( res.code == 200 ){
        message.success(res.data.msg)
      }else {
        message.error(res.data.msg)
      }
    }).catch((err:any)=>{
      message.error('系统出现异常了，请重新登录试试' + err)
    })
}
</script>

<style scoped>
.add-box{
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
}
</style>