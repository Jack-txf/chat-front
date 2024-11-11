<template>
  <div class="add-box">
    <a-segmented v-model:value="nowOpt" block :options="data" style="margin-top: 40px"/>

    <br />
    <a-input-search style="width: 300px;"
        v-model:value="chatNo"
        :placeholder="msgs[nowOpt]" :allow-clear="true"
        enter-button="搜搜"
        size="large">
      <template #prefix>
        <user-outlined v-if="nowOpt==0"/>
        <team-outlined v-if="nowOpt==1"/>
      </template>
    </a-input-search>

  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import { UserOutlined,TeamOutlined } from '@ant-design/icons-vue';
const data = reactive([{label:'寻找好友', value:0}, {label:'寻找群聊', value: 1}]);
const nowOpt = ref(data[0].value);
const msgs = reactive(['请输入对方chat号','请输入群聊号'])

const chatNo = ref<string>(''); // chat号

</script>

<style scoped>
.add-box{
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
}
</style>