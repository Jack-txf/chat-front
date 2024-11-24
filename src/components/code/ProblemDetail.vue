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
      <button @click="submitCode">提交代码</button>
    </div>

    <div ref="monacoContainer" style="width: 100%; height: 500px;"></div>
  </div>
</template>

<script setup lang='ts'>
import { onMounted, ref } from 'vue';
import * as monaco from 'monaco-editor';


const monacoContainer = ref<HTMLDivElement | null>(null);
let editor:any = null;
onMounted(() => {
  if (monacoContainer.value) {
    editor = monaco.editor.create(monacoContainer.value, {
      value:
`/*
  请在下面编写您的程序代码
*/
function helloWorld() {
  console.log('Hello, world!');
}`,
      language: 'javascript',
      theme: 'vs-dark', // 可选择其他主题
    });
  }
});

const submitCode = () => {
  if ( monacoContainer.value ) {
    console.log(editor.getValue())
  }
}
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
