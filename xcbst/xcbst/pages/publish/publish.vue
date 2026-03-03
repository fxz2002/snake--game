<template>
  <view class="container">
    <view class="header">
      <text class="title">发布内容</text>
      <text class="subtitle">分享您的乡村故事和好物</text>
    </view>
    
    <view class="publish-types">
      <view class="type-item" @click="selectType('product')">
        <image class="type-icon" src="/static/icons/products_icon.png" mode="aspectFill"></image>
        <text class="type-name">发布商品</text>
      </view>
      
      <view class="type-item" @click="selectType('dynamic')">
        <image class="type-icon" src="/static/icons/dynamic_icon.png" mode="aspectFill"></image>
        <text class="type-name">发布动态</text>
      </view>
      
      <view class="type-item" @click="selectType('help')">
        <image class="type-icon" src="/static/icons/help_icon.png" mode="aspectFill"></image>
        <text class="type-name">发布求助</text>
      </view>
      
      <view class="type-item" @click="selectType('job')">
        <image class="type-icon" src="/static/icons/service_icon.png" mode="aspectFill"></image>
        <text class="type-name">发布招聘</text>
      </view>
    </view>
    
    <view class="publish-guide">
      <text class="guide-title">发布指南</text>
      <view class="guide-item">
        <text class="guide-number">1</text>
        <text class="guide-text">选择发布类型</text>
      </view>
      <view class="guide-item">
        <text class="guide-number">2</text>
        <text class="guide-text">填写详细信息</text>
      </view>
      <view class="guide-item">
        <text class="guide-number">3</text>
        <text class="guide-text">上传相关图片</text>
      </view>
      <view class="guide-item">
        <text class="guide-number">4</text>
        <text class="guide-text">提交审核发布</text>
      </view>
    </view>
  </view>
</template>

<script setup>
// 选择发布类型
const selectType = (type) => {
  switch (type) {
    case 'product':
      uni.showToast({
        title: '发布商品功能开发中',
        icon: 'none'
      })
      break
    case 'dynamic':
      uni.showToast({
        title: '发布动态功能开发中',
        icon: 'none'
      })
      break
    case 'help':
      uni.showToast({
        title: '发布求助功能开发中',
        icon: 'none'
      })
      break
    case 'job':
      uni.showToast({
        title: '发布招聘功能开发中',
        icon: 'none'
      })
      break
  }
}
</script>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.header {
  text-align: center;
  margin-bottom: 40rpx;
  padding-top: 20rpx;
}

.title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 20rpx;
  color: #666;
  display: block;
}

.publish-types {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
  margin-bottom: 40rpx;
}

.type-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 20rpx;
  background-color: #fff;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.type-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  margin-bottom: 15rpx;
}

.type-name {
  font-size: 20rpx;
  color: #333;
  text-align: center;
}

.publish-guide {
  background-color: #fff;
  border-radius: 12rpx;
  padding: 30rpx 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.guide-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 30rpx;
}

.guide-item {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.guide-number {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  background-color: #4CAF50;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20rpx;
  font-weight: bold;
  margin-right: 20rpx;
}

.guide-text {
  font-size: 22rpx;
  color: #333;
}
</style>