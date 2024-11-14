<template>
  <div>
    <a-segmented v-model:value="nowTackle" block :options="segData"/>
    <div class="scrollable-list-container">
      <a-list
          class="demo-loadmore-list"
          item-layout="horizontal"
          :locale="{emptyText: '暂无该类型的消息'	}"
          :loading="listLoadSign"
          :data-source="msgList">
        <template #loadMore>
          <div :style="{ textAlign: 'center', marginTop: '12px', height: '32px', lineHeight: '32px' }">
            <a-button :loading="loadBtn" :disabled="loadBtn" @click="onLoadMore">查看更多</a-button>
          </div>
        </template>
        <template #renderItem="{ item }">
          <a-list-item>
            <template #actions>
              <span key="list-loadmore-edit">同意</span>
              <span key="list-loadmore-more">拒绝</span>
            </template>
            <a-list-item-meta :description="item.msgContent">
              <template #title>
                <span>{{item.nick}}&nbsp; <span style="font-size: 12px;color: orange">{{item.username}}</span></span>
              </template>
              <template #avatar>
                <a-avatar>{{item.nick.charAt(0)}}</a-avatar>
              </template>
            </a-list-item-meta>
            <span>{{item.createTime}}</span>
          </a-list-item>
        </template>
      </a-list>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {onMounted, reactive, ref} from "vue";
import {getUnReadSysMsgsApi} from "../../api/sysMsg.ts";
import {SysMsgType} from "../../type/SysMsgType.ts";
import { message } from 'ant-design-vue';
const page = ref(1);
const size = ref(4);
const segData = reactive([{label:'未读消息', value:0}, {label:'已读消息', value: 1}, {label:'好友申请', value: 2}, {label:'群聊申请', value: 3}])
const nowTackle = ref(segData[0].value)
const listLoadSign = ref(false); // 列表加载状态
const loadBtn = ref(false); //加载更多按钮

// 当前的消息列表
const msgList = ref<SysMsgType[]>([]);
// 加载更多
const onLoadMore = ()=>{
  loadBtn.value = true;
  let msgs:SysMsgType[] = [
    {
      sysmsgId: 1,
      nick: '尼个',
      username: '12345678910',
      phone: '15972677462',
      sendUser: 1,
      msgType: 0,
      msgContent: '尼个发来好友申请',
      isAccept: 0,
      createTime: new Date()
    },
    {
      sysmsgId: 2,
      nick: '哈哈',
      username: '12345678910',
      phone: '15972677462',
      sendUser: 1,
      msgType: 0,
      msgContent: '哈哈发来好友申请',
      isAccept: 0,
      createTime: new Date()
    },
    {
      sysmsgId: 3,
      nick: '萨达撒',
      username: '12345678910',
      phone: '15972677462',
      sendUser: 1,
      msgType: 0,
      msgContent: '萨达撒发来好友申请',
      isAccept: 0,
      createTime: new Date()
    },
  ];

  setTimeout(()=>{
    msgs.forEach(item=>msgList.value.push(item))
    loadBtn.value = false;
  }, 2000)
}

const getUnreadMsgs = ()=>{
  listLoadSign.value = true;
  getUnReadSysMsgsApi(page.value, size.value)
    .then((res:any)=>{
      if ( res.code == 200 ) {
        msgList.value = res.data.sysMsgs
        // msgs.forEach( item => {
        //   msgList.value.push(item)
        // })

        listLoadSign.value = false
      } else {
        listLoadSign.value = false
        message.error('有点儿问题。。')
      }
    }).catch((err:any)=>{
      listLoadSign.value = false
      message.error('有点儿问题,'+err)
    })
}
onMounted(()=>{
  getUnreadMsgs();
})
</script>

<style scoped>
.scrollable-list-container {
  max-height: 320px; /* 设置容器的高度 */
  overflow-y: auto; /* 允许垂直方向滚动 */
  border: 0px solid #d9d9d9; /* 可选：添加边框 */
  padding: 0px; /* 可选：添加内边距 */
}
</style>