<template>
  <view class="container">
    <!-- 顶部轮播图 -->
    <view class="banner-section">
      <swiper class="banner-swiper" indicator-dots circular autoplay interval="5000" duration="1000">
        <swiper-item v-for="(item, index) in banners" :key="index">
          <image :src="'/static/content/banner_images.png'" mode="aspectFill" class="banner-image"></image>
          <view class="banner-content">
            <text class="banner-title">{{ item.title }}</text>
            <text class="banner-desc">{{ item.description }}</text>
          </view>
        </swiper-item>
      </swiper>
    </view>
    
    <!-- 核心模块导航 -->
    <view class="module-section">
      <view class="section-header">
        <text class="section-title">核心模块</text>
      </view>
      <view class="module-grid">
        <view class="module-item" @click="goToAgriculture" hover-class="module-item-hover">
          <view class="module-icon-container">
            <image class="module-icon" src="/static/icons/agriculture_icon.png" mode="aspectFill"></image>
          </view>
          <text class="module-name">智慧农情站</text>
        </view>
        
        <view class="module-item" @click="goToMarket" hover-class="module-item-hover">
          <view class="module-icon-container">
            <image class="module-icon" src="/static/icons/market_icon.png" mode="aspectFill"></image>
          </view>
          <text class="module-name">家乡好物馆</text>
        </view>
        
        <view class="module-item" @click="goToDynamic" hover-class="module-item-hover">
          <view class="module-icon-container">
            <image class="module-icon" src="/static/icons/dynamic_icon.png" mode="aspectFill"></image>
          </view>
          <text class="module-name">乡村动态墙</text>
        </view>
        
        <view class="module-item" @click="goToService" hover-class="module-item-hover">
          <view class="module-icon-container">
            <image class="module-icon" src="/static/icons/service_icon.png" mode="aspectFill"></image>
          </view>
          <text class="module-name">便民服务台</text>
        </view>
      </view>
    </view>
    
    <!-- 最新动态 -->
    <view class="news-section">
      <view class="section-header">
        <text class="section-title">最新动态</text>
        <text class="section-more" @click="goToDynamic">查看更多</text>
      </view>
      <view class="news-list">
        <view class="news-item" v-for="(item, index) in news" :key="index" hover-class="news-item-hover">
          <image class="news-image" src="/static/content/news_images.png" mode="aspectFill"></image>
          <view class="news-info">
            <text class="news-title">{{ item.title }}</text>
            <text class="news-time">{{ item.time }}</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 推荐商品 -->
    <view class="product-section">
      <view class="section-header">
        <text class="section-title">推荐商品</text>
        <text class="section-more" @click="goToMarket">查看更多</text>
      </view>
      <view class="product-list">
        <view class="product-item" v-for="(item, index) in products" :key="index" hover-class="product-item-hover">
          <view class="product-image-container">
            <image class="product-image" src="/static/content/product_list_image.png" mode="aspectFill"></image>
          </view>
          <text class="product-title">{{ item.title }}</text>
          <text class="product-price">{{ item.price }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 轮播图数据
const banners = ref([
  {
    id: 1,
    title: '智慧农业',
    description: '科技助力农业发展',
    image: '/static/content/banner_images.png'
  },
  {
    id: 2,
    title: '家乡好物',
    description: '优质农产品直达您家',
    image: '/static/content/banner_images.png'
  },
  {
    id: 3,
    title: '乡村动态',
    description: '了解家乡最新资讯',
    image: '/static/content/banner_images.png'
  }
])

// 最新动态数据
const news = ref([
  {
    id: 1,
    title: '村两委召开2026年工作计划会议',
    time: '2026-02-05',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=village%20meeting%20government%20officials&image_size=square'
  },
  {
    id: 2,
    title: '春节文化活动召集',
    time: '2026-02-04',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20new%20year%20activity&image_size=square'
  },
  {
    id: 3,
    title: '乡村美景分享',
    time: '2026-02-03',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20rural%20scenery%20spring&image_size=square'
  }
])

// 推荐商品数据
const products = ref([
  {
    id: 1,
    title: '有机蔬菜',
    price: '¥19.9/斤',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fresh%20organic%20vegetables&image_size=square'
  },
  {
    id: 2,
    title: '土鸡蛋',
    price: '¥29.9/盒',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fresh%20farm%20eggs&image_size=square'
  },
  {
    id: 3,
    title: '农家蜂蜜',
    price: '¥59.9/瓶',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=natural%20honey%20jar&image_size=square'
  },
  {
    id: 4,
    title: '手工面条',
    price: '¥15.9/斤',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=handmade%20noodles&image_size=square'
  }
])

// 跳转到智慧农情站
const goToAgriculture = () => {
  uni.navigateTo({
    url: '/pages/agriculture/agriculture'
  })
}

// 跳转到家乡好物馆
const goToMarket = () => {
  uni.navigateTo({
    url: '/pages/market/market'
  })
}

// 跳转到乡村动态墙
const goToDynamic = () => {
  uni.navigateTo({
    url: '/pages/dynamic/dynamic'
  })
}

// 跳转到便民服务台
const goToService = () => {
  uni.navigateTo({
    url: '/pages/service/service'
  })
}
</script>

<style scoped>
/* 全局样式 */
.container {
  min-height: 100vh;
  background-color: #f8f9fa;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 轮播图 */
.banner-section {
  position: relative;
  height: 450rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
  border-radius: 0 0 24rpx 24rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.banner-swiper {
  width: 100%;
  height: 100%;
}

.banner-swiper .uni-swiper-dots {
  bottom: 30rpx;
}

.banner-swiper .uni-swiper-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 6rpx;
  margin: 0 8rpx;
  background-color: rgba(255, 255, 255, 0.6);
  transition: all 0.3s ease;
}

.banner-swiper .uni-swiper-dot-active {
  width: 32rpx;
  background-color: #fff;
}

.banner-image {
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease;
}

.banner-swiper swiper-item:active .banner-image {
  transform: scale(1.05);
}

.banner-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 40rpx;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: #fff;
}

.banner-title {
  font-size: 32rpx;
  font-weight: 700;
  display: block;
  margin-bottom: 12rpx;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
}

.banner-desc {
  font-size: 22rpx;
  display: block;
  opacity: 0.9;
  text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.3);
}

/* 通用区块样式 */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1a1a1a;
  display: block;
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
  background: linear-gradient(135deg, #4CAF50, #81C784);
  border-radius: 2rpx;
}

.section-more {
  font-size: 20rpx;
  color: #666;
  display: flex;
  align-items: center;
  transition: color 0.3s ease;
}

.section-more:hover {
  color: #4CAF50;
}

/* 核心模块导航 */
.module-section {
  background-color: #fff;
  padding: 32rpx 24rpx;
  margin: 0 20rpx 30rpx;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.06);
}

.module-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
}

.module-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx 0;
  border-radius: 16rpx;
  transition: all 0.3s ease;
}

.module-item-hover {
  transform: translateY(-4rpx);
}

.module-icon-container {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  background-color: #f0f9ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.module-item:nth-child(1) .module-icon-container {
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
}

.module-item:nth-child(2) .module-icon-container {
  background: linear-gradient(135deg, #FFF3E0, #FFE0B2);
}

.module-item:nth-child(3) .module-icon-container {
  background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
}

.module-item:nth-child(4) .module-icon-container {
  background: linear-gradient(135deg, #F3E5F5, #E1BEE7);
}

.module-item:hover .module-icon-container {
  transform: scale(1.08);
  box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.12);
}

.module-icon {
  width: 60rpx;
  height: 60rpx;
  border-radius: 12rpx;
}

.module-name {
  font-size: 20rpx;
  color: #333;
  text-align: center;
  font-weight: 500;
  margin-top: 8rpx;
}

/* 最新动态 */
.news-section {
  background-color: #fff;
  padding: 32rpx 24rpx;
  margin: 0 20rpx 30rpx;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.06);
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.news-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border-radius: 12rpx;
  background-color: #f9f9f9;
  transition: all 0.3s ease;
}

.news-item-hover {
  background-color: #f0f9ff;
  transform: translateX(8rpx);
}

.news-image {
  width: 140rpx;
  height: 140rpx;
  border-radius: 12rpx;
  margin-right: 24rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.news-item:hover .news-image {
  transform: scale(1.05);
}

.news-info {
  flex: 1;
}

.news-title {
  font-size: 24rpx;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-weight: 500;
}

.news-time {
  font-size: 18rpx;
  color: #999;
  display: block;
}

/* 推荐商品 */
.product-section {
  background-color: #fff;
  padding: 32rpx 24rpx;
  margin: 0 20rpx 40rpx;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 16rpx rgba(0, 0, 0, 0.06);
}

.product-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24rpx;
}

.product-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx;
  border-radius: 12rpx;
  transition: all 0.3s ease;
}

.product-item-hover {
  transform: translateY(-4rpx);
  box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.08);
}

.product-image-container {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 16rpx;
  background-color: #f9f9f9;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.product-item:hover .product-image-container {
  transform: scale(1.05);
}

.product-image {
  width: 90%;
  height: 90%;
  border-radius: 8rpx;
  transition: transform 0.3s ease;
}

.product-title {
  font-size: 20rpx;
  color: #333;
  text-align: center;
  margin-bottom: 12rpx;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-weight: 500;
  height: 64rpx;
}

.product-price {
  font-size: 22rpx;
  font-weight: 700;
  color: #FF6B6B;
  background: linear-gradient(135deg, #FF6B6B, #FF8E8E);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 动画效果 */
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

.module-item,
.news-item,
.product-item {
  animation: fadeInUp 0.6s ease forwards;
}

.module-item:nth-child(1) { animation-delay: 0.1s; }
.module-item:nth-child(2) { animation-delay: 0.2s; }
.module-item:nth-child(3) { animation-delay: 0.3s; }
.module-item:nth-child(4) { animation-delay: 0.4s; }

.news-item:nth-child(1) { animation-delay: 0.1s; }
.news-item:nth-child(2) { animation-delay: 0.2s; }
.news-item:nth-child(3) { animation-delay: 0.3s; }

.product-item:nth-child(1) { animation-delay: 0.1s; }
.product-item:nth-child(2) { animation-delay: 0.2s; }
.product-item:nth-child(3) { animation-delay: 0.3s; }
.product-item:nth-child(4) { animation-delay: 0.4s; }
</style>