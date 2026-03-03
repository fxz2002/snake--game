<template>
  <view class="container">
    <view class="header">
      <text class="title">分享风采</text>
      <text class="subtitle">分享乡村美景、美食、民俗的短视频或图文</text>
    </view>
    
    <form class="share-form">
      <!-- 分享内容 -->
      <view class="form-item">
        <text class="form-label">分享内容</text>
        <textarea class="form-textarea" placeholder="请输入分享内容，分享您的乡村故事" v-model="shareForm.content" rows="5"></textarea>
      </view>
      
      <!-- 分享图片 -->
      <view class="form-item">
        <text class="form-label">分享图片</text>
        <text class="form-desc">上传乡村美景、美食等相关图片</text>
        <view class="image-uploader">
          <view v-if="shareForm.image" class="image-preview">
            <image class="preview-image" :src="shareForm.image" mode="aspectFill"></image>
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
      
      <!-- 分享视频 -->
      <view class="form-item">
        <text class="form-label">分享视频</text>
        <text class="form-desc">上传乡村相关的短视频，时长不超过30秒</text>
        <view class="video-uploader">
          <view v-if="shareForm.video" class="video-preview">
            <video class="preview-video" :src="shareForm.video" controls></video>
            <view class="video-delete" @click="deleteVideo">
              <uni-icons type="close" color="#fff"></uni-icons>
            </view>
          </view>
          <view v-else class="video-upload" @click="chooseVideo">
            <uni-icons type="videocam" color="#999"></uni-icons>
            <text class="upload-text">添加视频</text>
          </view>
        </view>
      </view>
      
      <!-- 提交按钮 -->
      <button class="submit-btn" @click="submitShare" :loading="isSubmitting">
        {{ isSubmitting ? '提交中...' : '发布分享' }}
      </button>
    </form>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 分享表单
const shareForm = ref({
  content: '',
  image: '',
  video: ''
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
      content: '分享风采需要先登录账号',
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
      content: '分享风采需要先登录账号',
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
    cloudPath: 'show/image/' + Date.now() + '.jpg',
    success: (res) => {
      uni.hideLoading()
      shareForm.value.image = res.fileID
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
  shareForm.value.image = ''
}

// 选择视频
const chooseVideo = () => {
  uni.chooseVideo({
    sourceType: ['album', 'camera'],
    maxDuration: 30,
    camera: 'back',
    success: (res) => {
      // 上传视频到云存储
      uploadVideo(res.tempFilePath)
    },
    fail: (err) => {
      console.log('选择视频失败:', err)
    }
  })
}

// 上传视频
const uploadVideo = (tempFilePath) => {
  uni.showLoading({
    title: '上传中...'
  })
  
  uniCloud.uploadFile({
    filePath: tempFilePath,
    cloudPath: 'show/video/' + Date.now() + '.mp4',
    success: (res) => {
      uni.hideLoading()
      shareForm.value.video = res.fileID
      uni.showToast({
        title: '视频上传成功',
        icon: 'success'
      })
    },
    fail: (err) => {
      uni.hideLoading()
      console.log('上传视频失败:', err)
      uni.showToast({
        title: '视频上传失败，请重试',
        icon: 'none'
      })
    }
  })
}

// 删除视频
const deleteVideo = () => {
  shareForm.value.video = ''
}

// 提交分享
const submitShare = async () => {
  // 验证登录状态
  if (!validateLogin()) {
    return
  }
  
  // 表单验证
  if (!shareForm.value.content) {
    uni.showToast({
      title: '请输入分享内容',
      icon: 'none'
    })
    return
  }
  
  // 开始提交
  isSubmitting.value = true
  
  try {
    // 获取用户token
    const token = uni.getStorageSync('uni_id_token')
    
    // 调用云函数创建分享
    const result = await uniCloud.callFunction({
      name: 'dynamic-show',
      data: {
        action: 'createShow',
        data: shareForm.value,
        uniIdToken: token
      }
    })
    
    console.log('创建分享结果:', result)
    
    if (result.result && result.result.code === 200) {
      uni.showToast({
        title: '分享发布成功',
        icon: 'success'
      })
      
      // 2秒后返回上一页
      setTimeout(() => {
        uni.navigateBack()
      }, 2000)
    } else {
      uni.showToast({
        title: result.result?.message || '分享发布失败',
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
  color: #FF9800;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 20rpx;
  color: #666;
  display: block;
}

.share-form {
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

.form-textarea {
  width: 100%;
  padding: 20rpx;
  border: 2rpx solid #ddd;
  border-radius: 8rpx;
  font-size: 20rpx;
  color: #333;
  background-color: #f9f9f9;
  min-height: 200rpx;
}

/* 图片上传 */
.image-preview {
  position: relative;
  width: 200rpx;
  height: 200rpx;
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
  width: 200rpx;
  height: 200rpx;
  border: 2rpx dashed #ddd;
  border-radius: 8rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f9f9f9;
}

.image-upload uni-icon {
  font-size: 48rpx;
  margin-bottom: 10rpx;
}

.upload-text {
  font-size: 18rpx;
  color: #999;
}

/* 视频上传 */
.video-preview {
  position: relative;
  width: 100%;
  height: 300rpx;
  border-radius: 8rpx;
  overflow: hidden;
  background-color: #f9f9f9;
}

.preview-video {
  width: 100%;
  height: 100%;
}

.video-delete {
  position: absolute;
  top: 10rpx;
  right: 10rpx;
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
}

.video-upload {
  width: 100%;
  height: 300rpx;
  border: 2rpx dashed #ddd;
  border-radius: 8rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f9f9f9;
}

.video-upload uni-icon {
  font-size: 64rpx;
  margin-bottom: 15rpx;
}

/* 提交按钮 */
.submit-btn {
  width: 100%;
  padding: 25rpx;
  background-color: #FF9800;
  color: #fff;
  border-radius: 8rpx;
  font-size: 24rpx;
  font-weight: bold;
  margin-top: 40rpx;
}
</style>