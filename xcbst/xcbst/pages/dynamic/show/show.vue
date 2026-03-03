<template>
  <view class="container">
    <view class="header">
      <text class="title">风采展示</text>
      <text class="subtitle">分享乡村美景、美食、民俗</text>
    </view>
    
    <view class="upload-section">
      <button class="upload-btn" @click="handleUploadShow">
        <uni-icons type="camera" color="#fff" size="28"></uni-icons>
        <text class="upload-text">发布风采</text>
      </button>
    </view>
    
    <view class="show-list">
      <view class="show-card" v-for="item in shows" :key="item._id" hover-class="show-card-hover">
        <view class="show-header">
          <view class="user-avatar-container">
            <image class="user-avatar" :src="item.userAvatar || '/static/userImg/user.png'" mode="aspectFill"></image>
          </view>
          <view class="user-info">
            <text class="user-name">{{ item.userName || '匿名用户' }}</text>
            <text class="post-time">{{ formatTime(item.createTime) }}</text>
          </view>
        </view>
        
        <text class="show-content">{{ item.content }}</text>
        <view class="show-image-container">
          <image class="show-image" :src="item.image || '/static/content/show_content_image.png'" mode="aspectFill"></image>
        </view>
        <view class="show-actions">
          <view class="action-item" @click="likeShow(item)" hover-class="action-item-hover">
            <uni-icons type="heart" :color="item.liked ? '#FF5722' : '#666'" size="24"></uni-icons>
            <text class="action-text" :class="{ 'liked': item.liked }">{{ item.likes }}</text>
          </view>
          <view class="action-item" @click="handleCommentShow(item)" hover-class="action-item-hover">
            <uni-icons type="chatbubble" color="#666" size="24"></uni-icons>
            <text class="action-text">{{ item.commentsCount || 0 }}</text>
          </view>
          <view class="action-item" @click="shareShow(item)" hover-class="action-item-hover">
            <uni-icons type="share" color="#666" size="24"></uni-icons>
            <text class="action-text">分享</text>
          </view>
        </view>
        
        <!-- 评论列表 -->
        <view class="comment-list" v-if="item.comments && item.comments.length > 0">
          <view class="comment-item" v-for="(comment, commentIndex) in item.comments" :key="commentIndex">
            <view class="comment-avatar-container">
              <image class="comment-avatar" :src="comment.userAvatar || '/static/userImg/user.png'" mode="aspectFill"></image>
            </view>
            <view class="comment-content">
              <text class="comment-user">{{ comment.userName || '匿名用户' }}</text>
              <text class="comment-text">{{ comment.content }}</text>
              <text class="comment-time">{{ formatTime(comment.createTime) }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import uniIcons from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'

const shows = ref([])

// 加载风采列表
const loadShows = async () => {
  try {
    const result = await uniCloud.callFunction({
      name: 'dynamic-show',
      data: {
        action: 'getShowList',
        data: {
          page: 1,
          pageSize: 10
        }
      }
    })
    
    console.log('获取风采列表结果:', result)
    
    if (result.result && result.result.code === 200) {
      shows.value = result.result.data.list.map(item => ({
        ...item,
        id: item._id,
        userName: item.authorName,
        userAvatar: item.authorAvatar,
        time: new Date(item.createTime).toLocaleString(),
        liked: false,
        // 确保 comments 是数组
        comments: Array.isArray(item.comments) ? item.comments : [],
        // 确保 commentsCount 是数字
        commentsCount: Number(item.commentsCount) || 0
      }))
    } else {
      uni.showToast({
        title: '获取风采列表失败',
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

const handleUploadShow = () => {
  console.log('点击了分享风采按钮')
  // 检查用户是否登录
  const userInfo = uni.getStorageSync('userInfo')
  const uid = userInfo ? userInfo.uid : null
  if (!uid) {
    console.log('用户未登录，跳转到登录页面')
    uni.showModal({
      title: '需要登录',
      content: '分享风采需要先登录账号',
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
  
  // 跳转到风采分享页面
  console.log('跳转到风采分享页面')
  uni.navigateTo({
    url: '/pages/dynamic/show/share/share',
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

const likeShow = async (show) => {
  // 检查用户是否登录
  const userInfo = uni.getStorageSync('userInfo')
  const uid = userInfo ? userInfo.uid : null
  if (!uid) {
    uni.showModal({
      title: '需要登录',
      content: '点赞需要先登录账号',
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
  
  try {
    // 调用云函数点赞
    const result = await uniCloud.callFunction({
      name: 'dynamic-show',
      data: {
        action: 'likeShow',
        data: {
          showId: show.id
        },
        uid: uid,
        userInfo: {
          nickname: userInfo.nickname || '用户',
          avatar: userInfo.avatar || ''
        }
      }
    })
    
    console.log('点赞结果:', result)
    
    if (result.result && result.result.code === 200) {
      // 更新本地数据
      show.liked = !show.liked
      show.likes += show.liked ? 1 : -1
    } else {
      uni.showToast({
        title: result.result?.message || '点赞操作失败',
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

const handleCommentShow = async (show) => {
  // 检查用户是否登录
  const userInfo = uni.getStorageSync('userInfo')
  const uid = userInfo ? userInfo.uid : null
  if (!uid) {
    uni.showModal({
      title: '需要登录',
      content: '评论需要先登录账号',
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
  
  // 弹出评论输入框
  uni.showModal({
    title: '发表评论',
    content: '',
    editable: true,
    placeholderText: '请输入评论内容',
    success: async (res) => {
      if (res.confirm && res.content) {
        try {
          // 调用云函数评论
          const result = await uniCloud.callFunction({
            name: 'dynamic-show',
            data: {
              action: 'commentShow',
              data: {
                showId: show.id,
                content: res.content
              },
              uid: uid,
              userInfo: {
                nickname: userInfo.nickname || '用户',
                avatar: userInfo.avatar || ''
              }
            }
          })
          
          console.log('评论结果:', result)
          
          if (result.result && result.result.code === 200) {
            uni.showToast({
              title: '评论成功',
              icon: 'success'
            })
            // 更新本地评论数
            show.commentsCount = (show.commentsCount || 0) + 1
            // 添加新评论到本地列表
            if (!show.comments) {
              show.comments = []
            }
            // 构建新评论数据
            const newComment = {
              commentId: 'comment_' + Date.now() + '_' + uid,
              userId: uid,
              userName: userInfo.nickname || '用户',
              userAvatar: userInfo.avatar || '/static/userImg/user.png',
              content: res.content,
              createTime: new Date()
            }
            show.comments.unshift(newComment)
          } else {
            uni.showToast({
              title: result.result?.message || '评论失败',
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
    }
  })
}

const shareShow = async (show) => {
  try {
    // 调用云函数分享
    const result = await uniCloud.callFunction({
      name: 'dynamic-show',
      data: {
        action: 'shareShow',
        data: {
          showId: show.id
        }
      }
    })
    
    if (result.result && result.result.code === 200) {
      // 调用系统分享
      uni.share({
        provider: 'weixin',
        scene: 'WXSceneSession',
        type: 0,
        title: '乡村风采分享',
        summary: show.content,
        href: 'https://example.com/show/' + show.id,
        success: function (res) {
          uni.showToast({
            title: '分享成功',
            icon: 'success'
          })
        },
        fail: function (err) {
          console.error('分享失败', err)
        }
      })
    } else {
      uni.showToast({
        title: result.result?.message || '分享失败',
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

// 格式化时间
const formatTime = (time) => {
  const date = new Date(time)
  const now = new Date()
  const diff = now - date
  const days = Math.floor(diff / (24 * 60 * 60 * 1000))
  const hours = Math.floor(diff / (60 * 60 * 1000))
  const minutes = Math.floor(diff / (60 * 1000))
  
  if (days > 0) {
    return `${days}天前`
  } else if (hours > 0) {
    return `${hours}小时前`
  } else if (minutes > 0) {
    return `${minutes}分钟前`
  } else {
    return '刚刚'
  }
}

// 页面加载时获取风采列表
onMounted(() => {
  loadShows()
})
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
  background: linear-gradient(135deg, #FF9800, #FFB74D);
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

/* 上传按钮 */
.upload-section {
  display: flex;
  justify-content: center;
  margin-bottom: 40rpx;
}

.upload-btn {
  display: flex;
  align-items: center;
  padding: 20rpx 40rpx;
  background: linear-gradient(135deg, #FF9800, #FFB74D);
  color: #fff;
  border-radius: 30rpx;
  font-size: 24rpx;
  font-weight: 600;
  box-shadow: 0 4rpx 16rpx rgba(255, 152, 0, 0.3);
  transition: all 0.3s ease;
  border: none;
}

.upload-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 6rpx 20rpx rgba(255, 152, 0, 0.4);
}

.upload-btn uni-icons {
  margin-right: 12rpx;
}

.upload-text {
  letter-spacing: 1rpx;
}

/* 风采列表 */
.show-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.show-card {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 32rpx 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.show-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4rpx;
  background: linear-gradient(135deg, #FF9800, #FFB74D);
  border-radius: 2rpx 0 0 2rpx;
}

.show-card-hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

/* 卡片头部 */
.show-header {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.user-avatar-container {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, #f5f5f5, #e0e0e0);
}

.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  transition: transform 0.3s ease;
}

.show-header:hover .user-avatar {
  transform: scale(1.05);
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 22rpx;
  font-weight: 600;
  color: #1a1a1a;
  display: block;
  margin-bottom: 6rpx;
}

.post-time {
  font-size: 16rpx;
  color: #999;
  display: block;
}

/* 卡片内容 */
.show-content {
  font-size: 22rpx;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
  line-height: 1.5;
  font-weight: 400;
}

.show-image-container {
  width: 100%;
  height: 400rpx;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
  position: relative;
}

.show-image {
  width: 100%;
  height: 100%;
  transition: transform 0.5s ease;
}

.show-card:hover .show-image {
  transform: scale(1.03);
}

/* 操作按钮 */
.show-actions {
  display: flex;
  justify-content: space-around;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12rpx;
  border-radius: 12rpx;
  transition: all 0.3s ease;
  cursor: pointer;
}

.action-item-hover {
  background-color: #f9f9f9;
  transform: translateY(-2rpx);
}

.action-item uni-icons {
  margin-bottom: 6rpx;
  transition: all 0.3s ease;
}

.action-item:hover uni-icons {
  transform: scale(1.1);
}

.action-text {
  font-size: 16rpx;
  color: #666;
  transition: all 0.3s ease;
}

.action-text.liked {
  color: #FF5722;
  font-weight: 600;
}

.action-item:hover .action-text {
  color: #333;
}

/* 评论列表 */
.comment-list {
  margin-top: 24rpx;
  padding-top: 24rpx;
  border-top: 1rpx solid #f0f0f0;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.comment-item {
  display: flex;
  align-items: flex-start;
  padding: 16rpx;
  background-color: #f9f9f9;
  border-radius: 12rpx;
  transition: all 0.3s ease;
}

.comment-item:hover {
  background-color: #f5f5f5;
  transform: translateX(4rpx);
}

.comment-avatar-container {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 16rpx;
  flex-shrink: 0;
  box-shadow: 0 2rpx 6rpx rgba(0, 0, 0, 0.08);
  background: linear-gradient(135deg, #f0f0f0, #e0e0e0);
}

.comment-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.comment-content {
  flex: 1;
  min-width: 0;
}

.comment-user {
  font-size: 18rpx;
  font-weight: 600;
  color: #1a1a1a;
  display: block;
  margin-bottom: 8rpx;
}

.comment-text {
  font-size: 20rpx;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
  line-height: 1.4;
  word-break: break-word;
}

.comment-time {
  font-size: 14rpx;
  color: #999;
  display: block;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.show-card {
  animation: fadeIn 0.6s ease forwards;
}

.show-card:nth-child(1) { animation-delay: 0.1s; }
.show-card:nth-child(2) { animation-delay: 0.2s; }
.show-card:nth-child(3) { animation-delay: 0.3s; }
.show-card:nth-child(4) { animation-delay: 0.4s; }
.show-card:nth-child(5) { animation-delay: 0.5s; }

/* 响应式设计 */
@media (max-width: 375px) {
  .show-image-container {
    height: 320rpx;
  }
  
  .show-card {
    padding: 24rpx 20rpx;
  }
}
</style>