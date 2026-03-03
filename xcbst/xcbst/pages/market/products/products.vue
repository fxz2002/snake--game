<template>
  <view class="container">
    <view class="header">
      <text class="title">农产品展示</text>
      <text class="subtitle">发现乡村特色产品，支持村民创业</text>
    </view>
    
    <view class="upload-section">
      <button class="upload-btn" @click="uploadProduct">
        <uni-icons type="camera" color="#fff"></uni-icons>
        <text class="upload-text">上传我的产品</text>
      </button>
    </view>
    
    <view class="search-section">
      <view class="search-bar">
        <uni-icons type="search" color="#999"></uni-icons>
        <input class="search-input" placeholder="搜索产品" v-model="searchKeyword"></input>
        <button class="search-btn" @click="searchProducts">搜索</button>
      </view>
      <view class="filter-section">
        <text class="filter-title">分类筛选</text>
        <view class="filter-list">
          <view class="filter-item" :class="{ active: activeCategory === 'all' }" @click="selectCategory('all')">全部</view>
          <view class="filter-item" :class="{ active: activeCategory === 'fruit' }" @click="selectCategory('fruit')">水果</view>
          <view class="filter-item" :class="{ active: activeCategory === 'vegetable' }" @click="selectCategory('vegetable')">蔬菜</view>
          <view class="filter-item" :class="{ active: activeCategory === 'grain' }" @click="selectCategory('grain')">粮油</view>
          <view class="filter-item" :class="{ active: activeCategory === 'craft' }" @click="selectCategory('craft')">工艺品</view>
        </view>
      </view>
    </view>
    
    <view class="product-list">
      <view class="product-card" v-for="(item, index) in products" :key="index">
        <image class="product-image" :src="item.image" mode="aspectFill"></image>
        <view class="product-info">
          <text class="product-title">{{ item.title }}</text>
          <text class="product-desc">{{ item.description }}</text>
          <view class="product-footer">
            <text class="product-price">¥{{ item.price }}</text>
            <button class="buy-btn" @click="buyProduct(item)">购买</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import uniIcon from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'

const searchKeyword = ref('')
const activeCategory = ref('all')
const products = ref([])

// 加载产品列表
const loadProducts = async () => {
  try {
    const result = await uniCloud.callFunction({
      name: 'market-product',
      data: {
        action: 'getProductList',
        data: {
          category: activeCategory.value === 'all' ? '' : activeCategory.value
        }
      }
    })
    
    if (result.result && result.result.code === 200) {
      products.value = result.result.data.list
    } else {
      uni.showToast({
        title: '获取产品列表失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('调用云函数失败:', error)
    uni.showToast({
      title: '网络错误，请重试',
      icon: 'none'
    })
  }
}

// 搜索产品
const searchProducts = async () => {
  try {
    const result = await uniCloud.callFunction({
      name: 'market-product',
      data: {
        action: 'getProductList',
        data: {
          keyword: searchKeyword.value,
          category: activeCategory.value === 'all' ? '' : activeCategory.value
        }
      }
    })
    
    if (result.result && result.result.code === 200) {
      products.value = result.result.data.list
    } else {
      uni.showToast({
        title: '搜索失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('调用云函数失败:', error)
    uni.showToast({
      title: '网络错误，请重试',
      icon: 'none'
    })
  }
}

// 选择分类
const selectCategory = (category) => {
  activeCategory.value = category
  loadProducts()
}

// 页面加载时获取产品列表
onMounted(() => {
  loadProducts()
})

const uploadProduct = () => {
  // 检查用户是否登录
  const token = uni.getStorageSync('uni_id_token')
  if (!token) {
    uni.showModal({
      title: '需要登录',
      content: '上传产品需要先登录账号',
      success: (res) => {
        if (res.confirm) {
          uni.navigateTo({
            url: '/uni_modules/uni-id-pages/pages/login/login-withoutpwd'
          })
        }
      }
    })
    return
  }
  
  // 跳转到产品上传页面
  uni.navigateTo({
    url: '/pages/market/products/upload/upload'
  })
}

const searchProducts = () => {
  uni.showToast({
    title: `搜索: ${searchKeyword.value}`,
    icon: 'none'
  })
}

const selectCategory = (category) => {
  activeCategory.value = category
  uni.showToast({
    title: `选择分类: ${category}`,
    icon: 'none'
  })
}

const buyProduct = (product) => {
  uni.showToast({
    title: `购买: ${product.title}`,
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
  color: #FFC107;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 20rpx;
  color: #666;
  display: block;
}

.upload-section {
  display: flex;
  justify-content: center;
  margin-bottom: 30rpx;
}

.upload-btn {
  display: flex;
  align-items: center;
  padding: 15rpx 30rpx;
  background-color: #FFC107;
  color: #fff;
  border-radius: 25rpx;
  font-size: 22rpx;
  font-weight: 600;
}

.upload-btn uni-icon {
  margin-right: 10rpx;
  font-size: 24rpx;
}

.search-section {
  background-color: #fff;
  padding: 20rpx;
  border-radius: 12rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.search-bar {
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 25rpx;
  padding: 0 20rpx;
  margin-bottom: 20rpx;
}

.search-bar uni-icon {
  font-size: 24rpx;
  margin-right: 10rpx;
}

.search-input {
  flex: 1;
  height: 50rpx;
  font-size: 20rpx;
  color: #333;
}

.search-btn {
  padding: 0 20rpx;
  background-color: #FFC107;
  color: #fff;
  border-radius: 20rpx;
  font-size: 20rpx;
  font-weight: 600;
}

.filter-section {
}

.filter-title {
  font-size: 20rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 15rpx;
}

.filter-list {
  display: flex;
  overflow-x: auto;
  gap: 15rpx;
  padding-bottom: 10rpx;
}

.filter-item {
  padding: 10rpx 20rpx;
  background-color: #f5f5f5;
  border-radius: 20rpx;
  font-size: 20rpx;
  color: #666;
  white-space: nowrap;
}

.filter-item.active {
  background-color: #FFC107;
  color: #fff;
  font-weight: 600;
}

.product-list {
}

.product-card {
  background-color: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.product-image {
  width: 100%;
  height: 300rpx;
}

.product-info {
  padding: 20rpx;
}

.product-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.product-desc {
  font-size: 20rpx;
  color: #666;
  display: block;
  margin-bottom: 20rpx;
  line-height: 1.4;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 24rpx;
  font-weight: bold;
  color: #FF5722;
}

.buy-btn {
  padding: 10rpx 25rpx;
  background-color: #4CAF50;
  color: #fff;
  border-radius: 20rpx;
  font-size: 20rpx;
  font-weight: 600;
}
</style>