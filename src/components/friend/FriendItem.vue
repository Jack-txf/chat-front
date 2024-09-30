<template>
  <div class="friend-all fitem">
    <div class="friend-avator">
      <a-avatar :size="32" class="active-checked">{{ props.friend.name.charAt(0) }}</a-avatar>
    </div>
    <div class="friend-name">
      <span class="friend-name" :title="props.friend.name">{{ props.friend.name }}</span> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    </div>
    <div class="last-msg">
      <span class="last-message" :title="props.friend.lastMessage">{{ props.friend.lastMessage }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import {defineProps} from "vue";
import {FriendPreview} from "../../type/FriendLanMu";

const props = defineProps<{
  friend: FriendPreview
}>()

</script>

<style scoped>
.fitem {
  transition: 0.3s;
}
.fitem:hover {
  background-color: #3c4141;
  color: whitesmoke;
}
.fitem:hover .active-checked {
  color: whitesmoke;
}
.fitem:hover .friend-name {
  color: whitesmoke;
}
.fitem:hover .friend-avator>.active-checked {
  background-color:orange;
  color: white;
}

.friend-all{
  cursor: pointer;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding-bottom: 10px;
  padding-top: 10px;

  /*border-bottom: 1px solid black;?*/
}

.friend-name {
  white-space:nowrap;/*强制单行显示*/
  /*text-overflow:ellipsis;!*超出部分省略号表示*!*/
  overflow:hidden;/*超出部分隐藏*/
  width: 60px;
  font-size: 14px;
  color: #131111;
}

.last-message, .last-msg {
  width: 120px;
  white-space:nowrap;/*强制单行显示*/
  text-overflow:ellipsis;/*超出部分省略号表示*/
  overflow:hidden;/*超出部分隐藏*/
  font-size: 12px;
  color: #989898;
}
</style>