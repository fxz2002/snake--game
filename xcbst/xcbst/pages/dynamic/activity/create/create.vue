<template>
  <view class="container">
    <view class="header">
      <text class="title">发布活动</text>
      <text class="subtitle">分享乡村文化活动、志愿劳动等信息</text>
    </view>
    
    <form class="create-form">
      <!-- 活动标题 -->
      <view class="form-item">
        <text class="form-label">活动标题</text>
        <input class="form-input" placeholder="请输入活动标题" v-model="activityForm.title"></input>
      </view>
      
      <!-- 活动描述 -->
      <view class="form-item">
        <text class="form-label">活动描述</text>
        <textarea class="form-textarea" placeholder="请详细描述活动内容、目的等" v-model="activityForm.description" rows="4"></textarea>
      </view>
      
      <!-- 活动时间 -->
      <view class="form-item">
        <text class="form-label">活动时间</text>
        <picker class="form-picker" mode="datetime" fields="day-minute" v-model="activityForm.date" @change="dateChange">
          <view class="picker-content">
            {{ activityForm.date || '请选择活动时间' }}
            <uni-icons type="arrowdown" color="#999"></uni-icons>
          </view>
        </picker>
      </view>
      
      <!-- 活动地点 -->
      <view class="form-item">
        <text class="form-label">活动地点</text>
        <input class="form-input" placeholder="请输入活动地点" v-model="activityForm.location"></input>
      </view>
      
      <!-- 活动图片 -->
      <view class="form-item">
        <text class="form-label">活动图片</text>
        <text class="form-desc">上传活动相关图片，提高吸引力</text>
        <view class="image-uploader">
          <view v-if="activityForm.image" class="image-preview">
            <image class="preview-image" :src="activityForm.image" mode="aspectFill"></image>
            <view class="image-delete" @click="deleteImage">
              <uni-icons type="close" color="#fff"></uni-icons>
            </view>
          </view>
          <view v-else class="image-upload" @click="chooseImage">
            <uni-icons type="camera" color="#999"></uni-icons>
            <text class="upload-text">添加图片</text>
          </view>
        </view>
      </view>
      
      <!-- 提交按钮 -->
      <button class="submit-btn" @click="submitActivity" :loading="isSubmitting">
        {{ isSubmitting ? '提交中...' : '发布活动' }}
      </button>
    </form>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 活动表单
const activityForm = ref({
  title: '',
  description: '',
  date: '',
  location: '',
  image: ''
})

// 提交状态
const isSubmitting = ref(false)

// 页面加载时检查登录状态
onMounted(() => {
  checkLoginStatus()
})

// 检查登录状态
const checkLoginStatus = () => {
  const token = uni.getStorageSync('uni_id_token')
  if (!token) {
    uni.showModal({
      title: '需要登录',
      content: '发布活动需要先登录账号',
      success: (res) => {
        if (res.confirm) {
          uni.navigateTo({
            url: '/uni_modules/uni-id-pages/pages/login/login-withoutpwd'
          })
        } else {
          uni.navigateBack()
        }
      }
    })
  }
}

// 验证登录状态（用于提交前检查）
const validateLogin = () => {
  const token = uni.getStorageSync('uni_id_token')
  if (!token) {
    uni.showModal({
      title: '需要登录',
      content: '发布活动需要先登录账号',
      success: (res) => {
        if (res.confirm) {
          uni.navigateTo({
            url: '/uni_modules/uni-id-pages/pages/login/login-withoutpwd'
          })
        }
      }
    })
    return false
  }
  return true
}

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['original', 'compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      // 上传图片到云存储
      uploadImage(res.tempFilePaths[0])
    },
    fail: (err) => {
      console.log('选择图片失败:', err)
    }
  })
}

// 上传图片
const uploadImage = (tempFilePath) => {
  uni.showLoading({
    title: '上传中...'
  })
  
  uniCloud.uploadFile({
    filePath: tempFilePath,
    cloudPath: 'activity/' + Date.now() + '.jpg',
    success: (res) => {
      uni.hideLoading()
      activityForm.value.image = res.fileID
      uni.showToast({
        title: '图片上传成功',
        icon: 'success'
      })
    },
    fail: (err) => {
      uni.hideLoading()
      console.log('上传图片失败:', err)
      uni.showToast({
        title: '图片上传失败，请重试',
        icon: 'none'
      })
    }
  })
}

// 删除图片
const deleteImage = () => {
  activityForm.value.image = ''
}

// 日期选择变化
const dateChange = (e) => {
  activityForm.value.date = e.detail.value
}

// 提交活动
const submitActivity = async () => {
  // 验证登录状态
  if (!validateLogin()) {
    return
  }
  
  // 表单验证
  if (!activityForm.value.title) {
    uni.showToast({
      title: '请输入活动标题',
      icon: 'none'
    })
    return
  }
  
  if (!activityForm.value.description) {
    uni.showToast({
      title: '请输入活动描述',
      icon: 'none'
    })
    return
  }
  
  if (!activityForm.value.date) {
    uni.showToast({
      title: '请选择活动时间',
      icon: 'none'
    })
    return
  }
  
  if (!activityForm.value.location) {
    uni.showToast({
      title: '请输入活动地点',
      icon: 'none'
    })
    return
  }
  
  // 开始提交
  isSubmitting.value = true
  
  try {
    // 获取用户token
    const token = uni.getStorageSync('uni_id_token')
    
    // 调用云函数创建活动
    const result = await uniCloud.callFunction({
      name: 'dynamic-activity',
      data: {
        action: 'createActivity',
        data: activityForm.value,
        uniIdToken: token
      }
    })
    
    console.log('创建活动结果:', result)
    
    if (result.result && result.result.code === 200) {
      uni.showToast({
        title: '活动发布成功',
        icon: 'success'
      })
      
      // 2秒后返回上一页
      setTimeout(() => {
        uni.navigateBack()
      }, 2000)
    } else {
      uni.showToast({
        title: result.result?.message || '活动发布失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('调用云函数失败:', error)
    uni.showToast({
      title: '网络错误，请重试',
      icon: 'none'
    })
  } finally {
    isSubmitting.value = false
  }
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
  color: #FF5722;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 20rpx;
  color: #666;
  display: block;
}

.create-form {
  background-color: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.form-item {
  margin-bottom: 30rpx;
}

.form-label {
  font-size: 20rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.form-desc {
  font-size: 16rpx;
  color: #999;
  display: block;
  margin-bottom: 15rpx;
}

.form-input {
  width: 100%;
  padding: 20rpx;
  border: 2rpx solid #ddd;
  border-radius: 8rpx;
  font-size: 20rpx;
  color: #333;
  background-color: #f9f9f9;
}

.form-textarea {
  width: 100%;
  padding: 20rpx;
  border: 2rpx solid #ddd;
  border-radius: 8rpx;
  font-size: 20rpx;
  color: #333;
  background-color: #f9f9f9;
  min-height: 150rpx;
}

.form-picker {
  width: 100%;
  padding: 20rpx;
  border: 2rpx solid #ddd;
  border-radius: 8rpx;
  background-color: #f9f9f9;
}

.picker-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 20rpx;
  color: #333;
}

/* 图片上传 */
.image-preview {
  position: relative;
  width: 150rpx;
  height: 150rpx;
  border-radius: 8rpx;
  overflow: hidden;
}

.preview-image {
  width: 100%;
  height: 100%;
}

.image-delete {
  position: absolute;
  top: 5rpx;
  right: 5rpx;
  width: 30rpx;
  height: 30rpx;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-upload {
  width: 150rpx;
  height: 150rpx;
  border: 2rpx dashed #ddd;
  border-radius: 8rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f9f9f9;
}

.image-upload uni-icon {
  font-size: 36rpx;
  margin-bottom: 10rpx;
}

.upload-text {
  font-size: 18rpx;
  color: #999;
}

/* 提交按钮 */
.submit-btn {
  width: 100%;
  padding: 25rpx;
  background-color: #FF5722;
  color: #fff;
  border-radius: 8rpx;
  font-size: 24rpx;
  font-weight: bold;
  margin-top: 40rpx;
}
</style>