<template>
  <view class="container">
    <view class="header">
      <text class="title">农技问答</text>
      <text class="subtitle">遇到种植问题？拍照上传，专家为您解答</text>
    </view>
    
    <view class="upload-section">
      <view class="upload-btn" @click="uploadImage" hover-class="upload-btn-hover">
        <image src="/static/icons/camera_icon.png" mode="aspectFill"></image>
        <text class="upload-text">拍照上传问题</text>
      </view>
    </view>
    
    <view class="question-form">
      <view class="form-item">
        <text class="label">问题描述</text>
        <textarea class="textarea" placeholder="请详细描述您遇到的问题..." v-model="question.description"></textarea>
      </view>
      <view class="form-item">
        <text class="label">作物类型</text>
        <picker class="picker" :range="cropTypes" @change="bindCropChange">
          <view class="picker-text">{{ question.crop || '请选择作物类型' }}</view>
        </picker>
      </view>
      <button class="submit-btn" @click="submitQuestion">提交问题</button>
    </view>
    
    <view class="history-section">
      <text class="section-title">历史问答</text>
      <view class="question-list">
        <view class="question-item" v-for="(item, index) in questionList" :key="index" hover-class="question-item-hover">
          <view class="question-header">
            <text class="question-title">{{ item.title }}</text>
            <text class="question-time">{{ item.time }}</text>
          </view>
          <text class="question-content">{{ item.content }}</text>
          <view class="answer-section" v-if="item.answer">
            <text class="answer-label">专家回答：</text>
            <text class="answer-content">{{ item.answer }}</text>
          </view>
          <view class="answer-section" v-else>
            <text class="no-answer">等待专家回答...</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const question = ref({
  description: '',
  crop: ''
})

const cropTypes = ['水稻', '小麦', '玉米', '蔬菜', '水果', '花卉', '其他']

const questionList = ref([
  {
    title: '水稻叶斑病怎么办？',
    time: '2026-02-04',
    content: '我的水稻叶子上出现了褐色斑点，不知道是什么病，应该怎么防治？',
    answer: '这可能是水稻叶斑病，建议使用多菌灵或甲基托布津进行喷雾防治，同时注意田间通风透光。'
  },
  {
    title: '番茄落花落果',
    time: '2026-02-03',
    content: '我的番茄最近落花落果很严重，是什么原因导致的？',
    answer: '番茄落花落果可能是由于温度过高或过低、光照不足、营养不良等原因导致的。建议控制好温度，增加光照，合理施肥。'
  }
])

const uploadImage = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['camera', 'album'],
    success: (res) => {
      uni.showToast({
        title: '图片上传成功',
        icon: 'success'
      })
    }
  })
}

const bindCropChange = (e) => {
  question.value.crop = cropTypes[e.detail.value]
}

const submitQuestion = () => {
  if (!question.value.description) {
    uni.showToast({
      title: '请描述您的问题',
      icon: 'none'
    })
    return
  }
  
  uni.showToast({
    title: '问题提交成功，等待专家回答',
    icon: 'success'
  })
  
  // 重置表单
  question.value = {
    description: '',
    crop: ''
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
  padding-top: 40rpx;
  animation: fadeInDown 0.6s ease-out;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
  color: #4CAF50;
  display: block;
  margin-bottom: 15rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2rpx 8rpx rgba(76, 175, 80, 0.3);
}

.subtitle {
  font-size: 22rpx;
  color: #666;
  display: block;
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.upload-section {
  display: flex;
  justify-content: center;
  margin-bottom: 40rpx;
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

.upload-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50rpx 60rpx;
  background-color: #fff;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.upload-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(76, 175, 80, 0.1), transparent);
  transition: left 0.6s ease;
}

.upload-btn:hover::before {
  left: 100%;
}

.upload-btn:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 32rpx rgba(76, 175, 80, 0.2);
}

.upload-btn-hover {
  background-color: #f8f9fa;
}

.upload-btn image {
  width: 120rpx;
  height: 120rpx;
  margin-bottom: 20rpx;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.2);
  transition: transform 0.3s ease;
}

.upload-btn:hover image {
  transform: scale(1.1);
}

.upload-text {
  font-size: 24rpx;
  color: #4CAF50;
  font-weight: 600;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.question-form {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

.form-item {
  margin-bottom: 35rpx;
}

.label {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 15rpx;
  position: relative;
  padding-left: 12rpx;
}

.label::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4rpx;
  height: 20rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  border-radius: 2rpx;
}

.textarea {
  width: 100%;
  height: 220rpx;
  padding: 25rpx;
  border: 1rpx solid #e0e0e0;
  border-radius: 12rpx;
  font-size: 22rpx;
  color: #333;
  resize: none;
  transition: all 0.3s ease;
  box-shadow: inset 0 2rpx 4rpx rgba(0, 0, 0, 0.05);
}

.textarea:focus {
  border-color: #4CAF50;
  box-shadow: 0 0 0 4rpx rgba(76, 175, 80, 0.1);
  outline: none;
}

.picker {
  width: 100%;
  padding: 25rpx;
  border: 1rpx solid #e0e0e0;
  border-radius: 12rpx;
  font-size: 22rpx;
  color: #333;
  transition: all 0.3s ease;
  background-color: #f9f9f9;
}

.picker:hover {
  border-color: #4CAF50;
  background-color: #f8f9fa;
}

.picker-text {
  color: #999;
}

.submit-btn {
  width: 100%;
  padding: 25rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  color: #fff;
  font-size: 24rpx;
  font-weight: 600;
  border-radius: 12rpx;
  margin-top: 20rpx;
  box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.3);
  transition: all 0.3s ease;
}

.submit-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 6rpx 16rpx rgba(76, 175, 80, 0.4);
}

.history-section {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.5s both;
}

.section-title {
  font-size: 26rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 25rpx;
  position: relative;
  padding-left: 12rpx;
}

.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4rpx;
  height: 24rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  border-radius: 2rpx;
}

.question-list {
}

.question-item {
  padding: 25rpx;
  border-bottom: 1rpx solid #f0f0f0;
  transition: all 0.3s ease;
  border-radius: 12rpx;
  margin-bottom: 15rpx;
  background-color: #f9f9f9;
}

.question-item:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.question-item:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  background-color: #f8f9fa;
}

.question-item-hover {
  background-color: #f8f9fa;
}

.question-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15rpx;
}

.question-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  flex: 1;
  margin-right: 20rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.question-time {
  font-size: 18rpx;
  color: #999;
  background: #f0f0f0;
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
}

.question-content {
  font-size: 20rpx;
  color: #666;
  margin-bottom: 20rpx;
  line-height: 1.6;
}

.answer-section {
  margin-top: 20rpx;
  padding: 20rpx;
  background-color: #E8F5E8;
  border-radius: 12rpx;
  border-left: 4rpx solid #4CAF50;
}

.answer-label {
  font-size: 20rpx;
  font-weight: 600;
  color: #4CAF50;
  display: block;
  margin-bottom: 10rpx;
}

.answer-content {
  font-size: 20rpx;
  color: #666;
  line-height: 1.6;
}

.no-answer {
  font-size: 20rpx;
  color: #999;
  font-style: italic;
  text-align: center;
  padding: 10rpx 0;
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
  .upload-btn {
    padding: 40rpx 50rpx;
  }
  
  .upload-btn image {
    width: 100rpx;
    height: 100rpx;
  }
  
  .title {
    font-size: 32rpx;
  }
  
  .question-form,
  .history-section {
    padding: 25rpx;
  }
}
</style>