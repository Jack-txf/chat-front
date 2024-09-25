<template>
  <div class="wechat-container">
    <a-layout class="wechat-layout">
      <a-layout-sider width="280" class="friend-list">
        <div class="user-info">
          <a-avatar :size="40" src="/placeholder-avatar.jpg" />
          <span class="username">我的昵称</span>
        </div>
        <a-input-search placeholder="搜索" style="margin-bottom: 16px;" />
        <a-menu
            v-model:selectedKeys="selectedFriend"
            mode="inline"
            @select="selectFriend"
        >
          <a-menu-item v-for="friend in friends" :key="friend.id">
            <template #icon>
              <a-avatar :size="32" :src="friend.avatar">{{ friend.name.charAt(0) }}</a-avatar>
            </template>
            <span class="friend-info">
              <span class="friend-name">{{ friend.name }}</span>
              <span class="last-message">{{ friend.lastMessage }}</span>
            </span>
          </a-menu-item>
        </a-menu>
      </a-layout-sider>
      <a-layout>
        <a-layout-header class="chat-header">
          <span v-if="currentFriend">{{ currentFriend.name }}</span>
        </a-layout-header>
        <a-layout-content class="chat-content">
          <div class="message-list" ref="messageList">
            <div
                v-for="message in messages"
                :key="message.id"
                :class="['message', message.isSelf ? 'message-self' : 'message-friend']"
            >
              <a-avatar :size="32" :src="message.isSelf ? '/placeholder-avatar.jpg' : currentFriend?.avatar">
                {{ message.isSelf ? '我' : currentFriend?.name.charAt(0) }}
              </a-avatar>
              <a-card class="message-bubble">
                {{ message.content }}
              </a-card>
            </div>
          </div>
        </a-layout-content>
        <a-layout-footer class="chat-footer">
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

<script setup>
import { ref, computed, watch, nextTick } from 'vue';
import { SendOutlined } from '@ant-design/icons-vue';

const friends = ref([
  { id: 1, name: '张三', avatar: '/friend-avatar-1.jpg', lastMessage: '今天天气真好' },
  { id: 2, name: '李四', avatar: '/friend-avatar-2.jpg', lastMessage: '周末有空吗？' },
  { id: 3, name: '王五', avatar: '/friend-avatar-3.jpg', lastMessage: '记得带伞哦' },
]);

const selectedFriend = ref(['1']);
const currentFriend = computed(() => friends.value.find(f => f.id.toString() === selectedFriend.value[0]));

const messages = ref([
  { id: 1, content: '你好啊!', isSelf: false },
  { id: 2, content: '最近怎么样?', isSelf: true },
]);

const inputMessage = ref('');
const messageList = ref(null);

const selectFriend = (item) => {
  // 在实际应用中，这里应该加载选中好友的聊天记录
  messages.value = [
    { id: 1, content: `你好，我是${currentFriend.value.name}`, isSelf: false },
    { id: 2, content: '很高兴认识你!', isSelf: true },
  ];
};

const sendMessage = () => {
  if (inputMessage.value.trim() !== '') {
    messages.value.push({
      id: messages.value.length + 1,
      content: inputMessage.value,
      isSelf: true,
    });
    inputMessage.value = '';

    // 模拟好友回复
    setTimeout(() => {
      messages.value.push({
        id: messages.value.length + 1,
        content: '好的，我知道了',
        isSelf: false,
      });
    }, 1000);
  }
};

watch(messages, () => {
  nextTick(() => {
    if (messageList.value) {
      messageList.value.scrollTop = messageList.value.scrollHeight;
    }
  });
}, { deep: true });

</script>

<style scoped>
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
  padding: 18px;
  display: flex;
  align-items: center;
  color: #fff;
}

.username {
  margin-left: 12px;
  font-size: 16px;
}

.friend-info {
  display: flex;
  flex-direction: column;
  margin-left: 12px;
}

.friend-name {
  font-size: 14px;
  color: #fff;
}

.last-message {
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
  display: flex;
  flex-direction: column;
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
  background-color: #3a3f45 !important;
}

:deep(.ant-menu-item) {
  margin: 0 !important;
  width: 100% !important;
}

:deep(.ant-menu-item:hover) {
  background-color: #3a3f45 !important;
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