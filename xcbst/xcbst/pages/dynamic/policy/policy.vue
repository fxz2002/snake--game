<template>
  <view class="container">
    <view class="header">
      <text class="title">村务公开</text>
      <text class="subtitle">发布通知、政策解读，透明治理</text>
    </view>
    
    <view class="search-section">
      <view class="search-bar">
        <uni-icons type="search" color="#999"></uni-icons>
        <input class="search-input" placeholder="搜索政策通知" v-model="searchKeyword"></input>
        <button class="search-btn" @click="searchPolicy">搜索</button>
      </view>
    </view>
    
    <view class="policy-list">
      <view class="policy-card" v-for="(item, index) in policies" :key="index">
        <view class="policy-header">
          <text class="policy-title">{{ item.title }}</text>
          <text class="policy-type" :class="item.type">{{ item.typeText }}</text>
        </view>
        <text class="policy-content">{{ item.content }}</text>
        <view class="policy-footer">
          <text class="policy-time">{{ item.time }}</text>
          <text class="policy-author">{{ item.author }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const searchKeyword = ref('')
const policies = ref([])

// 加载政策列表
const loadPolicies = async () => {
  try {
    const result = await uniCloud.callFunction({
      name: 'dynamic-policy',
      data: {
        action: 'getPolicyList',
        data: {
          page: 1,
          pageSize: 10
        }
      }
    })
    
    console.log('获取政策列表结果:', result)
    
    if (result.result && result.result.code === 200) {
      policies.value = result.result.data.list.map(item => ({
        ...item,
        time: new Date(item.publishTime).toLocaleDateString(),
        typeText: item.type === 'notice' ? '通知公告' : item.type === 'policy' ? '政策文件' : '财务公开'
      }))
    } else {
      uni.showToast({
        title: '获取政策列表失败',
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

// 搜索政策
const searchPolicy = async () => {
  try {
    const result = await uniCloud.callFunction({
      name: 'dynamic-policy',
      data: {
        action: 'searchPolicy',
        data: {
          keyword: searchKeyword.value
        }
      }
    })
    
    if (result.result && result.result.code === 200) {
      policies.value = result.result.data.list.map(item => ({
        ...item,
        time: new Date(item.publishTime).toLocaleDateString()
      }))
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

// 页面加载时获取政策列表
onMounted(() => {
  loadPolicies()
})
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

.search-section {
  margin-bottom: 30rpx;
}

.search-bar {
  display: flex;
  align-items: center;
  background-color: #fff;
  border-radius: 25rpx;
  padding: 0 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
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
  background-color: #2196F3;
  color: #fff;
  border-radius: 20rpx;
  font-size: 20rpx;
  font-weight: 600;
}

.policy-list {
  background-color: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.policy-card {
  padding: 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.policy-card:last-child {
  border-bottom: none;
}

.policy-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 15rpx;
}

.policy-title {
  font-size: 22rpx;
  font-weight: 600;
  color: #333;
  flex: 1;
  margin-right: 20rpx;
  line-height: 1.3;
}

.policy-type {
  padding: 5rpx 15rpx;
  border-radius: 15rpx;
  font-size: 16rpx;
  font-weight: 600;
  white-space: nowrap;
}

.policy-type.notice {
  background-color: #E3F2FD;
  color: #2196F3;
}

.policy-type.policy {
  background-color: #E8F5E9;
  color: #4CAF50;
}

.policy-type.finance {
  background-color: #FFF3E0;
  color: #FF9800;
}

.policy-content {
  font-size: 20rpx;
  color: #666;
  margin-bottom: 15rpx;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-clamp: 2;
}

.policy-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.policy-time {
  font-size: 18rpx;
  color: #999;
}

.policy-author {
  font-size: 18rpx;
  color: #999;
}
</style>