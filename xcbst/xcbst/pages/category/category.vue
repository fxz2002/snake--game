<template>
  <view class="container">
    <view class="header">
      <text class="title">分类</text>
    </view>
    
    <view class="category-list">
      <view class="category-section">
        <text class="section-title">核心服务</text>
        <view class="category-grid">
          <view class="category-item" @click="goToAgriculture" hover-class="category-item-hover">
            <image class="category-icon category-icon-agriculture" src="/static/icons/agriculture_icon.png" mode="aspectFill"></image>
            <text class="category-name">智慧农情站</text>
          </view>
          
          <view class="category-item" @click="goToMarket" hover-class="category-item-hover">
            <image class="category-icon category-icon-market" src="/static/icons/market_icon.png" mode="aspectFill"></image>
            <text class="category-name">家乡好物馆</text>
          </view>
          
          <view class="category-item" @click="goToDynamic" hover-class="category-item-hover">
            <image class="category-icon category-icon-dynamic" src="/static/icons/dynamic_icon.png" mode="aspectFill"></image>
            <text class="category-name">乡村动态墙</text>
          </view>
          
          <view class="category-item" @click="goToService" hover-class="category-item-hover">
            <image class="category-icon category-icon-service" src="/static/icons/service_icon.png" mode="aspectFill"></image>
            <text class="category-name">便民服务台</text>
          </view>
        </view>
      </view>
      
      <view class="category-section">
        <text class="section-title">农产品分类</text>
        <view class="category-grid">
          <view class="category-item" hover-class="category-item-hover">
            <image class="category-icon category-icon-vegetable" src="/static/icons/vegetable_icon.png" mode="aspectFill"></image>
            <text class="category-name">蔬菜</text>
          </view>
          
          <view class="category-item" hover-class="category-item-hover">
            <image class="category-icon category-icon-fruit" src="/static/icons/fruit_icon.png" mode="aspectFill"></image>
            <text class="category-name">水果</text>
          </view>
          
          <view class="category-item" hover-class="category-item-hover">
            <image class="category-icon category-icon-livestock" src="/static/icons/livestock_icon.png" mode="aspectFill"></image>
            <text class="category-name">畜禽</text>
          </view>
          
          <view class="category-item" hover-class="category-item-hover">
            <image class="category-icon category-icon-seafood" src="/static/icons/seafood_icon.png" mode="aspectFill"></image>
            <text class="category-name">水产</text>
          </view>
          
          <view class="category-item" hover-class="category-item-hover">
            <image class="category-icon category-icon-grain" src="/static/icons/grain_icon.png" mode="aspectFill"></image>
            <text class="category-name">粮油</text>
          </view>
          
          <view class="category-item" hover-class="category-item-hover">
            <image class="category-icon category-icon-craft" src="/static/icons/craft_icon.png" mode="aspectFill"></image>
            <text class="category-name">手工艺品</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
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
  color: #333;
  background: linear-gradient(135deg, #333, #666);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 30rpx;
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.category-section {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.category-section:hover {
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.12);
}

.section-title {
  font-size: 26rpx;
  font-weight: 600;
  color: #333;
  margin-bottom: 25rpx;
  display: block;
  position: relative;
  padding-left: 15rpx;
}

.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 6rpx;
  height: 24rpx;
  background: linear-gradient(135deg, #4CAF50, #388E3C);
  border-radius: 3rpx;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 10rpx;
  border-radius: 12rpx;
  transition: all 0.3s ease;
  cursor: pointer;
  animation: fadeInUp 0.4s ease-out;
}

.category-item:hover {
  transform: translateY(-4rpx);
  background-color: #f9f9f9;
  box-shadow: 0 6rpx 16rpx rgba(0, 0, 0, 0.1);
}

.category-item-hover {
  background-color: #f0f0f0;
}

.category-icon {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  margin-bottom: 15rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.category-item:hover .category-icon {
  transform: scale(1.1);
}

.category-icon-agriculture {
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
}

.category-icon-market {
  background: linear-gradient(135deg, #FFF3E0, #FFE0B2);
}

.category-icon-dynamic {
  background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
}

.category-icon-service {
  background: linear-gradient(135deg, #F3E5F5, #E1BEE7);
}

.category-icon-vegetable {
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
}

.category-icon-fruit {
  background: linear-gradient(135deg, #FFEBEE, #FFCDD2);
}

.category-icon-livestock {
  background: linear-gradient(135deg, #FFF3E0, #FFE0B2);
}

.category-icon-seafood {
  background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
}

.category-icon-grain {
  background: linear-gradient(135deg, #FFFDE7, #FFF9C4);
}

.category-icon-craft {
  background: linear-gradient(135deg, #F3E5F5, #E1BEE7);
}

.category-name {
  font-size: 20rpx;
  color: #333;
  text-align: center;
  font-weight: 500;
  background: linear-gradient(135deg, #333, #666);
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
  .category-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 15rpx;
  }
  
  .category-icon {
    width: 80rpx;
    height: 80rpx;
  }
  
  .category-item {
    padding: 20rpx 5rpx;
  }
  
  .category-name {
    font-size: 18rpx;
  }
}
</style>