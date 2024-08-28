<template>
  <div class="header-box">
    <div class="left-box">
        <a-avatar style="background-color: #87d068" class="user-img" :size="{ xs: 15, sm: 25, md: 32, lg: 58, xl: 65, xxl: 65 }">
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
</script>


<style scoped>
.right-box{
  display: inline-block;
  border-left: 1px solid white;
}
.age{
  font-weight: lighter;
  color: whitesmoke;
}
.username{
  color: white;
  font-family: 隶书;
  font-size: 22px;
  margin-bottom: 10px;
  margin-top: 5px;
}
.msg-flex{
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
  height: 100%;
  display: inline-block;
  margin-top: 5px;
  margin-left: 10px;
}
.left-box{
  display: inline-block;
  border-top-left-radius: 15px;
  height: 100%;
  width: 261px;
  background-color: #5e575e;
}
.header-box{
  border-top-left-radius: 15px;
  border-top-right-radius: 15px;
  width: 100%;
  height: 75px;
  background-color: #5e575e;
}
</style>