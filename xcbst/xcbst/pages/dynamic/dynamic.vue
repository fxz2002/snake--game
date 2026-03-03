<template>
  <view class="container">
    <view class="header">
      <text class="title">乡村动态墙</text>
      <text class="subtitle">信息聚合平台，连接乡村生活</text>
    </view>
    
    <view class="module-list">
      <view class="module-card" @click="goToPolicy" hover-class="module-card-hover">
        <view class="module-icon module-icon-blue">
          <image src="/static/icons/notice_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">村务公开</text>
          <text class="module-desc">发布通知、政策解读</text>
        </view>
        <view class="module-arrow">
          <uni-icons type="arrowright" color="#999"></uni-icons>
        </view>
      </view>
      
      <view class="module-card" @click="goToActivity" hover-class="module-card-hover">
        <view class="module-icon module-icon-red">
          <image src="/static/icons/activity_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">活动召集</text>
          <text class="module-desc">发布乡村文化活动、志愿劳动等信息</text>
        </view>
        <view class="module-arrow">
          <uni-icons type="arrowright" color="#999"></uni-icons>
        </view>
      </view>
      
      <view class="module-card" @click="goToShow" hover-class="module-card-hover">
        <view class="module-icon module-icon-orange">
          <image src="/static/icons/show_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">风采展示</text>
          <text class="module-desc">村民分享乡村美景、美食、民俗的短视频或图文</text>
        </view>
        <view class="module-arrow">
          <uni-icons type="arrowright" color="#999"></uni-icons>
        </view>
      </view>
    </view>
    
    <view class="latest-section">
      <view class="section-header">
        <text class="section-title">最新动态</text>
      </view>
      <view class="dynamic-list">
        <view class="dynamic-item" v-for="(item, index) in dynamics" :key="index" hover-class="dynamic-item-hover">
          <view class="dynamic-image-container">
            <image class="dynamic-image" :src="item.image" mode="aspectFill"></image>
          </view>
          <view class="dynamic-info">
            <text class="dynamic-title">{{ item.title }}</text>
            <text class="dynamic-content">{{ item.content }}</text>
            <view class="dynamic-footer">
              <text class="dynamic-time">{{ item.time }}</text>
              <text class="dynamic-type" :class="getTypeClass(item.type)">{{ item.type }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const dynamics = ref([
  {
    id: 1,
    title: '村两委召开2026年工作计划会议',
    content: '2月5日，村两委召开2026年工作计划会议，讨论了今年的重点工作...',
    time: '2026-02-05',
    type: '村务公开',
    image: '/static/content/dynamic_content_image.png'
  },
  {
    id: 2,
    title: '春节文化活动召集',
    content: '为丰富村民春节文化生活，村委会计划组织春节文化活动，欢迎大家积极参与...',
    time: '2026-02-04',
    type: '活动召集',
    image: '/static/content/dynamic_content_image.png'
  },
  {
    id: 3,
    title: '乡村美景分享',
    content: '春天来了，村里的桃花开了，美不胜收，大家快来欣赏...',
    time: '2026-02-03',
    type: '风采展示',
    image: '/static/content/dynamic_content_image.png'
  }
])

const goToPolicy = () => {
  uni.navigateTo({
    url: '/pages/dynamic/policy/policy'
  })
}

const goToActivity = () => {
  uni.navigateTo({
    url: '/pages/dynamic/activity/activity'
  })
}

const goToShow = () => {
  uni.navigateTo({
    url: '/pages/dynamic/show/show'
  })
}

// 根据动态类型返回不同的样式类
const getTypeClass = (type) => {
  switch (type) {
    case '村务公开':
      return 'type-policy'
    case '活动召集':
      return 'type-activity'
    case '风采展示':
      return 'type-show'
    default:
      return ''
  }
}
</script>

<style scoped>
/* 全局样式 */
.container {
  padding: 20rpx;
  background-color: #f8f9fa;
  min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 头部 */
.header {
  text-align: center;
  margin-bottom: 48rpx;
  padding-top: 32rpx;
  position: relative;
}

.title {
  font-size: 36rpx;
  font-weight: 700;
  color: #1a1a1a;
  display: block;
  margin-bottom: 16rpx;
  background: linear-gradient(135deg, #4CAF50, #81C784);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 22rpx;
  color: #666;
  display: block;
  opacity: 0.9;
}

/* 模块列表 */
.module-list {
  margin-bottom: 48rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.module-card {
  display: flex;
  align-items: center;
  background-color: #fff;
  padding: 32rpx 24rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.module-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4rpx;
  background: linear-gradient(135deg, #4CAF50, #81C784);
  border-radius: 2rpx 0 0 2rpx;
}

.module-card-hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.module-icon {
  width: 120rpx;
  height: 120rpx;
  border-radius: 16rpx;
  overflow: hidden;
  margin-right: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
}

.module-icon-blue {
  background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
}

.module-icon-red {
  background: linear-gradient(135deg, #FFEBEE, #FFCDD2);
}

.module-icon-orange {
  background: linear-gradient(135deg, #FFF3E0, #FFE0B2);
}

.module-icon image {
  width: 70%;
  height: 70%;
  border-radius: 8rpx;
}

.module-info {
  flex: 1;
}

.module-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1a1a1a;
  display: block;
  margin-bottom: 10rpx;
}

.module-desc {
  font-size: 20rpx;
  color: #666;
  display: block;
  line-height: 1.4;
}

.module-arrow {
  margin-left: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48rpx;
  height: 48rpx;
  border-radius: 50%;
  background-color: #f5f5f5;
  transition: all 0.3s ease;
}

.module-card:hover .module-arrow {
  background-color: #e0f2f1;
  transform: translateX(4rpx);
}

/* 最新动态 */
.latest-section {
  background-color: #fff;
  padding: 32rpx 24rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  margin-bottom: 40rpx;
}

.section-header {
  margin-bottom: 28rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1a1a1a;
  display: block;
  position: relative;
  padding-left: 16rpx;
}

.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4rpx;
  height: 24rpx;
  background: linear-gradient(135deg, #4CAF50, #81C784);
  border-radius: 2rpx;
}

.dynamic-list {
  display: flex;
  flex-direction: column;
  gap: 28rpx;
}

.dynamic-item {
  display: flex;
  padding: 24rpx;
  border-radius: 12rpx;
  background-color: #f9f9f9;
  transition: all 0.3s ease;
  border: 1rpx solid #f0f0f0;
}

.dynamic-item-hover {
  background-color: #f0f9ff;
  transform: translateX(8rpx);
  border-color: #e0f2f1;
}

.dynamic-image-container {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  overflow: hidden;
  margin-right: 24rpx;
  flex-shrink: 0;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.dynamic-item:hover .dynamic-image-container {
  transform: scale(1.05);
}

.dynamic-image {
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease;
}

.dynamic-item:hover .dynamic-image {
  transform: scale(1.1);
}

.dynamic-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.dynamic-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #1a1a1a;
  display: block;
  margin-bottom: 12rpx;
  line-height: 1.4;
}

.dynamic-content {
  font-size: 20rpx;
  color: #666;
  display: block;
  margin-bottom: 16rpx;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.dynamic-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dynamic-time {
  font-size: 18rpx;
  color: #999;
  display: flex;
  align-items: center;
}

.dynamic-type {
  font-size: 16rpx;
  font-weight: 500;
  padding: 6rpx 16rpx;
  border-radius: 16rpx;
  transition: all 0.3s ease;
}

.type-policy {
  color: #2196F3;
  background-color: #E3F2FD;
}

.type-activity {
  color: #F44336;
  background-color: #FFEBEE;
}

.type-show {
  color: #FF9800;
  background-color: #FFF3E0;
}

/* 动画效果 */
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(40rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.module-card,
.dynamic-item {
  animation: slideInUp 0.6s ease forwards;
}

.module-card:nth-child(1) { animation-delay: 0.1s; }
.module-card:nth-child(2) { animation-delay: 0.2s; }
.module-card:nth-child(3) { animation-delay: 0.3s; }

.dynamic-item:nth-child(1) { animation-delay: 0.1s; }
.dynamic-item:nth-child(2) { animation-delay: 0.2s; }
.dynamic-item:nth-child(3) { animation-delay: 0.3s; }
</style>