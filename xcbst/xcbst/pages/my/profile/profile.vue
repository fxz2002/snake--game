<template>
  <view class="container">
    <view class="header">
      <view class="header-left" @click="goBack">
        <uni-icons type="left" size="28" color="#333"></uni-icons>
      </view>
      <text class="header-title">个人信息</text>
      <view class="header-right"></view>
    </view>
    
    <view class="profile-section">
      <!-- 头像编辑 -->
      <view class="avatar-section">
        <view class="avatar-container">
          <image class="user-avatar" :src="userForm.avatar || '/static/userImg/user.png'" mode="aspectFill"></image>
          <view class="avatar-edit-btn" @click="chooseImage">
            <uni-icons type="camera" size="20" color="#fff"></uni-icons>
          </view>
        </view>
        <text class="avatar-tip">点击更换头像</text>
      </view>
      
      <!-- 个人信息表单 -->
      <view class="form-section">
        <view class="form-item">
          <text class="form-label">昵称</text>
          <input class="form-input" v-model="userForm.nickname" placeholder="请输入昵称" maxlength="20" />
        </view>
        
        <view class="form-item">
          <text class="form-label">手机号</text>
          <text class="form-value">{{ userForm.mobile || '未设置' }}</text>
          <text class="form-tip">不可修改</text>
        </view>
        
        <view class="form-item">
          <text class="form-label">邮箱</text>
          <input class="form-input" v-model="userForm.email" placeholder="请输入邮箱" type="email" maxlength="50" />
        </view>
        
        <view class="form-item">
          <text class="form-label">注册时间</text>
          <text class="form-value">{{ formatTime(userInfo.registerTime) }}</text>
        </view>
        
        <view class="form-item">
          <text class="form-label">最后登录</text>
          <text class="form-value">{{ formatTime(userInfo.lastLoginTime) }}</text>
        </view>
      </view>
      
      <!-- 保存按钮 -->
      <button class="save-btn" @click="saveProfile" :loading="isSaving">保存修改</button>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import uniIcon from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'

const userForm = ref({
  nickname: '',
  avatar: '',
  mobile: '',
  email: ''
})

const userInfo = ref({
  registerTime: '',
  lastLoginTime: ''
})

const isSaving = ref(false)

// 返回上一页
const goBack = () => {
  uni.navigateBack()
}

// 格式化时间
const formatTime = (timestamp) => {
  if (!timestamp) return '未知'
  const date = new Date(timestamp)
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: async (res) => {
      // 这里可以上传图片到云存储，为了简化示例，直接使用本地路径
      userForm.value.avatar = res.tempFilePaths[0]
    },
    fail: (err) => {
      console.error('选择图片失败:', err)
    }
  })
}

// 加载用户信息
const loadUserInfo = async () => {
  try {
    const uid = uni.getStorageSync('uid')
    if (!uid) {
      uni.showToast({
        title: '请先登录',
        icon: 'none'
      })
      setTimeout(() => {
        uni.navigateBack()
      }, 1000)
      return
    }
    
    const result = await uniCloud.callFunction({
      name: 'user-login',
      data: {
        action: 'getUserInfo',
        data: {
          uid
        }
      }
    })
    
    if (result.result.code === 200) {
      const userData = result.result.data
      userForm.value = {
        nickname: userData.nickname || '',
        avatar: userData.avatar || '',
        mobile: userData.mobile || '',
        email: userData.email || ''
      }
      
      // 从本地存储获取完整用户信息
      const userInfoFromStorage = uni.getStorageSync('userInfo')
      if (userInfoFromStorage) {
        userInfo.value = {
          registerTime: userInfoFromStorage.registerTime || '',
          lastLoginTime: userInfoFromStorage.lastLoginTime || ''
        }
      }
    } else {
      uni.showToast({
        title: '获取用户信息失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('加载用户信息失败:', error)
    uni.showToast({
      title: '网络错误',
      icon: 'none'
    })
  }
}

// 保存个人信息
const saveProfile = async () => {
  if (!userForm.value.nickname) {
    uni.showToast({
      title: '请输入昵称',
      icon: 'none'
    })
    return
  }
  
  isSaving.value = true
  
  try {
    const uid = uni.getStorageSync('uid')
    const result = await uniCloud.callFunction({
      name: 'user-login',
      data: {
        action: 'updateUserInfo',
        data: {
          uid,
          nickname: userForm.value.nickname,
          avatar: userForm.value.avatar,
          email: userForm.value.email
        }
      }
    })
    
    if (result.result.code === 200) {
      // 更新本地存储
      const updatedUserInfo = result.result.data
      const userInfoFromStorage = uni.getStorageSync('userInfo')
      const newUserInfo = {
        ...userInfoFromStorage,
        ...updatedUserInfo
      }
      uni.setStorageSync('userInfo', newUserInfo)
      
      // 触发登录成功事件，更新个人中心页面
      uni.$emit('loginSuccess')
      
      uni.showToast({
        title: '保存成功',
        icon: 'success'
      })
      
      // 延迟返回，让用户看到成功提示
      setTimeout(() => {
        uni.navigateBack()
      }, 1000)
    } else {
      uni.showToast({
        title: result.result.message || '保存失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('保存个人信息失败:', error)
    uni.showToast({
      title: '网络错误',
      icon: 'none'
    })
  } finally {
    isSaving.value = false
  }
}

// 页面加载时获取用户信息
onMounted(() => {
  loadUserInfo()
})
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

/* 头部 */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 30rpx;
  background-color: #fff;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-left,
.header-right {
  width: 80rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}

/* 个人信息部分 */
.profile-section {
  padding: 40rpx 30rpx;
}

/* 头像部分 */
.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 60rpx;
}

.avatar-container {
  position: relative;
  margin-bottom: 20rpx;
}

.user-avatar {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  border: 4rpx solid #fff;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

.avatar-edit-btn {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 50rpx;
  height: 50rpx;
  background-color: #4CAF50;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3rpx solid #fff;
}

.avatar-tip {
  font-size: 24rpx;
  color: #666;
}

/* 表单部分 */
.form-section {
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 40rpx;
}

.form-item {
  display: flex;
  align-items: center;
  padding: 25rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.form-item:last-child {
  border-bottom: none;
}

.form-label {
  width: 180rpx;
  font-size: 28rpx;
  color: #333;
}

.form-input {
  flex: 1;
  font-size: 28rpx;
  color: #333;
  text-align: right;
}

.form-value {
  flex: 1;
  font-size: 28rpx;
  color: #666;
  text-align: right;
}

.form-tip {
  font-size: 24rpx;
  color: #999;
  margin-left: 20rpx;
}

/* 保存按钮 */
.save-btn {
  width: 100%;
  height: 90rpx;
  background-color: #4CAF50;
  color: #fff;
  font-size: 32rpx;
  font-weight: 600;
  border-radius: 45rpx;
  margin-top: 20rpx;
}

.save-btn::after {
  border-radius: 45rpx;
}
</style>