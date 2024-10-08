<template>
  <div class="opt-all">
    <a-layout>
      <a-layout-sider theme="light">
          <ul>
            <li>
              <span><FlagTwoTone style="font-size: 20px" /></span>
              <span>登录/注册</span>
            </li>
            <li>
              <span><ScheduleOutlined style="font-size: 20px" /></span>
              <span>个人信息</span>
            </li>
            <li>
              <span><UsergroupAddOutlined style="font-size: 20px" /></span>
              <span>添加好友/群聊</span>
            </li>
            <li>
              <span><WhatsAppOutlined style="font-size: 20px" /></span>
              <span>创建群聊</span>
            </li>
            <li>
              <a-badge count="123" :overflow-count="99" size="small">
                <span><CommentOutlined style="font-size: 20px" /></span>
                <span>消息处理</span>
              </a-badge>
            </li>
          </ul>
      </a-layout-sider>

      <a-layout-content>
          <div>
            <SignRegister />
          </div>
      </a-layout-content>
    </a-layout>
  </div>
</template>

<script setup lang="ts">
import {
  FlagTwoTone,
  UsergroupAddOutlined,
  ScheduleOutlined,
  WhatsAppOutlined,
  CommentOutlined
} from '@ant-design/icons-vue';
import {reactive, watch, h} from "vue";
import SignRegister from "./SignRegister.vue";

interface DataItem {
  id: number,
  title: string;
}
const state = reactive({
  collapsed: false,
  selectedKeys: ['1'],
  openKeys: ['sub1'],
  preOpenKeys: ['sub1'],
});

watch(
    () => state.openKeys,
    (_val, oldVal) => {
      state.preOpenKeys = oldVal;
    },
);

const data: DataItem[] = [
  {
    id: 1,
    title: '登录/注册',
  },
  {
    id: 2,
    title: '个人信息',
  },
  {
    id: 3,
    title: '添加好友',
  },
  {
    id: 4,
    title: '创建群聊',
  },
  {
    id: 5,
    title: '消息处理',
  }
];
</script>

<style scoped>
.opt-all{
  margin-top: 20px;
}
ul{
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 40vh;
}
ul>li{
  height: 30px;
  margin-top: 20px;
  list-style: none;
  transition: 0.3s;
  cursor: pointer;
  line-height: 30px;
  text-align: center;
}
ul>li:hover{
  background-color: navajowhite;
}
</style>