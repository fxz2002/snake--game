<template>
  <view class="container">
    <view class="header">
      <text class="title">家乡好物馆</text>
      <text class="subtitle">发现乡村特色，助力乡村振兴</text>
    </view>
    
    <view class="module-list">
      <view class="module-card" @click="goToProducts" hover-class="module-card-hover">
        <view class="module-icon module-icon-yellow">
          <image src="/static/icons/products_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">农产品展示</text>
          <text class="module-desc">村民可自行上传商品图片、视频和故事</text>
        </view>
        <view class="module-arrow">
          <uni-icons type="arrowright" color="#999"></uni-icons>
        </view>
      </view>
      
      <view class="module-card" @click="goToVillage" hover-class="module-card-hover">
        <view class="module-icon module-icon-green">
          <image src="/static/icons/village_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">一村一品</text>
          <text class="module-desc">为每个村子打造特色产品专栏，适合文化展示</text>
        </view>
        <view class="module-arrow">
          <uni-icons type="arrowright" color="#999"></uni-icons>
        </view>
      </view>
      
      <view class="module-card" @click="goToPreorder" hover-class="module-card-hover">
        <view class="module-icon module-icon-blue">
          <image src="/static/icons/preorder_icon.png" mode="aspectFill"></image>
        </view>
        <view class="module-info">
          <text class="module-title">预售团购</text>
          <text class="module-desc">针对季节性特产，发起预售，降低销售风险</text>
        </view>
        <view class="module-arrow">
          <uni-icons type="arrowright" color="#999"></uni-icons>
        </view>
      </view>
    </view>
    
    <view class="recommend-section">
      <view class="section-header">
        <text class="section-title">推荐商品</text>
      </view>
      <view class="product-list">
        <view class="product-card" v-for="(item, index) in products" :key="index" hover-class="product-card-hover">
          <view class="product-image-container">
            <image class="product-image" :src="item.image" mode="aspectFill"></image>
          </view>
          <text class="product-title">{{ item.title }}</text>
          <text class="product-price">¥{{ item.price }}</text>
          <view class="product-village">
            <uni-icons type="location" color="#999" size="16"></uni-icons>
            <text class="village-text">{{ item.village }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import uniIcon from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'

const products = ref([
  {
    image: '/static/content/product_list_image.png',
    title: '新鲜草莓',
    price: 29.9,
    village: '草莓村'
  },
  {
    image: '/static/content/product_list_image.png',
    title: '手工编织品',
    price: 49.9,
    village: '编织村'
  },
  {
    image: '/static/content/product_list_image.png',
    title: '有机蔬菜',
    price: 19.9,
    village: '蔬菜村'
  },
  {
    image: '/static/content/product_list_image.png',
    title: '传统腊肉',
    price: 89.9,
    village: '腊肉村'
  }
])

const goToProducts = () => {
  uni.navigateTo({
    url: '/pages/market/products/products'
  })
}

const goToVillage = () => {
  uni.navigateTo({
    url: '/pages/market/village/village'
  })
}

const goToPreorder = () => {
  uni.navigateTo({
    url: '/pages/market/preorder/preorder'
  })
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
}

.title {
  font-size: 36rpx;
  font-weight: 700;
  color: #1a1a1a;
  display: block;
  margin-bottom: 16rpx;
  background: linear-gradient(135deg, #FFC107, #FFD54F);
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
  background: linear-gradient(135deg, #FFC107, #FFD54F);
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

.module-icon-yellow {
  background: linear-gradient(135deg, #FFF8E1, #FFECB3);
}

.module-icon-green {
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
}

.module-icon-blue {
  background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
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
  background-color: #fff3e0;
  transform: translateX(4rpx);
}

/* 推荐商品 */
.recommend-section {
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
  background: linear-gradient(135deg, #FFC107, #FFD54F);
  border-radius: 2rpx;
}

.product-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20rpx;
}

.product-card {
  width: calc(50% - 10rpx);
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.product-card-hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.product-image-container {
  width: 100%;
  height: 280rpx;
  overflow: hidden;
  position: relative;
  background: linear-gradient(135deg, #f5f5f5, #e0e0e0);
}

.product-image {
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.product-card-content {
  padding: 20rpx;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-title {
  font-size: 22rpx;
  font-weight: 600;
  color: #1a1a1a;
  display: block;
  margin-bottom: 12rpx;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-price {
  font-size: 24rpx;
  font-weight: 700;
  color: #FF5722;
  display: block;
  margin-bottom: 12rpx;
  background: linear-gradient(135deg, #FF5722, #FF8A65);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.product-village {
  display: flex;
  align-items: center;
  font-size: 18rpx;
  color: #999;
  margin-top: auto;
}

.village-text {
  margin-left: 6rpx;
}

/* 动画效果 */
@keyframes fadeInUp {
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
.product-card {
  animation: fadeInUp 0.6s ease forwards;
}

.module-card:nth-child(1) { animation-delay: 0.1s; }
.module-card:nth-child(2) { animation-delay: 0.2s; }
.module-card:nth-child(3) { animation-delay: 0.3s; }

.product-card:nth-child(1) { animation-delay: 0.1s; }
.product-card:nth-child(2) { animation-delay: 0.2s; }
.product-card:nth-child(3) { animation-delay: 0.3s; }
.product-card:nth-child(4) { animation-delay: 0.4s; }

/* 响应式设计 */
@media (max-width: 375px) {
  .product-image-container {
    height: 240rpx;
  }
  
  .module-card {
    padding: 24rpx 20rpx;
  }
  
  .recommend-section {
    padding: 24rpx 20rpx;
  }
}
</style>