<template>
  <div class="chat-container" ref="chatContainer" @scroll="onScroll">
    <!-- 遍历聊天消息 -->
    <a-spin :spinning="loadOrNot">
      <div v-for="(message, index) in messages" :key="index" class="message">
        <div>
          <a-avatar v-if="message.fromUser == currentFriend.uid">{{message.fromNick.charAt(0)}}</a-avatar>
          <a-avatar style="background-color: #87d068" v-else>我</a-avatar>

          <span style="margin-left: 10px; color: orangered" v-if="message.fromUser == currentFriend.uid">{{message.fromNick}}</span>
          <span style="margin-left: 10px; color: red;" v-else><strong>我</strong></span>
          <span style="margin-left: 10px; font-size: 12px; color: gray" class="msg-box">{{message.createTime}}</span>
        </div>
        <div style="margin-left: 10px">
          {{ message.msgDesc}}
        </div>
      </div>
    </a-spin>

  </div>
</template>

<script setup lang='ts'>
import {onMounted, ref, nextTick} from "vue";
import {FriendPreview} from "../../type/FriendLanMu";
import {HistoryMsg} from "../../type/ChatMsgType";
import {getHistoryPageApi} from "../../api/chatMsgApi";
import { message } from 'ant-design-vue';
//
const loadOrNot = ref(false)
// 父组件传过来的当前选中好友的uid
const props = defineProps<{
  currentFriend: FriendPreview
}>();
const nowPage = ref(0);
const pageSize = ref(10);
// 灭有更多了
const noMore = ref(true);
// 消息列表（初始为空）
const messages = ref<HistoryMsg[]>([]);
// 获取聊天窗口 DOM 元素
const chatContainer = ref<HTMLElement | null>(null);
// 是否正在加载历史消息
const loading = ref(false);
// 第一次加载，要滚动到最底部
const firstLoad = ref(true)

// 滚动到指定位置
const scrollTo = (position: number) => {
  if (chatContainer.value) {
    chatContainer.value.scrollTop = position;
  }
};

// 加载更多历史消息
const loadMoreMessages = () => {
  if ( !noMore.value ) {
    message.warn('没有更多了..')
    loadOrNot.value = false
    return ;
  }
  ++nowPage.value;
  if (loading.value) return; // 防止重复加载
  loading.value = true;
  const oldHeight = chatContainer.value?.scrollHeight || 0; // 加载前的容器高度
  // 加载历史记录
  getHistoryPageApi(props.currentFriend.uid, nowPage.value, pageSize.value)
    .then( (res:any)=>{
      if ( res.code == 200 ) {
        const newMessages = res.data.messages;
        if ( newMessages.length <= 0 || newMessages.length < pageSize.value) {
          noMore.value = false;
        }
        messages.value = [...newMessages, ...messages.value]; // 插入历史消息到顶部
        // 等待 DOM 更新完成
        if ( firstLoad.value ) {
          firstLoad.value = false;
          nextTick(()=>{
            scrollTo(chatContainer.value?.scrollHeight || 0); // 滚动到底部
          }); // 确保 DOM 更新完成
        } else {
          nextTick(()=>{
            const newHeight = chatContainer.value?.scrollHeight || 0;
            scrollTo(newHeight - oldHeight); // 调整滚动位置，保持视觉稳定
          }); // 确保 DOM 更新完成
        }

        loading.value = false;
      }else {
        message.warn('出了点儿问题！' + res)
      }
      loadOrNot.value = false;
    }).catch((err:any)=>{
      console.log(err);
      loadOrNot.value = false;
    })
};

// 滚动事件处理函数
const onScroll = async () => {
  if (!chatContainer.value) return;
  if (chatContainer.value.scrollTop == 0) { // 滚动到顶部了
    loadOrNot.value = true; // 加载
    loadMoreMessages();
  }
};

onMounted(()=>{
  // 初始化加载最新消息
  loadMoreMessages();
})
</script>

<style scoped>
.chat-container {
  height: 400px;
  max-height: 400px;
  overflow-y: auto;
  border: 1px solid #ccc;
  padding: 10px;
  display: flex;
  flex-direction: column;
}

.message {
  padding-top: 8px;
  margin-bottom: 14px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;

  border-top: 1px solid lightgray;
}
/*滚动条样式*/
/*滚动条整体样式*/
.chat-container::-webkit-scrollbar {
  /*高宽分别对应横竖滚动条的尺寸*/
  width: 5px;
  height: 1px;
}

/*滚动条里面小方块*/
.chat-container::-webkit-scrollbar-thumb {
  border-radius: 5px;
  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
  background: #d0d0d0;
}

/*滚动条里面轨道*/
.chat-container::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
  border-radius: 10px;
  background: #ffffff;
}
</style>
