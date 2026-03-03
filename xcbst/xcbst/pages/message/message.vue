<template>
  <view class="container">
    <view class="header">
      <text class="title">消息通知</text>
    </view>
    
    <view class="message-tabs">
      <view class="tab-item" :class="{ active: activeTab === 'system' }" @click="activeTab = 'system'">
        <text class="tab-text">系统消息</text>
      </view>
      <view class="tab-item" :class="{ active: activeTab === 'interaction' }" @click="activeTab = 'interaction'">
        <text class="tab-text">互动消息</text>
      </view>
      <view class="tab-item" :class="{ active: activeTab === 'notice' }" @click="activeTab = 'notice'">
        <text class="tab-text">通知公告</text>
      </view>
    </view>
    
    <!-- 系统消息 -->
    <view class="message-list" v-if="activeTab === 'system'">
      <view class="message-item" v-for="(item, index) in systemMessages" :key="index">
        <view class="message-icon">
          <uni-icons type="info" size="24" color="#4CAF50"></uni-icons>
        </view>
        <view class="message-content">
          <text class="message-title">{{ item.title }}</text>
          <text class="message-desc">{{ item.content }}</text>
          <text class="message-time">{{ item.time }}</text>
        </view>
      </view>
    </view>
    
    <!-- 互动消息 -->
    <view class="message-list" v-if="activeTab === 'interaction'">
      <view class="message-item" v-for="(item, index) in interactionMessages" :key="index">
        <view class="message-icon">
          <uni-icons type="chatbubble" size="24" color="#FF9800"></uni-icons>
        </view>
        <view class="message-content">
          <text class="message-title">{{ item.title }}</text>
          <text class="message-desc">{{ item.content }}</text>
          <text class="message-time">{{ item.time }}</text>
        </view>
      </view>
    </view>
    
    <!-- 通知公告 -->
    <view class="message-list" v-if="activeTab === 'notice'">
      <view class="message-item" v-for="(item, index) in noticeMessages" :key="index">
        <view class="message-icon">
          <uni-icons type="notification" size="24" color="#2196F3"></uni-icons>
        </view>
        <view class="message-content">
          <text class="message-title">{{ item.title }}</text>
          <text class="message-desc">{{ item.content }}</text>
          <text class="message-time">{{ item.time }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import uniIcon from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'

const activeTab = ref('system')

// 系统消息
const systemMessages = ref([
  {
    id: 1,
    title: '账号安全提醒',
    content: '您的账号于2026-02-05 10:00登录成功',
    time: '2026-02-05 10:00'
  },
  {
    id: 2,
    title: '系统更新通知',
    content: '乡村百事通APP已更新至最新版本，新增多项功能',
    time: '2026-02-04 15:30'
  }
])

// 互动消息
const interactionMessages = ref([
  {
    id: 1,
    title: '评论提醒',
    content: '张三评论了您的动态："这个想法很棒！"',
    time: '2026-02-05 09:15'
  },
  {
    id: 2,
    title: '点赞提醒',
    content: '李四等3人点赞了您的商品',
    time: '2026-02-04 14:20'
  }
])

// 通知公告
const noticeMessages = ref([
  {
    id: 1,
    title: '春节活动通知',
    content: '2026年春节期间，平台将举办系列促销活动，敬请关注',
    time: '2026-02-03 10:00'
  },
  {
    id: 2,
    title: '村务公开',
    content: '村两委关于2026年工作计划的通知',
    time: '2026-02-02 09:00'
  }
])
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
  color: #333;
}

.message-tabs {
  display: flex;
  background-color: #fff;
  border-radius: 12rpx;
  margin-bottom: 30rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.tab-item {
  flex: 1;
  padding: 25rpx;
  text-align: center;
}

.tab-item.active {
  background-color: #4CAF50;
}

.tab-item.active .tab-text {
  color: #fff;
  font-weight: 600;
}

.tab-text {
  font-size: 22rpx;
  color: #333;
}

.message-list {
  background-color: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.message-item {
  display: flex;
  padding: 25rpx;
  border-bottom: 1rpx solid #f0f0f0;
}

.message-item:last-child {
  border-bottom: none;
}

.message-icon {
  margin-right: 20rpx;
  padding-top: 5rpx;
}

.message-content {
  flex: 1;
}

.message-title {
  font-size: 22rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.message-desc {
  font-size: 20rpx;
  color: #666;
  display: block;
  margin-bottom: 10rpx;
  line-height: 1.3;
}

.message-time {
  font-size: 18rpx;
  color: #999;
  display: block;
}
</style>