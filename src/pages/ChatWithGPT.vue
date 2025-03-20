<template>
  <div class="chat-container">
    <!-- 左侧侧边栏 -->
    <aside class="sidebar">
      <button class="new-chat">+ New Chat</button>
      <ul class="chat-list">
        <li v-for="chat in chats" :key="chat.id" class="chat-item">
          {{ chat.title }}
        </li>
      </ul>
    </aside>

    <!-- 右侧聊天区域 -->
    <div class="chat-main">
      <header class="chat-header">
        <h2>{{ currentChat.title }}</h2>
      </header>
      <main class="chat-messages">
        <div
            v-for="(msg, index) in messages"
            :key="index"
            :class="['chat-message', msg.sender]"
        >
          <div class="message-content">
            {{ msg.content }}
          </div>
        </div>
      </main>
      <footer class="chat-input">
        <input
            type="text"
            v-model="inputMessage"
            placeholder="Send a message..."
            @keyup.enter="sendMessage"
        />
        <button @click="sendMessage">Send</button>
      </footer>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { defineComponent, ref } from 'vue';

interface Chat {
  id: number;
  title: string;
}

interface Message {
  sender: 'user' | 'bot';
  content: string;
}

// 模拟会话列表
const chats = ref<Chat[]>([
  { id: 1, title: 'Chat 1' },
  { id: 2, title: 'Chat 2' },
  { id: 3, title: 'Chat 3' },
]);
// 当前选中会话
const currentChat = ref<Chat>({ id: 1, title: 'Chat 1' });
// 聊天记录
const messages = ref<Message[]>([
  { sender: 'bot', content: 'Hello! How can I help you today?' },
]);
// 消息输入内容
const inputMessage = ref<string>('');

// 发送消息，模拟用户发送及机器回复
const sendMessage = () => {
  if (inputMessage.value.trim() !== '') {
    messages.value.push({ sender: 'user', content: inputMessage.value });
    // 模拟1秒后机器回复
    setTimeout(() => {
      messages.value.push({ sender: 'bot', content: 'This is a simulated response.' });
    }, 1000);
    inputMessage.value = '';
  }
};

</script>

<style scoped>
.chat-container {
  display: flex;
  height: 100vh;
  font-family: Arial, sans-serif;
}

/* 侧边栏样式 */
.sidebar {
  width: 260px;
  background-color: #202123;
  color: #fff;
  padding: 1rem;
  display: flex;
  flex-direction: column;
}

.new-chat {
  background-color: #10a37f;
  color: #fff;
  border: none;
  padding: 0.8rem;
  margin-bottom: 1rem;
  cursor: pointer;
}

.chat-list {
  list-style: none;
  padding: 0;
  margin: 0;
  overflow-y: auto;
  flex-grow: 1;
}

.chat-item {
  padding: 0.5rem;
  border-bottom: 1px solid #333;
  cursor: pointer;
}

.chat-item:hover {
  background-color: #343541;
}

/* 主聊天区域样式 */
.chat-main {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  background-color: #343541;
  color: #d1d5da;
}

.chat-header {
  padding: 1rem;
  background-color: #444654;
  border-bottom: 1px solid #555;
}

.chat-messages {
  flex-grow: 1;
  padding: 1rem;
  overflow-y: auto;
}

.chat-message {
  margin-bottom: 1rem;
  display: flex;
}

.chat-message.user {
  justify-content: flex-end;
}

.chat-message.bot {
  justify-content: flex-start;
}

.message-content {
  max-width: 60%;
  padding: 0.8rem;
  border-radius: 8px;
  background-color: #444654;
}

.chat-message.user .message-content {
  background-color: #10a37f;
  color: #fff;
}

.chat-input {
  display: flex;
  padding: 1rem;
  border-top: 1px solid #555;
  background-color: #444654;
}

.chat-input input {
  flex-grow: 1;
  padding: 0.8rem;
  border: none;
  border-radius: 4px;
  margin-right: 1rem;
}

.chat-input button {
  padding: 0.8rem 1.2rem;
  border: none;
  background-color: #10a37f;
  color: #fff;
  border-radius: 4px;
  cursor: pointer;
}
</style>
