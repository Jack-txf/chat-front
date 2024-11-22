<template>
  <div class="wechat-container">
    <a-modal v-model:open="showMenuSign" width="1000px" title="操作栏" @ok="showMenu">
      <template #footer>
        <a-button danger key="back" @click="logout()" :loading="btnLogoutLoading">登出</a-button>
        <a-button key="submit" type="primary"  @click="showMenu">关闭窗口</a-button>
      </template>
      <OperationAll @connectWebsocket="connect" :badges="unReads"/>
    </a-modal>

    <a-modal v-model:open="showCurrentAllHistory" width="800px" title="历史记录" @ok="showCurrentAllHistory = !showCurrentAllHistory">
      <template #footer>
        <a-button key="submit" danger @click="showCurrentAllHistory = !showCurrentAllHistory">关闭窗口</a-button>
      </template>
      <HistoryList v-if="showCurrentAllHistory === true" :currentFriend="currentFriend"/>
    </a-modal>

    <a-layout class="wechat-layout">
      <!-- 侧边！ -->
      <a-layout-sider width="280" class="friend-list">
        <!--个人信息及搜索框-->
        <div class="user-info">
          <a-badge :count="unReads" :overflow-count="20">
            <a-avatar class="rotate-on-hover" style="background-color: #87d068" @click="showMenu">
              <template #icon>
                <SettingTwoTone />
              </template>
            </a-avatar>
          </a-badge>
          <span class="username">{{hasLogin ? nick : '未登录'}}</span>
        </div>
        <a-input-search placeholder="去刷题" style="margin-bottom: 16px;" @search="toCode"/>

        <!--好友栏位-->
        <div class="friend-lanmu">
          <div v-if="friends.length <= 0">
            <a-empty style="margin-top: 20px">
              <template #description>
                <span style="color: darkgray">
                  您还没有朋友
                </span>
              </template>
            </a-empty>
          </div>
          <div v-else v-for="(item, index) in friends" :key="index">
            <FriendItem :class="activeOrNot(item) ? 'active-item' : null" :friend="item" @click="selectFriend(item)"/>
          </div>
        </div>
      </a-layout-sider>

    <!--右边主体、-->
      <a-layout>
        <!--当前聊天框的 名称-->
        <a-layout-header class="chat-header">
          <span v-if="currentFriend">{{ currentFriend.nick }}</span>
          <span v-if="currentFriend" class="history-msg" @click="showCurrentAllHistory = true">查看历史消息</span>
        </a-layout-header>

        <!--聊天主体------------------- -->
        <a-layout-content class="chat-content">
          <div class="message-list" ref="messageList">
            <div
                v-for="(message,index) in messages"
                :key="index"
                :class="['message', message.isSelf ? 'message-self' : 'message-friend']"
            >
              <a-avatar :size="32">
                {{ message.isSelf ? '我' : currentFriend?.nick.charAt(0) }}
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
              :allow-clear="true"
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
import {ref, h, onMounted, nextTick, toRefs, onBeforeUnmount} from 'vue';
import { SendOutlined,SmileOutlined,SettingTwoTone } from '@ant-design/icons-vue';
import { notification } from 'ant-design-vue';
import FriendItem from "../components/friend/FriendItem.vue";
import OperationAll from "../components/operation/OperationAll.vue";
import {FriendPreview} from "../type/FriendLanMu.ts";
// 引入pinia
import {allChatStore} from "../store";
import {allChatStorage} from "../rquest/storage.ts"
// 引入websocket服务
import {WebSocketService} from '../websocket/websocket.ts';
// 引入api
import {userLogoutApi} from "../api/userApi.ts";
import {loadChatSegmentApi} from "../api/chatMsgApi.ts";
import { message } from 'ant-design-vue';
import {ChatMsgType} from "../type/ChatMsgType.ts";
import HistoryList from "../components/friend/HistoryList.vue";
const state = allChatStore();
const {hasLogin, nick, username} = toRefs(state)

const btnLogoutLoading = ref<boolean>(false);
const friends = ref<FriendPreview[]>([]);
const currentFriend = ref<FriendPreview | null>(); // 当前选中的哪个
const messages = ref<ChatMsgType[]>([]); // 消息列表
const inputMessage = ref('');
const messageList = ref<HTMLDivElement | null>(null); // 控制滚动的窗口
const showMenuSign = ref<boolean>(false);
const showCurrentAllHistory = ref<boolean>(false);

// 跳转去刷题
import { useRouter } from 'vue-router'
const router = useRouter()
const toCode = () => {
  router.push({
    name:"code"
  })
}

// 未读消息徽章数
const unReads = ref(0);
// 页面状态初始化
const initPage = () => {
  allChatStorage.clear()
  username.value = ''
  hasLogin.value = false
  nick.value = ''
  friends.value = []
  currentFriend.value = friends.value[0]
  messages.value = []
}
// 登出
const logout = () => {
  btnLogoutLoading.value = true;
  userLogoutApi()
    .then( (res:any)=>{
      btnLogoutLoading.value = false;
      if ( res.code == 200 ) { // 登出
        initPage();
        unReads.value = 0; // 未读消息的徽章数设置为0
      } else {
        notification['error']({
          message: `出错了！`,
          description: res.data.msg,
          placement: "top",
          duration: 2.0
        });
      }
    }).catch((err:any)=>{ // 出错了
      btnLogoutLoading.value = false;
      notification.open({
        message: `出错了`,
        description: '服务器可能出现异常了！' + err,
        placement: "top",
        duration: 1.5
      });
    })
}

onMounted(()=>{
  scrollToBottom();
  webSocketFuncation(); // 开启websocket服务
});
onBeforeUnmount(() => {
  // 清理操作，如果需要的话
  if ( webSocketService != null ) {
    webSocketService.close();
  }
});
// websocket服务对象
let webSocketService:WebSocketService|null = null;
const connect = () => { // 登录成功之后连接websocket---只有在登陆界面点击登录，成功之后才会走这个
  webSocketFuncation();
}
const webSocketFuncation = () => {
  if ( hasLogin.value ) { // 如果已经登录过了，才会建立websocket连接
    webSocketService = new WebSocketService();
    webSocketService.on('flushFriend', (content:any)=>{ // 消息类型为flushFriend时，对应的处理操作
      friends.value = content;
      if ( !currentFriend.value ) { // 如果有好友的话！就默认选中第一个好友。
        currentFriend.value = friends.value[0];
        loadCurrentFriendChatMsg(); // 加载与currentFriend的部分历史聊天消息
      }
    })
    webSocketService.on('system_badge', (content:any)=>{ // 消息类型为system_badge时，对应的处理操作
      unReads.value = content
    })
    webSocketService.on('fail', (content:any)=>{ // 消息类型为fail时，对应的处理操作
      // 出现错误
      console.log(content)
    })
    webSocketService.on('chatMsg', (content:any)=>{ // 消息类型为chatMsg时，对应的处理操作
      /* content的结构是
      {
        uid: XXX,
        lastMessage: 'abcdefg'
      }
       */
      if ( currentFriend.value!.uid == content.uid ) {
        messages.value.push({
          content: content.lastMessage,
          isSelf: false
        })
        nextTick(()=>{
          scrollToBottom();
        })
      } else {
        for ( let i = 0; i < friends.value.length; ++i ) {
          let item = friends.value[i];
          if ( item.uid == content.uid ) {
            item.lastMessage = content.lastMessage;
            break;
          }
        }
      }
    })
  }
};
// 加载currentFriend的部分聊天消息
const loadCurrentFriendChatMsg = () => {
  if ( currentFriend.value ) {
    loadChatSegmentApi(currentFriend.value!)
      .then((res:any)=>{
        if ( res.code == 200 ) {
          if ( res.data.messages.length ) { // 如果有消息
            // 消息进行一下处理
            res.data.messages.forEach((item:any)=>{
              let tmpMsg = {
                content: item.msgDesc,
                isSelf: true
              }
              if ( item.fromUser == currentFriend.value!.uid) {
                tmpMsg.isSelf = false
              }
              messages.value.push(tmpMsg)
            })
            nextTick(()=>{
              scrollToBottom();
            })
          }
        } else {

        }
      }).catch((err:any)=>{
        console.log(err)
      })
  }
}

// 点击齿轮弹出操作========
const showMenu = () =>{
  showMenuSign.value = !showMenuSign.value;
};
//==================
const activeOrNot = ( item:FriendPreview ) => {
  return item.uid == currentFriend.value?.uid;
};

const selectFriend = (item:any) => {
  if ( item.uid != currentFriend.value?.uid ) {
    messages.value = []; // 清空当前的
    for ( let i = 0; i < friends.value.length; ++i ) { // 清空lastMessage
      if ( friends.value[i].uid == item.uid ) {
        friends.value[i].lastMessage = ''
        break;
      }
    }

    currentFriend.value = item; // 修改当前选中的
    // 输入框清除
    inputMessage.value = '';
    // 在实际应用中，这里应该加载选中好友的聊天记录
    loadCurrentFriendChatMsg();
  }
};
// 选择表情
function onSelectEmoji(emoji:any) {
  inputMessage.value += emoji.i;
}

const sendMessage = () => {
  if ( inputMessage.value.length == 0  ) {
    message.warning('发送内容不能为空')
    return ;
  }
  if ( inputMessage.value.length >= 200 ) {
    message.warning('发送内容太长，最多200个字')
    return ;
  }
  // 点击按钮发送消息
  if ( hasLogin.value && webSocketService?.isOpen()) {
    let msg = {
      type: 'chatMsg',
      content: inputMessage.value,
      toUser: currentFriend.value!.uid,
      username: username.value
    }
    // 发送消息
    if (webSocketService instanceof WebSocketService) {
      webSocketService.send(msg);
      messages.value.push({
        content: inputMessage.value,
        isSelf: true
      });
      nextTick(()=>{
          scrollToBottom();
      })
    }
    inputMessage.value = ''
  } else {
    message.warning('您还未登录呢，您登录试试看？')
  }
};
const scrollToBottom = () => {
  if (messageList.value) {
    messageList.value.scrollTop = messageList.value.scrollHeight;
  }
};

</script>

<style scoped>
.history-msg {
  margin-left: 20px;
  color: #3c4141;
  font-size: 10px;
  cursor: pointer
}
.history-msg:hover {
  color: orange;
}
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