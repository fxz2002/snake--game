<template>
  <view class="container">
    <view class="header">
      <text class="title">智慧农情站</text>
      <text class="subtitle">助力农业生产，守护农田安全</text>
    </view>
    
    <view class="module-list">
      <view class="module-card" @click="goToQA" hover-class="module-card-hover">
        <view class="module-icon module-icon-qa">
          <image src="/static/icons/agriculture_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">农技问答</text>
          <text class="module-desc">拍照上传作物问题，专家在线解答</text>
        </view>
        <view class="module-arrow">
          <uni-icon type="arrowright" color="#999"></uni-icon>
        </view>
      </view>
      
      <view class="module-card" @click="goToAlert" hover-class="module-card-hover">
        <view class="module-icon module-icon-alert">
          <image src="/static/icons/camera_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">灾害预警</text>
          <text class="module-desc">整合天气预警信息，及时推送警报</text>
        </view>
        <view class="module-arrow">
          <uni-icon type="arrowright" color="#999"></uni-icon>
        </view>
      </view>
    </view>
    
    <view class="info-section">
      <text class="section-title">农业资讯</text>
      <view class="info-list">
        <view class="info-item" v-for="(item, index) in infoList" :key="index" hover-class="info-item-hover">
          <text class="info-title">{{ item.title }}</text>
          <text class="info-time">{{ item.time }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import uniIcon from '@/uni_modules/uni-icon/components/uni-icon/uni-icon.vue'

const infoList = ref([
  { title: '春季小麦病虫害防治技术', time: '2026-02-05' },
  { title: '如何提高大棚蔬菜产量', time: '2026-02-04' },
  { title: '果树修剪技术要点', time: '2026-02-03' }
])

const goToQA = () => {
  uni.navigateTo({
    url: '/pages/agriculture/qa/qa'
  })
}

const goToAlert = () => {
  uni.navigateTo({
    url: '/pages/agriculture/alert/alert'
  })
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
  padding-top: 40rpx;
  animation: fadeInDown 0.6s ease-out;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
  color: #4CAF50;
  display: block;
  margin-bottom: 15rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2rpx 8rpx rgba(76, 175, 80, 0.3);
}

.subtitle {
  font-size: 22rpx;
  color: #666;
  display: block;
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.module-list {
  margin-bottom: 40rpx;
}

.module-card {
  display: flex;
  align-items: center;
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

.module-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  transform: scaleY(0);
  transition: transform 0.3s ease;
}

.module-card:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.12);
}

.module-card:hover::before {
  transform: scaleY(1);
}

.module-card-hover {
  background-color: #f8f9fa;
}

.module-icon {
  width: 120rpx;
  height: 120rpx;
  border-radius: 12rpx;
  overflow: hidden;
  margin-right: 25rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.module-card:hover .module-icon {
  transform: scale(1.05);
}

.module-icon-qa {
  background: linear-gradient(135deg, #E8F5E8, #C8E6C9);
}

.module-icon-alert {
  background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
}

.module-icon image {
  width: 100%;
  height: 100%;
}

.module-info {
  flex: 1;
}

.module-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #333;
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
  margin-left: 10rpx;
  transition: transform 0.3s ease;
}

.module-card:hover .module-arrow {
  transform: translateX(5rpx);
}

.info-section {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

.section-title {
  font-size: 26rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 25rpx;
  position: relative;
  padding-left: 12rpx;
}

.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4rpx;
  height: 24rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  border-radius: 2rpx;
}

.info-list {
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  transition: all 0.3s ease;
  position: relative;
}

.info-item::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 2rpx;
  background: linear-gradient(90deg, #4CAF50, transparent);
  transition: width 0.3s ease;
}

.info-item:hover {
  padding-left: 10rpx;
}

.info-item:hover::after {
  width: 100%;
}

.info-item:last-child {
  border-bottom: none;
}

.info-title {
  font-size: 22rpx;
  color: #333;
  flex: 1;
  margin-right: 20rpx;
  line-height: 1.4;
  font-weight: 500;
}

.info-time {
  font-size: 18rpx;
  color: #999;
  background: #f8f9fa;
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
}

.info-item-hover {
  background-color: #f8f9fa;
}

/* 动画效果 */
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-30rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 响应式设计 */
@media (max-width: 375px) {
  .module-card {
    padding: 25rpx;
  }
  
  .module-icon {
    width: 100rpx;
    height: 100rpx;
  }
  
  .title {
    font-size: 32rpx;
  }
}
</style>