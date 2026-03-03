<template>
  <view class="container">
    <view class="header">
      <text class="title">便民服务台</text>
      <text class="subtitle">实用工具，便捷生活</text>
    </view>
    
    <view class="module-list">
      <view class="module-card" @click="goToJob" hover-class="module-card-hover">
        <view class="module-icon module-icon-job">
          <image src="/static/icons/service_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">就业信息</text>
          <text class="module-desc">返乡就业/招聘信息</text>
        </view>
        <view class="module-arrow">
          <uni-icon type="arrowright" color="#999"></uni-icon>
        </view>
      </view>
      
      <view class="module-card" @click="goToGuide" hover-class="module-card-hover">
        <view class="module-icon module-icon-guide">
          <image src="/static/icons/guide_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">办事指南</text>
          <text class="module-desc">乡村办事指南（如社保、证件办理流程）</text>
        </view>
        <view class="module-arrow">
          <uni-icon type="arrowright" color="#999"></uni-icon>
        </view>
      </view>
      
      <view class="module-card" @click="goToHelp" hover-class="module-card-hover">
        <view class="module-icon module-icon-help">
          <image src="/static/icons/help_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">邻里互助</text>
          <text class="module-desc">发布简单的求助或技能交换</text>
        </view>
        <view class="module-arrow">
          <uni-icon type="arrowright" color="#999"></uni-icon>
        </view>
      </view>
    </view>
    
    <view class="quick-section">
      <text class="section-title">快捷服务</text>
      <view class="quick-list">
        <view class="quick-item" v-for="(item, index) in quickServices" :key="index" hover-class="quick-item-hover">
          <image class="quick-icon" :src="item.icon" mode="aspectFill"></image>
          <text class="quick-text">{{ item.title }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import uniIcon from '@/uni_modules/uni-icon/components/uni-icon/uni-icon.vue'

const quickServices = ref([
  {
    id: 1,
    title: '社保查询',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=social%20security%20icon%20blue%20color%20modern%20style&image_size=square'
  },
  {
    id: 2,
    title: '医保查询',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=medical%20insurance%20icon%20green%20color%20modern%20style&image_size=square'
  },
  {
    id: 3,
    title: '电费查询',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electricity%20bill%20icon%20yellow%20color%20modern%20style&image_size=square'
  },
  {
    id: 4,
    title: '水费查询',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=water%20bill%20icon%20blue%20color%20modern%20style&image_size=square'
  },
  {
    id: 5,
    title: '快递查询',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=express%20delivery%20icon%20orange%20color%20modern%20style&image_size=square'
  },
  {
    id: 6,
    title: '天气预报',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=weather%20forecast%20icon%20blue%20color%20modern%20style&image_size=square'
  }
])

const goToJob = () => {
  uni.navigateTo({
    url: '/pages/service/job/job'
  })
}

const goToGuide = () => {
  uni.navigateTo({
    url: '/pages/service/guide/guide'
  })
}

const goToHelp = () => {
  uni.navigateTo({
    url: '/pages/service/help/help'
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
  color: #673AB7;
  display: block;
  margin-bottom: 15rpx;
  background: linear-gradient(135deg, #673AB7, #512DA8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2rpx 8rpx rgba(103, 58, 183, 0.3);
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
  background: linear-gradient(135deg, #673AB7, #512DA8);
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

.module-icon-job {
  background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
}

.module-icon-guide {
  background: linear-gradient(135deg, #E8F5E8, #C8E6C9);
}

.module-icon-help {
  background: linear-gradient(135deg, #FFEBEE, #FFCDD2);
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
  background: linear-gradient(135deg, #673AB7, #512DA8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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

.quick-section {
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
  background: linear-gradient(135deg, #673AB7, #512DA8);
  border-radius: 2rpx;
}

.quick-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20rpx;
}

.quick-item {
  width: 30%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 20rpx;
  margin-bottom: 10rpx;
  background-color: #f9f9f9;
  border-radius: 12rpx;
  transition: all 0.3s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.quick-item:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 6rpx 16rpx rgba(103, 58, 183, 0.15);
  background-color: #f0f0f0;
}

.quick-item-hover {
  background-color: #f8f9fa;
}

.quick-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  margin-bottom: 15rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.quick-item:hover .quick-icon {
  transform: scale(1.1);
}

.quick-text {
  font-size: 18rpx;
  color: #333;
  text-align: center;
  font-weight: 500;
  background: linear-gradient(135deg, #673AB7, #512DA8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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
  
  .quick-item {
    width: 31%;
    padding: 25rpx 15rpx;
  }
  
  .quick-icon {
    width: 60rpx;
    height: 60rpx;
  }
}
</style>