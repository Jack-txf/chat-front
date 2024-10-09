<template>
  <div class="wechat-container">
    <a-modal v-model:open="showMenuSign" width="1000px" title="操作栏" @ok="showMenu">
      <OperationAll />
    </a-modal>

    <a-layout class="wechat-layout">
      <!-- 侧边！ -->
      <a-layout-sider width="280" class="friend-list">
        <!--个人信息及搜索框-->
        <div class="user-info">
          <a-badge count="5" :overflow-count="99">
            <a-avatar class="rotate-on-hover" style="background-color: #87d068" @click="showMenu">
              <template #icon>
                <SettingTwoTone />
              </template>
            </a-avatar>
          </a-badge>
          <span class="username">世界上最闪亮的帅哥</span>
        </div>
        <a-input-search placeholder="查找好友" style="margin-bottom: 16px;" />

        <!--好友栏位-->
        <div class="friend-lanmu">
          <div v-for="(item, index) in friends" :key="index">
            <FriendItem :class="activeOrNot(item) ? 'active-item' : null" :friend="item" @click="selectFriend(item)"/>
          </div>
        </div>
      </a-layout-sider>

    <!--右边主体、-->
      <a-layout>
        <!--当前聊天框的 名称-->
        <a-layout-header class="chat-header">
          <span v-if="currentFriend">{{ currentFriend.name }}</span>
        </a-layout-header>

        <!--聊天主体------------------- -->
        <a-layout-content class="chat-content">
          <div class="message-list" ref="messageList">
            <div
                v-for="message in messages"
                :key="message.id"
                :class="['message', message.isSelf ? 'message-self' : 'message-friend']"
            >
              <a-avatar :size="32" :src="currentFriend?.avatar">
                {{ message.isSelf ? '我' : currentFriend?.name.charAt(0) }}
              </a-avatar>
              <a-card class="message-bubble">
                {{ message.content }}
              </a-card>
            </div>
          </div>
        </a-layout-content>

        <!--发送消息框-->
        <a-layout-footer class="chat-footer">
          <div>
            <a-popover title="表情包" trigger="click">
              <template #content>
                <!-- 使用表情选择组件 -->
                <EmojiPicker
                    :native="true"
                    :display-recent="true"
                    :hide-search="true"
                    :offset="50"
                    @select="onSelectEmoji"
                >
                </EmojiPicker>
              </template>
              <a-button size="small" style="margin-bottom: 5px" type="primary" shape="circle" :icon="h(SmileOutlined)" />
            </a-popover>
          </div>
          <a-input
              v-model:value="inputMessage"
              placeholder="输入消息..."
              @pressEnter="sendMessage"
          >
            <template #suffix>
              <a-button type="primary" @click="sendMessage">
                <template #icon><SendOutlined /></template>
                发送
              </a-button>
            </template>
          </a-input>
        </a-layout-footer>

      </a-layout>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
// 导入表情选择组件
import EmojiPicker from 'vue3-emoji-picker'
import {ref, h, onMounted, nextTick} from 'vue';
import { SendOutlined,SmileOutlined,SettingTwoTone } from '@ant-design/icons-vue';
import FriendItem from "../components/friend/FriendItem.vue";
import OperationAll from "../components/operation/OperationAll.vue";
import {FriendPreview} from "../type/FriendLanMu.ts";
const friends = ref([
  { id: 20, name: '张三', avatar: '/friend-avatar-1.jpg', lastMessage: '今天天气真好好大夫撒谎大赛哦回答搜i很大死哦等哈搜i很大赛哦好滴哦啊是大好大黑丝哦啊,今天天气真好好大夫撒谎大赛哦回答搜i很大死哦等哈搜i很大赛哦好滴哦啊是大好大黑丝哦啊，今天天气真好好大夫撒谎大赛哦回答搜i很大死哦等哈搜i很大赛哦好滴哦啊是大好大黑丝哦啊，今天天气真好好大夫撒谎大赛哦回答搜i很大死哦等哈搜i很大赛哦好滴哦啊是大好大黑丝哦啊' },
  { id: 2, name: '李四', avatar: '/friend-avatar-2.jpg', lastMessage: '周末有空吗？' },
  { id: 3, name: 'asdsa', avatar: '/friend-avatar-3.jpg', lastMessage: '记得带伞哦' },
  { id: 4, name: 'dqwq', avatar: '/friend-avatar-1.jpg', lastMessage: '今天天气真好' },
  { id: 5, name: '陈狂帅', avatar: '/friend-avatar-2.jpg', lastMessage: '周末有空吗？' },
  { id: 6, name: '赵丽虎', avatar: '/friend-avatar-3.jpg', lastMessage: '记得带伞哦' },
  { id: 7, name: '娇滴滴', avatar: '/friend-avatar-1.jpg', lastMessage: '今天天气真好' },
  { id: 8, name: '黄轲', avatar: '/friend-avatar-2.jpg', lastMessage: '周末有空吗？' },
  { id: 9, name: '陈慧', avatar: '/friend-avatar-3.jpg', lastMessage: '记得带伞哦' },
  { id: 10, name: '田小锋', avatar: '/friend-avatar-1.jpg', lastMessage: '今天天气真好' },
  { id: 11, name: '刘成凯', avatar: '/friend-avatar-2.jpg', lastMessage: '周末有空吗？' },
  { id: 12, name: '边佳旭', avatar: '/friend-avatar-3.jpg', lastMessage: '记得带伞哦' },
  { id: 13, name: '额密密麻麻', avatar: '/friend-avatar-3.jpg', lastMessage: '记得带伞哦' },
  { id: 14, name: '哈哈哈', avatar: '/friend-avatar-3.jpg', lastMessage: '记得带伞哦' },
  { id: 15, name: '123123', avatar: '/friend-avatar-3.jpg', lastMessage: '记得带伞哦' },
]);
const currentFriend = ref(friends.value[0]); // 当前选中的哪个
const messages = ref([
  { id: 1, content: '你好啊!', isSelf: false },
  { id: 2, content: '最近怎么样?', isSelf: true },
]);
const inputMessage = ref('');
const messageList = ref<HTMLDivElement | null>(null);
const showMenuSign = ref<boolean>(true);

onMounted(()=>{
  scrollToBottom();

  // setInterval(()=>{
  //   messages.value.push({
  //     id: messages.value.length + 1,
  //     content: '好的，我知道了',
  //     isSelf: false,
  //   });
  //   scrollToBottom();
  // }, 1000);
});
// 点击齿轮弹出操作========
const showMenu = () =>{
  showMenuSign.value = !showMenuSign.value;
};
//==================

const activeOrNot = ( item:FriendPreview ) => {
  return item.id == currentFriend.value.id;
};

const selectFriend = (item:any) => {
  if ( item.id != currentFriend.value.id ) {
    currentFriend.value = item; // 修改当前选中的
    // 输入框清除
    inputMessage.value = '';
    // 在实际应用中，这里应该加载选中好友的聊天记录
    messages.value = [
      { id: 1, content: `你好，我是${currentFriend.value.name}`, isSelf: false },
      { id: 2, content: '很高兴认识你!', isSelf: true },
    ];
  }
};
// 选择表情
function onSelectEmoji(emoji:any) {
  inputMessage.value += emoji.i;
}

const sendMessage = () => {
  if (inputMessage.value.trim() !== '') {
    messages.value.push({
      id: messages.value.length + 1,
      content: inputMessage.value,
      isSelf: true,
    });
    inputMessage.value = '';

    nextTick(()=>{
        scrollToBottom();
    })


    // 模拟好友回复
    setTimeout(() => {
      messages.value.push({
        id: messages.value.length + 1,
        content: '好的，我知道了',
        isSelf: false,
      });

      nextTick(()=>{
        scrollToBottom();
      })
    }, 1000);
  }
};
const scrollToBottom = () => {
  if (messageList.value) {
    messageList.value.scrollTop = messageList.value.scrollHeight;
  }
};

</script>

<style scoped>
.rotate-on-hover {
  transition: transform 0.5s ease;
}

.rotate-on-hover:hover {
  transform: rotate(180deg) scale(1.2);
}

.active-item{
  background-color: wheat;
}

.wechat-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-image: url("../assets/back.png");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
  padding: 20px;
  /*background: linear-gradient(135deg, #1a1c20 0%, #2b2f3a 100%);*/
}

.wechat-layout {
  width: 100%;
  max-width: 1200px;
  height: 80vh;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
}

.friend-list {
  background: #2e3238;
}

.user-info {
  cursor: pointer;
  padding: 18px;
  display: flex;
  align-items: center;
  color: #fff;
}

.username {
  margin-left: 12px;
  font-size: 16px;
}
.friend-lanmu{
  overflow-y: auto;
  background-color: whitesmoke;
  height: 100%
}
/*滚动条样式*/
/*滚动条整体样式*/
.friend-lanmu::-webkit-scrollbar {
  /*高宽分别对应横竖滚动条的尺寸*/
  width: 5px;
  height: 1px;
}

/*滚动条里面小方块*/
.friend-lanmu::-webkit-scrollbar-thumb {
  border-radius: 5px;
  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
  background: #ffe9bb;
}

/*滚动条里面轨道*/
.friend-lanmu::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 5px rgba(14, 0, 0, 0.2);
  border-radius: 10px;
  background: #ffffff;
}

.friend-info {
  display: flex;
  flex-direction: row;
  margin-left: 12px;
}

.friend-name {
  white-space:nowrap;/*强制单行显示*/
  text-overflow:ellipsis;/*超出部分省略号表示*/
  overflow:hidden;/*超出部分隐藏*/
  width: 55px;
  font-size: 14px;
  color: #fff;
}

.last-message {
  width: 120px;
  white-space:nowrap;/*强制单行显示*/
  text-overflow:ellipsis;/*超出部分省略号表示*/
  overflow:hidden;/*超出部分隐藏*/
  font-size: 12px;
  color: #989898;
}

.chat-header {
  background: #f0f2f5;
  padding: 0 20px;
  height: 60px;
  line-height: 60px;
  border-bottom: 1px solid #d6d6d6;
}

.chat-content {
  background: #f5f5f5;
  padding: 20px;
  overflow-y: auto;
}

.message-list {
  padding-right: 10px;
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

/*滚动条样式*/
/*滚动条整体样式*/
.message-list::-webkit-scrollbar {
  /*高宽分别对应横竖滚动条的尺寸*/
  width: 5px;
  height: 1px;
}

/*滚动条里面小方块*/
.message-list::-webkit-scrollbar-thumb {
  border-radius: 5px;
  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
  background: #d0d0d0;
}

/*滚动条里面轨道*/
.message-list::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 5px rgba(0,0,0,0.2);
  border-radius: 10px;
  background: #ffffff;
}

.message {
  display: flex;
  margin-bottom: 20px;
  align-items: flex-start;
}

.message-self {
  flex-direction: row-reverse;
}

.message-bubble {
  max-width: 60%;
  margin: 0 12px;
  background: #fff;
}

.message-self .message-bubble {
  background: #95ec69;
}

.chat-footer {
  background: #fff;
  padding: 10px 20px;
  border-top: 1px solid #d6d6d6;
}

:deep(.ant-menu-inline) {
  border-right: none;
}

:deep(.ant-menu-item-selected) {
  background-color: #575252 !important;
}

:deep(.ant-menu-item) {
  margin: 0 !important;
  width: 100% !important;
}

:deep(.ant-menu-item:hover) {
  background-color: #3c4141 !important;
}

:deep(.ant-menu-item-icon) {
  margin-right: 0 !important;
}

:deep(.ant-layout-sider-children) {
  display: flex;
  flex-direction: column;
}

:deep(.ant-menu) {
  flex: 1;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .wechat-layout {
    height: 100vh;
    border-radius: 0;
  }
}
</style>