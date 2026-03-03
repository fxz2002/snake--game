<template>
  <view class="container">
    <view class="header">
      <text class="title">上传产品</text>
      <text class="subtitle">分享您的农产品或手工艺品</text>
    </view>
    
    <form class="upload-form">
      <!-- 产品图片上传 -->
      <view class="form-section">
        <text class="section-title">产品图片</text>
        <text class="section-desc">最多上传5张图片</text>
        <view class="image-uploader">
          <view class="image-list">
            <view class="image-item" v-for="(image, index) in productImages" :key="index">
              <image class="uploaded-image" :src="image" mode="aspectFill"></image>
              <view class="image-delete" @click="deleteImage(index)">
                <uni-icons type="close" color="#fff"></uni-icons>
              </view>
            </view>
            <view class="image-upload" v-if="productImages.length < 5" @click="chooseImage">
              <uni-icons type="camera" color="#999"></uni-icons>
              <text class="upload-text">添加图片</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 产品视频上传 -->
      <view class="form-section">
        <text class="section-title">产品视频</text>
        <text class="section-desc">可选，最多上传1个视频，时长不超过30秒</text>
        <view class="video-uploader">
          <view v-if="productVideo" class="video-item">
            <video :src="productVideo" class="uploaded-video" controls></video>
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
      
      <!-- 产品信息 -->
      <view class="form-section">
        <text class="section-title">产品信息</text>
        
        <view class="form-item">
          <text class="form-label">产品名称</text>
          <input class="form-input" placeholder="请输入产品名称" v-model="productInfo.title"></input>
        </view>
        
        <view class="form-item">
          <text class="form-label">产品描述</text>
          <textarea class="form-textarea" placeholder="请详细描述产品的特点、优势等" v-model="productInfo.description" rows="4"></textarea>
        </view>
        
        <view class="form-item">
          <text class="form-label">产品价格</text>
          <input class="form-input" type="number" placeholder="请输入产品价格" v-model="productInfo.price"></input>
        </view>
        
        <view class="form-item">
          <text class="form-label">产品分类</text>
          <picker class="form-picker" :range="categories" range-key="name" v-model="categoryIndex" @change="categoryChange">
            <view class="picker-content">
              {{ categories[categoryIndex].name }}
              <uni-icons type="arrowdown" color="#999"></uni-icons>
            </view>
          </picker>
        </view>
        
        <view class="form-item">
          <text class="form-label">所属村庄</text>
          <picker class="form-picker" :range="villages" range-key="name" v-model="villageIndex" @change="villageChange">
            <view class="picker-content">
              {{ villages[villageIndex].name }}
              <uni-icons type="arrowdown" color="#999"></uni-icons>
            </view>
          </picker>
        </view>
        
        <view class="form-item">
          <text class="form-label">库存数量</text>
          <input class="form-input" type="number" placeholder="请输入库存数量" v-model="productInfo.stock"></input>
        </view>
      </view>
      
      <!-- 产品故事 -->
      <view class="form-section">
        <text class="section-title">产品故事</text>
        <text class="section-desc">分享产品的背景故事、制作过程等</text>
        <textarea class="form-textarea" placeholder="请输入产品故事" v-model="productInfo.story" rows="5"></textarea>
      </view>
      
      <!-- 提交按钮 -->
      <button class="submit-btn" @click="submitProduct">提交审核</button>
    </form>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import uniIcon from '@/uni_modules/uni-icons/components/uni-icons/uni-icons.vue'

// 产品图片
const productImages = ref([])
// 产品视频
const productVideo = ref('')
// 产品信息
const productInfo = ref({
  title: '',
  description: '',
  price: '',
  category: '',
  village: '',
  stock: '',
  story: ''
})
// 分类选项
const categories = ref([
  { id: 'fruit', name: '水果' },
  { id: 'vegetable', name: '蔬菜' },
  { id: 'grain', name: '粮油' },
  { id: 'craft', name: '工艺品' },
  { id: 'other', name: '其他' }
])
// 分类索引
const categoryIndex = ref(0)
// 村庄选项
const villages = ref([
  { id: 'village1', name: '草莓村' },
  { id: 'village2', name: '编织村' },
  { id: 'village3', name: '水稻村' },
  { id: 'village4', name: '蔬菜村' },
  { id: 'village5', name: '其他村庄' }
])
// 村庄索引
const villageIndex = ref(0)

// 页面加载时检查登录状态
onMounted(() => {
  checkLoginStatus()
})

// 检查登录状态
const checkLoginStatus = () => {
  const token = uni.getStorageSync('uni_id_token')
  if (!token) {
    uni.showModal({
      title: '登录过期',
      content: '请重新登录',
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

// 选择图片
const chooseImage = () => {
  uni.chooseImage({
    count: 5 - productImages.value.length,
    sizeType: ['original', 'compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      productImages.value = [...productImages.value, ...res.tempFilePaths]
    },
    fail: (err) => {
      console.log('选择图片失败:', err)
    }
  })
}

// 删除图片
const deleteImage = (index) => {
  productImages.value.splice(index, 1)
}

// 选择视频
const chooseVideo = () => {
  uni.chooseVideo({
    sourceType: ['album', 'camera'],
    maxDuration: 30,
    camera: 'back',
    success: (res) => {
      productVideo.value = res.tempFilePath
    },
    fail: (err) => {
      console.log('选择视频失败:', err)
    }
  })
}

// 删除视频
const deleteVideo = () => {
  productVideo.value = ''
}

// 分类选择变化
const categoryChange = (e) => {
  categoryIndex.value = e.detail.value
  productInfo.value.category = categories.value[categoryIndex.value].id
}

// 村庄选择变化
const villageChange = (e) => {
  villageIndex.value = e.detail.value
  productInfo.value.village = villages.value[villageIndex.value].id
}

// 提交产品
const submitProduct = async () => {
  // 表单验证
  if (!productInfo.value.title) {
    uni.showToast({
      title: '请输入产品名称',
      icon: 'none'
    })
    return
  }
  
  if (!productInfo.value.description) {
    uni.showToast({
      title: '请输入产品描述',
      icon: 'none'
    })
    return
  }
  
  if (!productInfo.value.price) {
    uni.showToast({
      title: '请输入产品价格',
      icon: 'none'
    })
    return
  }
  
  if (productImages.value.length === 0) {
    uni.showToast({
      title: '请至少上传1张产品图片',
      icon: 'none'
    })
    return
  }
  
  uni.showLoading({
    title: '提交中...'
  })
  
  try {
    // 获取用户token
    const token = uni.getStorageSync('uni_id_token')
    
    // 调用云函数上传产品
    const result = await uniCloud.callFunction({
      name: 'market-product',
      data: {
        action: 'createProduct',
        data: {
          name: productInfo.value.title,
          category: categories.value[categoryIndex.value].id,
          description: productInfo.value.description,
          price: parseFloat(productInfo.value.price),
          stock: parseInt(productInfo.value.stock) || 0,
          image: productImages.value,
          video: productVideo.value,
          story: productInfo.value.story,
          village: villages.value[villageIndex.value].name,
          isVillageProduct: false
        },
        uniIdToken: token
      }
    })
    
    console.log('上传产品结果:', result)
    
    if (result.result && result.result.code === 200) {
      uni.showToast({
        title: '产品上传成功',
        icon: 'success'
      })
      
      // 2秒后返回上一页
      setTimeout(() => {
        uni.navigateBack()
      }, 2000)
    } else {
      uni.showToast({
        title: result.result?.message || '产品上传失败',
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
    uni.hideLoading()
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
  color: #FFC107;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 20rpx;
  color: #666;
  display: block;
}

.upload-form {
  background-color: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.form-section {
  margin-bottom: 40rpx;
}

.section-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.section-desc {
  font-size: 18rpx;
  color: #999;
  display: block;
  margin-bottom: 20rpx;
}

/* 图片上传 */
.image-uploader {
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 15rpx;
}

.image-item {
  position: relative;
  width: 150rpx;
  height: 150rpx;
  border-radius: 8rpx;
  overflow: hidden;
}

.uploaded-image {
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

/* 视频上传 */
.video-uploader {
}

.video-item {
  position: relative;
  width: 100%;
  height: 300rpx;
  border-radius: 8rpx;
  overflow: hidden;
  background-color: #f9f9f9;
}

.uploaded-video {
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
  font-size: 48rpx;
  margin-bottom: 15rpx;
}

/* 表单项目 */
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

/* 提交按钮 */
.submit-btn {
  width: 100%;
  padding: 25rpx;
  background-color: #FFC107;
  color: #fff;
  border-radius: 8rpx;
  font-size: 24rpx;
  font-weight: bold;
  margin-top: 40rpx;
}
</style>