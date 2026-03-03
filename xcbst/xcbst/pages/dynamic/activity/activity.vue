<template>
  <view class="container">
    <view class="header">
      <text class="title">活动召集</text>
      <text class="subtitle">发布乡村文化活动、志愿劳动等信息</text>
    </view>
    
    <view class="create-section">
      <button class="create-btn" @click="handleCreateActivity">
        <uni-icons type="plus" color="#fff"></uni-icons>
        <text class="create-text">发布活动</text>
      </button>
    </view>
    
    <view class="activity-list">
      <view class="activity-card" v-for="(item, index) in activities" :key="index">
        <image class="activity-image" :src="item.image" mode="aspectFill"></image>
        <view class="activity-info">
          <text class="activity-title">{{ item.title }}</text>
          <text class="activity-desc">{{ item.description }}</text>
          <view class="activity-meta">
            <view class="meta-item">
              <uni-icons type="calendar" color="#999"></uni-icons>
              <text class="meta-text">{{ item.date }}</text>
            </view>
            <view class="meta-item">
              <uni-icons type="location" color="#999"></uni-icons>
              <text class="meta-text">{{ item.location }}</text>
            </view>
            <view class="meta-item">
              <uni-icons type="person" color="#999"></uni-icons>
              <text class="meta-text">{{ item.participants }}人参与</text>
            </view>
          </view>
          <button class="join-btn" :class="{ 'cancel-btn': item.joined }" @click="handleToggleJoinActivity(item)">
            {{ item.joined ? '取消参与' : '参与活动' }}
          </button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import uniIcon from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'

const activities = ref([])

// 加载活动列表
const loadActivities = async () => {
  try {
    const result = await uniCloud.callFunction({
      name: 'dynamic-activity',
      data: {
        action: 'getActivityList',
        data: {
          page: 1,
          pageSize: 10
        }
      }
    })
    
    console.log('获取活动列表结果:', result)
    
    if (result.result && result.result.code === 200) {
      activities.value = result.result.data.list.map(item => ({
        ...item,
        date: new Date(item.date).toLocaleString(),
        participants: item.participantCount,
        joined: false
      }))
    } else {
      uni.showToast({
        title: '获取活动列表失败',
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

// 参与/取消参与活动
const handleToggleJoinActivity = async (activity) => {
  try {
    const userInfo = uni.getStorageSync('userInfo')
    const uid = userInfo ? userInfo.uid : null
    if (!uid) {
      uni.showModal({
        title: '需要登录',
        content: '参与活动需要先登录账号',
        success: (res) => {
          if (res.confirm) {
            uni.navigateTo({
              url: '/pages/my/my'
            })
          }
        }
      })
      return
    }
    
    console.log('参与活动:', activity)
    
    const action = activity.joined ? 'cancelJoin' : 'joinActivity'
    const result = await uniCloud.callFunction({
      name: 'dynamic-activity',
      data: {
        action,
        data: {
          activityId: activity._id
        },
        uid: uid,
        userInfo: {
          nickname: userInfo.nickname || '用户',
          avatar: userInfo.avatar || ''
        }
      }
    })
    
    console.log('参与活动结果:', result)
    
    if (result.result && result.result.code === 200) {
      activity.joined = !activity.joined
      activity.participants = (activity.participants || 0) + (activity.joined ? 1 : -1)
      uni.showToast({
        title: activity.joined ? '参与活动成功' : '取消参与成功',
        icon: 'success'
      })
    } else {
      uni.showToast({
        title: result.result?.message || '操作失败',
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

const handleCreateActivity = () => {
  console.log('点击了发布活动按钮')
  // 检查用户是否登录
  const userInfo = uni.getStorageSync('userInfo')
  const uid = userInfo ? userInfo.uid : null
  if (!uid) {
    console.log('用户未登录，跳转到登录页面')
    uni.showModal({
      title: '需要登录',
      content: '发布活动需要先登录账号',
      success: (res) => {
        if (res.confirm) {
          uni.navigateTo({
            url: '/pages/my/my'
          })
        }
      }
    })
    return
  }
  
  // 跳转到活动发布页面
  console.log('跳转到活动发布页面')
  uni.navigateTo({
    url: '/pages/dynamic/activity/create/create',
    success: (res) => {
      console.log('跳转成功:', res)
    },
    fail: (err) => {
      console.error('跳转失败:', err)
      uni.showToast({
        title: '跳转失败，请重试',
        icon: 'none'
      })
    }
  })
}



// 页面加载时获取活动列表
onMounted(() => {
  loadActivities()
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
  color: #FF5722;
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
  background-color: #FF5722;
  color: #fff;
  border-radius: 25rpx;
  font-size: 22rpx;
  font-weight: 600;
}

.create-btn uni-icon {
  margin-right: 10rpx;
  font-size: 24rpx;
}

.activity-list {
  background-color: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.activity-card {
  padding: 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.activity-card:last-child {
  border-bottom: none;
}

.activity-image {
  width: 100%;
  height: 250rpx;
  border-radius: 8rpx;
  margin-bottom: 20rpx;
}

.activity-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.activity-desc {
  font-size: 20rpx;
  color: #666;
  display: block;
  margin-bottom: 20rpx;
  line-height: 1.4;
}

.activity-meta {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 20rpx;
  gap: 20rpx;
}

.meta-item {
  display: flex;
  align-items: center;
}

.meta-item uni-icon {
  font-size: 20rpx;
  margin-right: 8rpx;
}

.meta-text {
  font-size: 18rpx;
  color: #666;
}

.join-btn {
  width: 100%;
  padding: 15rpx;
  background-color: #FF5722;
  color: #fff;
  border-radius: 8rpx;
  font-size: 22rpx;
  font-weight: 600;
}

.join-btn.cancel-btn {
  background-color: #999;
}
</style>