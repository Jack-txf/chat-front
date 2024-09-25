<template>
  <div class="header-box">
    <a-modal v-model:open="userInfoView" title="Basic Modal" @ok="handleOk">
      <p>Some contents...</p>
      <p>Some contents...</p>
      <p>Some contents...</p>
    </a-modal>

    <div class="left-box">
        <a-avatar @click="userInfo()" style="background-color: #87d068" class="user-img" :size="{ xs: 10, sm: 15, md: 25, lg: 50, xl: 30, xxl: 40 }">
          <template #icon>
            <UserOutlined />
          </template>
        </a-avatar>
      <div class="msg-box">
        <div class="msg-flex">
          <span class="username">王二狗萨顶顶</span>
          <span class="age">圈龄：1&nbsp;年</span>
        </div>
      </div>
    </div>

    <div class="right-box">
      当前房间：123畅聊群
    </div>
  </div>
</template>

<script setup lang="ts">
import { UserOutlined } from '@ant-design/icons-vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

//========================================数据区
const userInfoView = ref<boolean>(false);
const router = useRouter();

//=================================================
const userInfo = () => {
  userInfoView.value = true;

}
const handleOk = (e: MouseEvent) => {
  console.log(e);
  userInfoView.value = false;
  router.push({
    name:"aiChat"
  })
};
</script>


<style scoped>
.right-box{
  text-align: center;
  display: inline-block;
  /*border-left: 1px solid white;*/
  color: navajowhite;
  font-family: 华文琥珀;
  font-size: large;
  height: 50px;
  line-height: 50px;
  position: relative;
  top: 10px;
  left: 23%;
}
.age{
  font-weight: lighter;
  color: whitesmoke;
  font-size: 12px;
}
.username{
  color: white;
  font-family: 隶书;
  font-size: 18px;
  margin-bottom: 10px;
  margin-top: 5px;
}
.msg-flex{
  margin-top: 5px;
  position: relative;
  left: -10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.msg-box{
  position: absolute;
  display: inline-block;
  height: 75px;
  width: 180px;
}
.user-img{
  cursor: pointer;
  height: 100%;
  display: inline-block;
  margin-top: 15px;
  margin-left: 10px;
}
.left-box{
  display: inline-block;
  border-top-left-radius: 15px;
  height: 100%;
  width: 261px;
  background-color: #5e575e;

  /*border-right: 1px navajowhite solid;*/
}
.header-box{
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
  width: 100%;
  height: 75px;
  background-color: #5e575e;
}
</style>