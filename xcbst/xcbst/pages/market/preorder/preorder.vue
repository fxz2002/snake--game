<template>
  <view class="container">
    <view class="header">
      <text class="title">预售团购</text>
      <text class="subtitle">针对季节性特产，发起预售，降低销售风险</text>
    </view>
    
    <view class="create-section">
      <button class="create-btn" @click="createPreorder">
        <uni-icon type="plus" color="#fff"></uni-icon>
        <text class="create-text">发起预售</text>
      </button>
    </view>
    
    <view class="preorder-list">
      <view class="preorder-card" v-for="(item, index) in preorders" :key="index">
        <image class="preorder-image" :src="item.image" mode="aspectFill"></image>
        <view class="preorder-info">
          <text class="preorder-title">{{ item.title }}</text>
          <text class="preorder-desc">{{ item.description }}</text>
          <view class="preorder-price">
            <text class="price-current">¥{{ item.currentPrice }}</text>
            <text class="price-original">¥{{ item.originalPrice }}</text>
          </view>
          <view class="preorder-progress">
            <view class="progress-bar">
              <view class="progress-fill" :style="{ width: item.progress + '%' }"></view>
            </view>
            <text class="progress-text">{{ item.progress }}% 已完成</text>
          </view>
          <view class="preorder-stats">
            <text class="stats-text">已预订: {{ item.orders }} 份</text>
            <text class="stats-text">剩余: {{ item.stock - item.orders }} 份</text>
            <text class="stats-text">截止: {{ item.deadline }}</text>
          </view>
          <button class="order-btn" @click="joinPreorder(item)">立即预订</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import uniIcon from '@/uni_modules/uni-icon/components/uni-icon/uni-icon.vue'

const preorders = ref([
  {
    id: 1,
    title: '2026年新茶预售',
    description: '明前龙井，新鲜采摘，限量预售',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fresh%20tea%20leaves%20spring%20harvest&image_size=square',
    currentPrice: 199,
    originalPrice: 299,
    progress: 75,
    orders: 150,
    stock: 200,
    deadline: '2026-03-31'
  },
  {
    id: 2,
    title: '草莓预售',
    description: '新鲜草莓，现摘现发，5斤装',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fresh%20strawberries%20in%20box%20premium&image_size=square',
    currentPrice: 99,
    originalPrice: 129,
    progress: 45,
    orders: 90,
    stock: 200,
    deadline: '2026-02-28'
  },
  {
    id: 3,
    title: '农家腊肉团购',
    description: '传统工艺制作，风味独特',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20cured%20meat%20rural%20style&image_size=square',
    currentPrice: 159,
    originalPrice: 199,
    progress: 60,
    orders: 120,
    stock: 200,
    deadline: '2026-02-20'
  }
])

const createPreorder = () => {
  uni.showToast({
    title: '发起预售功能开发中',
    icon: 'none'
  })
}

const joinPreorder = (preorder) => {
  uni.showToast({
    title: `预订: ${preorder.title}`,
    icon: 'success'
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
  padding-top: 20rpx;
}

.title {
  font-size: 32rpx;
  font-weight: bold;
  color: #2196F3;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 20rpx;
  color: #666;
  display: block;
}

.create-section {
  display: flex;
  justify-content: center;
  margin-bottom: 30rpx;
}

.create-btn {
  display: flex;
  align-items: center;
  padding: 15rpx 30rpx;
  background-color: #2196F3;
  color: #fff;
  border-radius: 25rpx;
  font-size: 22rpx;
  font-weight: 600;
}

.create-btn uni-icon {
  margin-right: 10rpx;
  font-size: 24rpx;
}

.preorder-list {
}

.preorder-card {
  background-color: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.preorder-image {
  width: 100%;
  height: 250rpx;
}

.preorder-info {
  padding: 20rpx;
}

.preorder-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.preorder-desc {
  font-size: 20rpx;
  color: #666;
  display: block;
  margin-bottom: 15rpx;
  line-height: 1.4;
}

.preorder-price {
  display: flex;
  align-items: baseline;
  margin-bottom: 15rpx;
}

.price-current {
  font-size: 28rpx;
  font-weight: bold;
  color: #FF5722;
  margin-right: 15rpx;
}

.price-original {
  font-size: 20rpx;
  color: #999;
  text-decoration: line-through;
}

.preorder-progress {
  margin-bottom: 15rpx;
}

.progress-bar {
  width: 100%;
  height: 10rpx;
  background-color: #f0f0f0;
  border-radius: 5rpx;
  overflow: hidden;
  margin-bottom: 8rpx;
}

.progress-fill {
  height: 100%;
  background-color: #4CAF50;
  border-radius: 5rpx;
}

.progress-text {
  font-size: 18rpx;
  color: #666;
  display: block;
  text-align: right;
}

.preorder-stats {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.stats-text {
  font-size: 16rpx;
  color: #999;
}

.order-btn {
  width: 100%;
  padding: 15rpx;
  background-color: #2196F3;
  color: #fff;
  border-radius: 8rpx;
  font-size: 22rpx;
  font-weight: 600;
}
</style>