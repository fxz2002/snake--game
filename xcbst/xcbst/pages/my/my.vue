<template>
  <view class="container">
    <!-- 未登录状态 -->
    <view class="login-section" v-if="!isLoggedIn">
      <image class="login-bg" src="/static/backgrounds/login_bg.png" mode="aspectFill"></image>
      <view class="login-content">
        <view class="avatar-container">
          <image class="default-avatar" src="/static/userImg/user.png" mode="aspectFill"></image>
        </view>
        <text class="login-title">登录/注册</text>
        <text class="login-desc">登录后享受更多服务</text>
        <button class="login-btn" @click="showLoginModal">立即登录</button>
      </view>
    </view>
    
    <!-- 已登录状态 -->
    <view class="profile-section" v-else>
      <image class="profile-bg" src="/static/backgrounds/profile_bg.png" mode="aspectFill"></image>
      <view class="profile-content">
        <view class="avatar-container">
          <image class="user-avatar" :src="userInfo.avatar || '/static/userImg/user.png'" mode="aspectFill"></image>
        </view>
        <view class="user-info">
          <text class="user-name">{{ userInfo.nickname || '用户' }}</text>
          <text class="user-phone">{{ userInfo.phone || '' }}</text>
        </view>
        <view class="user-stats">
          <view class="stat-item">
            <text class="stat-value">0</text>
            <text class="stat-label">发布</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item">
            <text class="stat-value">0</text>
            <text class="stat-label">收藏</text>
          </view>
          <view class="stat-divider"></view>
          <view class="stat-item">
            <text class="stat-value">0</text>
            <text class="stat-label">获赞</text>
          </view>
        </view>
      </view>
    </view>
    
    <!-- 功能菜单 -->
    <view class="menu-section">
      <view class="menu-group">
        <view class="menu-item" @click="goToProfile" hover-class="menu-item-hover">
          <view class="menu-icon menu-icon-person">
            <uni-icons type="person" size="26" color="#4CAF50"></uni-icons>
          </view>
          <text class="menu-text">个人信息</text>
          <uni-icons type="arrowright" size="20" color="#999"></uni-icons>
        </view>
        
        <view class="menu-item" @click="goToMyPosts" hover-class="menu-item-hover">
          <view class="menu-icon menu-icon-compose">
            <uni-icons type="compose" size="26" color="#2196F3"></uni-icons>
          </view>
          <text class="menu-text">我的发布</text>
          <uni-icons type="arrowright" size="20" color="#999"></uni-icons>
        </view>
        
        <view class="menu-item" @click="goToMyCollections" hover-class="menu-item-hover">
          <view class="menu-icon menu-icon-star">
            <uni-icons type="star" size="26" color="#FFC107"></uni-icons>
          </view>
          <text class="menu-text">我的收藏</text>
          <uni-icons type="arrowright" size="20" color="#999"></uni-icons>
        </view>
        
        <view class="menu-item" @click="goToMessages" hover-class="menu-item-hover">
          <view class="menu-icon menu-icon-chat">
            <uni-icons type="chatboxes" size="26" color="#FF9800"></uni-icons>
          </view>
          <text class="menu-text">消息通知</text>
          <uni-icons type="arrowright" size="20" color="#999"></uni-icons>
        </view>
      </view>
      
      <view class="menu-group">
        <view class="menu-item" @click="goToSettings" hover-class="menu-item-hover">
          <view class="menu-icon menu-icon-gear">
            <uni-icons type="gear" size="26" color="#673AB7"></uni-icons>
          </view>
          <text class="menu-text">设置</text>
          <uni-icons type="arrowright" size="20" color="#999"></uni-icons>
        </view>
        
        <view class="menu-item" @click="goToAbout" hover-class="menu-item-hover">
          <view class="menu-icon menu-icon-info">
            <uni-icons type="information" size="26" color="#9C27B0"></uni-icons>
          </view>
          <text class="menu-text">关于我们</text>
          <uni-icons type="arrowright" size="20" color="#999"></uni-icons>
        </view>
        
        <view class="menu-item" @click="goToFeedback" hover-class="menu-item-hover">
          <view class="menu-icon menu-icon-feedback">
            <uni-icons type="chatbubble" size="26" color="#F44336"></uni-icons>
          </view>
          <text class="menu-text">意见反馈</text>
          <uni-icons type="arrowright" size="20" color="#999"></uni-icons>
        </view>
      </view>
      
      <button class="logout-btn" v-if="isLoggedIn" @click="logout">退出登录</button>
    </view>
    
    <!-- 登录模态框 -->
    <uni-popup ref="loginPopup" type="center">
      <view class="login-modal">
        <view class="modal-header">
          <text class="modal-title">{{ isRegister ? '注册' : '登录' }}</text>
          <text class="modal-close" @click="closeLoginModal">×</text>
        </view>
        <view class="modal-body">
          <view class="form-item">
            <text class="form-label">手机号</text>
            <input class="form-input" v-model="loginForm.mobile" placeholder="请输入手机号" type="number" maxlength="11" />
          </view>
          <view class="form-item">
            <text class="form-label">密码</text>
            <input class="form-input" v-model="loginForm.password" placeholder="请输入密码" type="password" />
          </view>
          <view class="form-item" v-if="isRegister">
            <text class="form-label">昵称</text>
            <input class="form-input" v-model="loginForm.nickname" placeholder="请输入昵称" />
          </view>
          <button class="modal-btn" @click="handleLoginOrRegister">{{ isRegister ? '注册' : '登录' }}</button>
          <text class="modal-switch" @click="toggleMode">{{ isRegister ? '已有账号？立即登录' : '没有账号？立即注册' }}</text>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import uniIcon from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'
import uniPopup from '@/uni_modules/uni-popup/components/uni-popup/uni-popup.vue'

const isLoggedIn = ref(false)
const userInfo = ref({
  nickname: '',
  avatar: '',
  phone: ''
})

// 登录表单
const loginPopup = ref(null)
const isRegister = ref(false)
const loginForm = ref({
  mobile: '',
  password: '',
  nickname: ''
})

// 检查登录状态
const checkLoginStatus = () => {
  try {
    // 从本地存储获取用户信息
    const userInfoFromStorage = uni.getStorageSync('userInfo')
    if (userInfoFromStorage && Object.keys(userInfoFromStorage).length > 0) {
      isLoggedIn.value = true
      userInfo.value = {
        nickname: userInfoFromStorage.nickname || '用户',
        avatar: userInfoFromStorage.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20colorful%20simple%20style&image_size=square',
        phone: userInfoFromStorage.mobile ? userInfoFromStorage.mobile.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') : ''
      }
      console.log('用户信息:', userInfoFromStorage)
    } else {
      isLoggedIn.value = false
      userInfo.value = {
        nickname: '',
        avatar: '',
        phone: ''
      }
      console.log('用户未登录')
    }
  } catch (error) {
    console.error('检查登录状态失败:', error)
    isLoggedIn.value = false
    userInfo.value = {
      nickname: '',
      avatar: '',
      phone: ''
    }
  }
}

// 显示登录模态框
const showLoginModal = () => {
  isRegister.value = false
  loginForm.value = {
    mobile: '',
    password: '',
    nickname: ''
  }
  loginPopup.value.open()
}

// 关闭登录模态框
const closeLoginModal = () => {
  loginPopup.value.close()
}

// 切换登录/注册模式
const toggleMode = () => {
  isRegister.value = !isRegister.value
}

// 处理登录或注册
const handleLoginOrRegister = async () => {
  if (!loginForm.value.mobile || !loginForm.value.password) {
    uni.showToast({
      title: '请输入手机号和密码',
      icon: 'none'
    })
    return
  }
  
  if (isRegister.value && !loginForm.value.nickname) {
    uni.showToast({
      title: '请输入昵称',
      icon: 'none'
    })
    return
  }
  
  try {
    const result = await uniCloud.callFunction({
      name: 'user-login',
      data: {
        action: isRegister.value ? 'register' : 'login',
        data: loginForm.value
      }
    })
    
    if (result.result.code === 200) {
      // 登录或注册成功
      uni.setStorageSync('userInfo', result.result.data)
      uni.setStorageSync('uid', result.result.data.uid)
      
      // 更新本地状态
      isLoggedIn.value = true
      userInfo.value = {
        nickname: result.result.data.nickname || '用户',
        avatar: result.result.data.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20colorful%20simple%20style&image_size=square',
        phone: result.result.data.mobile ? result.result.data.mobile.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') : ''
      }
      
      // 关闭模态框
      closeLoginModal()
      
      // 显示成功提示
      uni.showToast({
        title: isRegister.value ? '注册成功' : '登录成功',
        icon: 'success'
      })
      
      // 触发登录成功事件
      uni.$emit('loginSuccess')
    } else {
      // 登录或注册失败
      uni.showToast({
        title: result.result.message || '操作失败',
        icon: 'none'
      })
    }
  } catch (error) {
    console.error('登录或注册失败:', error)
    uni.showToast({
      title: '网络错误，请重试',
      icon: 'none'
    })
  }
}

// 退出登录
const logout = () => {
  // 清除本地存储的用户信息
  uni.removeStorageSync('userInfo')
  uni.removeStorageSync('uid')
  
  // 更新本地状态
  isLoggedIn.value = false
  userInfo.value = {
    nickname: '',
    avatar: '',
    phone: ''
  }
  
  // 触发退出登录事件
  uni.$emit('logoutSuccess')
  
  // 显示退出登录成功提示
  uni.showToast({
    title: '已退出登录',
    icon: 'success'
  })
}

// 跳转到个人信息页面
const goToProfile = () => {
  if (!isLoggedIn.value) {
    showLoginModal()
    return
  }
  uni.navigateTo({
    url: '/pages/my/profile/profile'
  })
}

// 跳转到我的发布页面
const goToMyPosts = () => {
  if (!isLoggedIn.value) {
    showLoginModal()
    return
  }
  uni.showToast({
    title: '我的发布功能开发中',
    icon: 'none'
  })
}

// 跳转到我的收藏页面
const goToMyCollections = () => {
  if (!isLoggedIn.value) {
    showLoginModal()
    return
  }
  uni.showToast({
    title: '我的收藏功能开发中',
    icon: 'none'
  })
}

// 跳转到消息通知页面
const goToMessages = () => {
  if (!isLoggedIn.value) {
    showLoginModal()
    return
  }
  uni.showToast({
    title: '消息通知功能开发中',
    icon: 'none'
  })
}

// 跳转到设置页面
const goToSettings = () => {
  uni.showToast({
    title: '设置功能开发中',
    icon: 'none'
  })
}

// 跳转到关于我们页面
const goToAbout = () => {
  uni.showToast({
    title: '关于我们功能开发中',
    icon: 'none'
  })
}

// 跳转到意见反馈页面
const goToFeedback = () => {
  uni.showToast({
    title: '意见反馈功能开发中',
    icon: 'none'
  })
}

// 页面加载时检查登录状态
onMounted(() => {
  checkLoginStatus()
  // 监听登录状态变化（通用登录成功事件）
  uni.$on('loginSuccess', () => {
    checkLoginStatus()
  })
})
</script>

<style scoped>
.container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

/* 未登录状态 */
.login-section {
  position: relative;
  height: 400rpx;
  margin-bottom: 30rpx;
  animation: fadeInUp 0.6s ease-out;
}

.login-bg {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 0 0 24rpx 24rpx;
  overflow: hidden;
}

.login-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
  background: rgba(255, 255, 255, 0.95);
  padding: 40rpx 60rpx;
  border-radius: 20rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10rpx);
}

.default-avatar {
  width: 150rpx;
  height: 150rpx;
  border-radius: 50%;
  margin-bottom: 20rpx;
  border: 4rpx solid #4CAF50;
  box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.3);
  transition: transform 0.3s ease;
}

.default-avatar:hover {
  transform: scale(1.05);
}

.login-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.login-desc {
  font-size: 20rpx;
  color: #666;
  margin-bottom: 30rpx;
}

.login-btn {
  padding: 18rpx 70rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  color: #fff;
  border-radius: 25rpx;
  font-size: 22rpx;
  font-weight: 600;
  box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.3);
  transition: all 0.3s ease;
}

.login-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 6rpx 16rpx rgba(76, 175, 80, 0.4);
}

/* 已登录状态 */
.profile-section {
  position: relative;
  height: 400rpx;
  margin-bottom: 30rpx;
  animation: fadeInUp 0.6s ease-out;
}

.profile-bg {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  border-radius: 0 0 24rpx 24rpx;
  overflow: hidden;
}

.profile-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 1;
  background: rgba(255, 255, 255, 0.95);
  padding: 40rpx 60rpx;
  border-radius: 20rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10rpx);
}

.user-avatar {
  width: 150rpx;
  height: 150rpx;
  border-radius: 50%;
  margin-bottom: 20rpx;
  border: 4rpx solid #4CAF50;
  box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.3);
  transition: transform 0.3s ease;
}

.user-avatar:hover {
  transform: scale(1.05);
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20rpx;
}

.user-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 10rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.user-phone {
  font-size: 20rpx;
  color: #666;
}

.user-stats {
  display: flex;
  justify-content: space-around;
  width: 100%;
  margin-top: 20rpx;
  padding-top: 20rpx;
  border-top: 1rpx solid #f0f0f0;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 28rpx;
  font-weight: bold;
  color: #4CAF50;
  margin-bottom: 5rpx;
}

.stat-label {
  font-size: 18rpx;
  color: #666;
}

.stat-divider {
  width: 1rpx;
  background-color: #f0f0f0;
  height: 40rpx;
}

/* 功能菜单 */
.menu-section {
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  margin: 0 20rpx 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.menu-group {
  border-bottom: 1rpx solid #f0f0f0;
}

.menu-group:last-child {
  border-bottom: none;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 25rpx;
  border-bottom: 1rpx solid #f0f0f0;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.menu-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 4rpx;
  height: 100%;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  transform: scaleY(0);
  transition: transform 0.3s ease;
}

.menu-item:hover {
  background-color: #f8f9fa;
  padding-left: 35rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.menu-item:hover::before {
  transform: scaleY(1);
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  margin-right: 20rpx;
  width: 50rpx;
  height: 50rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12rpx;
  background-color: #f8f9fa;
}

.menu-icon-person {
  background: linear-gradient(135deg, #E3F2FD, #BBDEFB);
}

.menu-icon-compose {
  background: linear-gradient(135deg, #E8F5E8, #C8E6C9);
}

.menu-icon-star {
  background: linear-gradient(135deg, #FFF8E1, #FFECB3);
}

.menu-icon-chat {
  background: linear-gradient(135deg, #FFF3E0, #FFE0B2);
}

.menu-icon-gear {
  background: linear-gradient(135deg, #F3E5F5, #E1BEE7);
}

.menu-icon-info {
  background: linear-gradient(135deg, #E0F7FA, #B2EBF2);
}

.menu-icon-feedback {
  background: linear-gradient(135deg, #FFEBEE, #FFCDD2);
}

.menu-text {
  flex: 1;
  font-size: 22rpx;
  color: #333;
  font-weight: 500;
}

.menu-item-hover {
  background-color: #f8f9fa;
}

.logout-btn {
  width: calc(100% - 40rpx);
  margin: 0 20rpx 30rpx;
  padding: 20rpx;
  background-color: #fff;
  color: #FF5722;
  border-radius: 12rpx;
  font-size: 22rpx;
  font-weight: 600;
  border: 1rpx solid #FF5722;
  transition: all 0.3s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

.logout-btn:hover {
  background-color: #FF5722;
  color: #fff;
  transform: translateY(-2rpx);
  box-shadow: 0 4rpx 12rpx rgba(255, 87, 34, 0.3);
}

/* 登录模态框 */
.login-modal {
  width: 80%;
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 8rpx 40rpx rgba(0, 0, 0, 0.15);
  animation: fadeInUp 0.4s ease-out;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25rpx;
  border-bottom: 1rpx solid #f0f0f0;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
}

.modal-title {
  font-size: 24rpx;
  font-weight: bold;
  color: #fff;
}

.modal-close {
  font-size: 32rpx;
  color: #fff;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.modal-close:hover {
  transform: rotate(90deg);
}

.modal-body {
  padding: 35rpx 25rpx;
}

.form-item {
  margin-bottom: 30rpx;
}

.form-label {
  display: block;
  font-size: 20rpx;
  color: #666;
  margin-bottom: 10rpx;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 20rpx;
  border: 1rpx solid #ddd;
  border-radius: 12rpx;
  font-size: 20rpx;
  transition: all 0.3s ease;
  box-shadow: inset 0 2rpx 4rpx rgba(0, 0, 0, 0.05);
}

.form-input:focus {
  border-color: #4CAF50;
  box-shadow: 0 0 0 4rpx rgba(76, 175, 80, 0.1);
  outline: none;
}

.modal-btn {
  width: 100%;
  padding: 20rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  color: #fff;
  border-radius: 12rpx;
  font-size: 22rpx;
  font-weight: 600;
  margin-top: 20rpx;
  margin-bottom: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.3);
  transition: all 0.3s ease;
}

.modal-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 6rpx 16rpx rgba(76, 175, 80, 0.4);
}

.modal-switch {
  display: block;
  text-align: center;
  font-size: 20rpx;
  color: #4CAF50;
  cursor: pointer;
  transition: color 0.3s ease;
}

.modal-switch:hover {
  color: #2E7D32;
  text-decoration: underline;
}

/* 动画效果 */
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
  .login-content,
  .profile-content {
    padding: 30rpx 40rpx;
  }
  
  .default-avatar,
  .user-avatar {
    width: 120rpx;
    height: 120rpx;
  }
  
  .login-title,
  .user-name {
    font-size: 28rpx;
  }
}
</style>