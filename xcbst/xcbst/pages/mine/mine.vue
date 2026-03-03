<template>
  <view class="container">
    <!-- 重定向到my/my页面 -->
  </view>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  uni.redirectTo({
    url: '/pages/my/my'
  })
})
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}
</style>