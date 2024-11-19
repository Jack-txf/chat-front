<template>
  <div>
    <a-segmented v-model:value="nowTackle" block :options="segData" @change="changeTackle"/>
    <div class="scrollable-list-container">
      <a-list
          class="demo-loadmore-list"
          item-layout="horizontal"
          :locale="{emptyText: '暂无该类型的消息'	}"
          :loading="listLoadSign"
          :data-source="msgList">
        <template #loadMore>
          <div v-if="hasMore" :style="{ textAlign: 'center', marginTop: '12px', height: '32px', lineHeight: '32px' }">
            <a-button :loading="loadBtn" :disabled="loadBtn" @click="onLoadMore">查看更多</a-button>
          </div>
        </template>
        <template #renderItem="{ item }">
          <a-list-item style="cursor: pointer">
            <template #actions>
              <span v-if="item.isAccept == 0" class="list-loadmore-edit" @click="tackleMsg(item, 1)">同意</span>
              <span v-if="item.isAccept == 0" class="list-loadmore-reject" @click="tackleMsg(item, 0)">拒绝</span>
              <span v-if="item.isAccept == 1" class="list-loadmore-reject">已接受</span>
              <span v-if="item.isAccept == 2" class="list-loadmore-reject">已拒绝</span>
            </template>
            <a-list-item-meta :description="item.msgContent">
              <template #title>
                <span>{{item.nick}}&nbsp; <span style="font-size: 12px;color: orange">{{item.username}}</span></span>
              </template>
              <template #avatar>
                <a-avatar>{{item.nick.charAt(0)}}</a-avatar>
              </template>
            </a-list-item-meta>
            <span style="font-size: 10px">{{item.createTime}}</span>
          </a-list-item>
        </template>
      </a-list>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {onMounted, reactive, ref} from "vue";
import {getUnReadSysMsgsApi, agreeOrRejectApi} from "../../api/sysMsg.ts";
import {SysMsgType} from "../../type/SysMsgType.ts";
import { message } from 'ant-design-vue';
const page = ref(1);
const size = ref(4);
const segData = reactive([{label:'未处理消息', value:0}, {label:'已处理消息', value: 1}, {label:'好友申请', value: 2}, {label:'群聊申请', value: 3}])
const nowTackle = ref(segData[0].value)
const listLoadSign = ref(false); // 列表加载状态
const loadBtn = ref(false); //加载更多按钮
const hasMore = ref(true);
// 消息处理
const tackleMsg = (msg:any, type:number) => {
  listLoadSign.value = true;
  let isAccept;
  if ( type == 0 ) {
    isAccept = 2
  } else {
    isAccept = 1
  }
  agreeOrRejectApi(msg.sysmsgId, isAccept)
    .then((res:any)=>{
      if ( res.code == 200 ) {
        if ( nowTackle.value == 0 ) {
          // 如果当前正在未处理消息选项中，从数组中移除这个元素
          msgList.value = msgList.value.filter( (item:SysMsgType) => item.sysmsgId != msg.sysmsgId)
        } else { // 如果在其他选项中，把其isAccept变一下
          msgList.value.forEach( (item:SysMsgType) => {
            if ( item.sysmsgId == msg.sysmsgId ) {
              item.isAccept = isAccept;
            }
          })
        }

        listLoadSign.value = false
        message.success(res.data.msg)
      } else {
        listLoadSign.value = false
      }
    }).catch((err:any)=>{
      message.error('服务器开了点儿小差！' + err)
      listLoadSign.value = false
    })
}
// 改变选项的时候发生的事件
const changeTackle = () => {
  getUnreadMsgs(false); // 获取信息
}
// 当前的消息列表
const msgList = ref<SysMsgType[]>([]);
// 加载更多
const onLoadMore = ()=>{
  getUnreadMsgs(true);
}

// addOrChange true:表示在后面添加  false:表示切换
const getUnreadMsgs = ( addOrChange:boolean )=>{
  listLoadSign.value = true;
  if ( !addOrChange ) { // 表示切换
    page.value = 1;
    msgList.value = []; // 数组清空先
    hasMore.value = true;
  } else { // 加载更多
    page.value = page.value + 1
  }
  getUnReadSysMsgsApi(page.value, size.value, nowTackle.value)
    .then((res:any)=>{
      if ( res.code == 200 ) {
        if ( !addOrChange ) { // 切换
          msgList.value = res.data.sysMsgs
          if ( msgList.value == null ) msgList.value = []
        } else { // 加载更多
          if ( res.data.sysMsgs == null || res.data.sysMsgs.length < 4) {
            message.warn('没有更多了')
            hasMore.value = false
          }
          if ( res.data.sysMsgs != null){
            res.data.sysMsgs.forEach( (item:any) => {
              msgList.value.push(item)
            })
          }
        }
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
  getUnreadMsgs(false);
})
</script>

<style scoped>
.list-loadmore-edit, .list-loadmore-reject{
  transition: 0.2s;
}
.list-loadmore-edit:hover{
  color: green;
}
.list-loadmore-reject:hover{
  color: red;
}
.scrollable-list-container {
  max-height: 320px; /* 设置容器的高度 */
  overflow-y: auto; /* 允许垂直方向滚动 */
  border: 0px solid #d9d9d9; /* 可选：添加边框 */
  padding: 0px; /* 可选：添加内边距 */
}
</style>