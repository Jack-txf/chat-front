<template>

  <div class="main-all-box">
    <Header></Header>
    <div class="main-body">
      <Sider></Sider>
      <Chat></Chat>
    </div>
  </div>

</template>
<script setup lang="ts">


import Header from "../components/header/Header.vue";
import Sider from "../components/body/Sider.vue";
import Chat from "../components/body/Chat.vue";
</script>

<style scoped>
.main-all-box {
  border-radius: 15px;
  width: 1180px;
  height: 675px;
  /*background-color: skyblue;*/
  margin: auto 0;
}
.main-body{
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: baseline;
}
</style>