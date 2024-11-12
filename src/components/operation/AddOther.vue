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
        size="large">
      <template #prefix>
        <user-outlined v-if="nowOpt==0"/>
        <team-outlined v-if="nowOpt==1"/>
      </template>
    </a-input-search>

    <a-card hoverable style="margin-top: 30px">
      <template #actions>
        <plus-outlined key="setting" />
<!--        <span>已经是您的好友</span>-->
      </template>
      <a-card-meta title="刘德华" description="13212318911">
        <template #avatar>
          <a-avatar>刘</a-avatar>
        </template>
      </a-card-meta>
    </a-card>

  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import { UserOutlined,TeamOutlined,PlusOutlined} from '@ant-design/icons-vue';
import { message } from 'ant-design-vue';
import {findFriendsByChatNoApi} from "../../api/userApi.ts";

const data = reactive([{label:'寻找好友', value:0}, {label:'寻找群聊', value: 1}]);
const nowOpt = ref(data[0].value);
const msgs = reactive(['请输入对方chat号','请输入群聊号'])


const chatNo = ref<string>(''); // chat号
const findFriend = ()=>{
  findFriendsByChatNoApi(chatNo.value)
    .then((res:any)=>{
      if ( res.code == 200 ) {
        console.log(res.data.friend)
      } else {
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