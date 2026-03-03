<template>
  <view class="container">
    <view class="header">
      <text class="title">邻里互助</text>
      <text class="subtitle">发布简单的求助或技能交换</text>
    </view>
    
    <view class="create-section">
      <button class="create-btn" @click="createHelp" hover-class="create-btn-hover">
        <uni-icon type="compose" color="#fff"></uni-icon>
        <text class="create-text">发布求助</text>
      </button>
    </view>
    
    <view class="help-list">
      <view class="help-card" v-for="(item, index) in helps" :key="index" hover-class="help-card-hover">
        <view class="help-header">
          <image class="user-avatar" :src="item.userAvatar" mode="aspectFill"></image>
          <view class="user-info">
            <text class="user-name">{{ item.userName }}</text>
            <text class="post-time">{{ item.time }}</text>
          </view>
          <text class="help-type" :class="item.type">{{ item.typeText }}</text>
        </view>
        <text class="help-title">{{ item.title }}</text>
        <text class="help-content">{{ item.content }}</text>
        <view class="help-footer">
          <view class="help-meta">
            <uni-icon type="location" color="#999"></uni-icon>
            <text class="meta-text">{{ item.location }}</text>
          </view>
          <view class="help-actions">
            <view class="action-item" @click="likeHelp(item)" hover-class="action-item-hover">
              <uni-icon type="heart" :color="item.liked ? '#FF5722' : '#999'"></uni-icon>
              <text class="action-text">{{ item.likes }}</text>
            </view>
            <view class="action-item" @click="commentHelp(item)" hover-class="action-item-hover">
              <uni-icon type="chatbubble" color="#999"></uni-icon>
              <text class="action-text">{{ item.comments }}</text>
            </view>
            <view class="action-item" @click="helpOut(item)" hover-class="action-item-hover">
              <uni-icon type="help" color="#999"></uni-icon>
              <text class="action-text">我来帮忙</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import uniIcon from '@/uni_modules/uni-icon/components/uni-icon/uni-icon.vue'

const helps = ref([
  {
    id: 1,
    userName: '赵阿姨',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elderly%20woman%20avatar%20modern%20style&image_size=square',
    time: '2026-02-05 09:30',
    type: 'help',
    typeText: '求助',
    title: '求助：需要帮忙采摘蔬菜',
    content: '家里种的蔬菜成熟了，需要有人帮忙采摘，有时间的邻居请联系我，谢谢！',
    location: '村东头',
    likes: 12,
    comments: 5,
    liked: false
  },
  {
    id: 2,
    userName: '钱师傅',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=middle%20aged%20man%20avatar%20modern%20style&image_size=square',
    time: '2026-02-04 16:45',
    type: 'skill',
    typeText: '技能交换',
    title: '技能交换：水电维修换木工活',
    content: '本人擅长水电维修，想学习木工活，有会木工的邻居可以互相学习交流。',
    location: '村中心',
    likes: 8,
    comments: 3,
    liked: true
  },
  {
    id: 3,
    userName: '孙小弟',
    userAvatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20man%20avatar%20modern%20style&image_size=square',
    time: '2026-02-03 14:20',
    type: 'help',
    typeText: '求助',
    title: '求助：寻找走失的小狗',
    content: '我家的小狗昨天下午走失了，黄色的小土狗，名字叫小黄，有看到的邻居请联系我，必有酬谢！',
    location: '村西头',
    likes: 25,
    comments: 10,
    liked: false
  }
])

const createHelp = () => {
  uni.showToast({
    title: '发布求助功能开发中',
    icon: 'none'
  })
}

const likeHelp = (help) => {
  help.liked = !help.liked
  help.likes += help.liked ? 1 : -1
}

const commentHelp = (help) => {
  uni.showToast({
    title: '评论功能开发中',
    icon: 'none'
  })
}

const helpOut = (help) => {
  uni.showToast({
    title: `我来帮忙: ${help.title}`,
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
  padding-top: 40rpx;
  animation: fadeInDown 0.6s ease-out;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
  color: #FF9800;
  display: block;
  margin-bottom: 15rpx;
  background: linear-gradient(135deg, #FF9800, #F57C00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2rpx 8rpx rgba(255, 152, 0, 0.3);
}

.subtitle {
  font-size: 22rpx;
  color: #666;
  display: block;
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.create-section {
  display: flex;
  justify-content: center;
  margin-bottom: 30rpx;
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

.create-btn {
  display: flex;
  align-items: center;
  padding: 20rpx 40rpx;
  background: linear-gradient(135deg, #FF9800, #F57C00);
  color: #fff;
  border-radius: 30rpx;
  font-size: 24rpx;
  font-weight: 600;
  box-shadow: 0 4rpx 16rpx rgba(255, 152, 0, 0.3);
  transition: all 0.3s ease;
}

.create-btn:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(255, 152, 0, 0.4);
}

.create-btn uni-icon {
  margin-right: 12rpx;
  font-size: 28rpx;
}

.create-btn-hover {
  opacity: 0.9;
}

.help-list {
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

.help-card {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.help-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(135deg, #FF9800, #F57C00);
  transform: scaleY(0);
  transition: transform 0.3s ease;
}

.help-card:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.12);
}

.help-card:hover::before {
  transform: scaleY(1);
}

.help-card-hover {
  background-color: #f8f9fa;
}

.help-header {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20rpx;
}

.user-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.help-card:hover .user-avatar {
  transform: scale(1.05);
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.post-time {
  font-size: 18rpx;
  color: #999;
  display: block;
}

.help-type {
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  font-size: 18rpx;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.help-type.help {
  background: linear-gradient(135deg, #FFF3E0, #FFE0B2);
  color: #FF9800;
}

.help-type.skill {
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
  color: #4CAF50;
}

.help-title {
  font-size: 26rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 15rpx;
  background: linear-gradient(135deg, #333, #666);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.help-content {
  font-size: 22rpx;
  color: #666;
  display: block;
  margin-bottom: 20rpx;
  line-height: 1.6;
  background-color: #f9f9f9;
  padding: 20rpx;
  border-radius: 12rpx;
  box-shadow: 0 1rpx 4rpx rgba(0, 0, 0, 0.05);
}

.help-footer {
  border-top: 1rpx solid #f0f0f0;
  padding-top: 20rpx;
}

.help-meta {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.help-meta uni-icon {
  font-size: 22rpx;
  margin-right: 10rpx;
}

.meta-text {
  font-size: 20rpx;
  color: #666;
  font-weight: 500;
}

.help-actions {
  display: flex;
  justify-content: space-around;
  padding-top: 15rpx;
  border-top: 1rpx solid #f0f0f0;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15rpx 20rpx;
  border-radius: 12rpx;
  transition: all 0.3s ease;
  cursor: pointer;
}

.action-item:hover {
  background-color: #f9f9f9;
  transform: translateY(-2rpx);
}

.action-item-hover {
  background-color: #f0f0f0;
}

.action-item uni-icon {
  font-size: 28rpx;
  margin-bottom: 8rpx;
  transition: all 0.3s ease;
}

.action-item:hover uni-icon {
  transform: scale(1.1);
}

.action-text {
  font-size: 18rpx;
  color: #666;
  font-weight: 500;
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
  .help-card {
    padding: 25rpx;
  }
  
  .title {
    font-size: 32rpx;
  }
  
  .user-avatar {
    width: 60rpx;
    height: 60rpx;
  }
  
  .help-title {
    font-size: 24rpx;
  }
  
  .help-content {
    font-size: 20rpx;
    padding: 15rpx;
  }
}
</style>