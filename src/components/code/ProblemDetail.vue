<template>
  <div class="question-detail-box">
    测试代码编辑
    <div class="item">
      题目标题 <strong>两数之和</strong>
    </div>
    <div class="item">
      题目描述: <br/>
      输入两个整数a和b，-10^20 <= a, b <= 10^20
    </div>
    <div class="item">
      输入: 两个整数
    </div>
    <div class="item">
      输出: 输出他们的和
    </div>
    <div class="item">
      样例1<br/>
      输入：10 20<br/>
      输出：30
    </div>
    <div class="item">
      样例2<br/>
      输入：100000000000000000000000000000000000000000000000 -100000000000000000000000000000000000000000000000 <br/>
      输出：0
    </div>

    <div>
      <span style="color: red">编写您的代码</span>
    </div>

    <div ref="divRef" style="height: 600px; width: 100%">
      <!--<div class="aie-container">-->
      <!--  <div class="aie-container-header"></div>-->
      <!--  <div class="aie-container-main"></div>-->
      <!--</div>-->
    </div>
  </div>
</template>

<script setup lang='ts'>
import {AiEditor} from "aieditor";
import "aieditor/dist/style.css"
import {onMounted, onUnmounted, ref} from "vue";

const divRef = ref();
let aiEditor: AiEditor | null = null;

onMounted(() => {
  aiEditor = new AiEditor({
    element: divRef.value as Element,
    placeholder: "点击输入内容...",
    content: '',
    toolbarKeys: ["code-block"],
    codeBlock: {
      languages: [
        {name: 'Java8', value: 'Java8'},
        {name: 'C', value: 'C'},
        {name: 'C++11', value: 'C++11'},
        {name: 'python3', value: 'python3'},
        {name: 'javaScript', value: 'javaScript'}
      ]
    },
  })

  console.log(aiEditor
  )
})

onUnmounted(() => {
  aiEditor && aiEditor.destroy();
})
</script>

<style scoped>
.question-detail-box{
  width: 70%;
  background-color: white;
  margin: 0 auto;
  padding: 20px;

  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
}
.item {
  margin-top: 20px;
}
</style>
