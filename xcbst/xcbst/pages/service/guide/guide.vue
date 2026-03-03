<template>
  <view class="container">
    <view class="header">
      <text class="title">办事指南</text>
      <text class="subtitle">乡村办事指南（如社保、证件办理流程）</text>
    </view>
    
    <view class="category-section">
      <text class="section-title">办事分类</text>
      <view class="category-list">
        <view class="category-item" :class="{ active: activeCategory === category.id }" v-for="category in categories" :key="category.id" @click="selectCategory(category.id)" hover-class="category-item-hover">
          <image class="category-icon" :src="category.icon" mode="aspectFill"></image>
          <text class="category-name">{{ category.name }}</text>
        </view>
      </view>
    </view>
    
    <view class="guide-list">
      <view class="guide-card" v-for="(item, index) in guides" :key="index" hover-class="guide-card-hover">
        <text class="guide-title">{{ item.title }}</text>
        <text class="guide-desc">{{ item.description }}</text>
        <view class="guide-steps">
          <text class="steps-title">办理流程：</text>
          <view class="step-item" v-for="(step, stepIndex) in item.steps" :key="stepIndex">
            <view class="step-number">{{ stepIndex + 1 }}</view>
            <text class="step-text">{{ step }}</text>
          </view>
        </view>
        <view class="guide-materials">
          <text class="materials-title">所需材料：</text>
          <text class="materials-list">{{ item.materials }}</text>
        </view>
        <button class="detail-btn" @click="viewDetail(item)">查看详情</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const activeCategory = ref(1)
const categories = ref([
  {
    id: 1,
    name: '社保医保',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=social%20security%20icon%20blue%20color%20modern%20style&image_size=square'
  },
  {
    id: 2,
    name: '证件办理',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=identification%20card%20icon%20green%20color%20modern%20style&image_size=square'
  },
  {
    id: 3,
    name: '土地房屋',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=land%20property%20icon%20brown%20color%20modern%20style&image_size=square'
  },
  {
    id: 4,
    name: '婚姻生育',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=marriage%20childbirth%20icon%20red%20color%20modern%20style&image_size=square'
  },
  {
    id: 5,
    name: '其他服务',
    icon: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=other%20services%20icon%20purple%20color%20modern%20style&image_size=square'
  }
])

const guides = ref([
  {
    id: 1,
    title: '社保卡办理',
    description: '农村居民社会保障卡办理指南',
    steps: [
      '准备身份证原件及复印件',
      '到村委会开具证明',
      '到乡镇社保所填写申请表',
      '等待制卡（约15个工作日）',
      '到指定地点领取社保卡'
    ],
    materials: '身份证原件及复印件、户口本原件及复印件、近期免冠照片2张'
  },
  {
    id: 2,
    title: '医保卡办理',
    description: '农村医疗保险卡办理指南',
    steps: [
      '准备身份证原件及复印件',
      '到村委会开具证明',
      '到乡镇医保所填写申请表',
      '等待制卡（约10个工作日）',
      '到指定地点领取医保卡'
    ],
    materials: '身份证原件及复印件、户口本原件及复印件、近期免冠照片2张'
  },
  {
    id: 3,
    title: '身份证办理',
    description: '居民身份证办理指南',
    steps: [
      '准备户口本原件',
      '到乡镇派出所填写申请表',
      '拍摄身份证照片',
      '采集指纹信息',
      '等待制证（约20个工作日）',
      '到派出所领取身份证'
    ],
    materials: '户口本原件、旧身份证（如有）'
  }
])

const selectCategory = (categoryId) => {
  activeCategory.value = categoryId
  uni.showToast({
    title: `选择分类: ${categoryId}`,
    icon: 'none'
  })
}

const viewDetail = (guide) => {
  uni.showToast({
    title: `查看详情: ${guide.title}`,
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
  color: #4CAF50;
  display: block;
  margin-bottom: 15rpx;
  background: linear-gradient(135deg, #4CAF50, #388E3C);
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

.category-section {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.3s both;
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
  background: linear-gradient(135deg, #4CAF50, #388E3C);
  border-radius: 2rpx;
}

.category-list {
  display: flex;
  overflow-x: auto;
  gap: 20rpx;
  padding-bottom: 15rpx;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.category-list::-webkit-scrollbar {
  display: none;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx 20rpx;
  background-color: #f9f9f9;
  border-radius: 12rpx;
  min-width: 140rpx;
  transition: all 0.3s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.category-item:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 6rpx 16rpx rgba(76, 175, 80, 0.15);
}

.category-item.active {
  background: linear-gradient(135deg, #E8F5E9, #C8E6C9);
  border: 2rpx solid #4CAF50;
  box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.2);
}

.category-item-hover {
  background-color: #f0f0f0;
}

.category-icon {
  width: 80rpx;
  height: 80rpx;
  border-radius: 16rpx;
  margin-bottom: 15rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.category-item:hover .category-icon {
  transform: scale(1.1);
}

.category-name {
  font-size: 20rpx;
  color: #333;
  text-align: center;
  font-weight: 500;
}

.category-item.active .category-name {
  color: #4CAF50;
  font-weight: 600;
}

.guide-list {
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

.guide-card {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 25rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.guide-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(135deg, #4CAF50, #388E3C);
  transform: scaleY(0);
  transition: transform 0.3s ease;
}

.guide-card:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.12);
}

.guide-card:hover::before {
  transform: scaleY(1);
}

.guide-card-hover {
  background-color: #f8f9fa;
}

.guide-title {
  font-size: 26rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
  background: linear-gradient(135deg, #4CAF50, #388E3C);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.guide-desc {
  font-size: 22rpx;
  color: #666;
  display: block;
  margin-bottom: 20rpx;
  font-weight: 500;
}

.guide-steps {
  margin-bottom: 20rpx;
  background-color: #f9f9f9;
  padding: 20rpx;
  border-radius: 12rpx;
}

.steps-title {
  font-size: 22rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 15rpx;
}

.step-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 15rpx;
  animation: fadeInLeft 0.4s ease-out;
}

.step-number {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #4CAF50, #388E3C);
  color: #fff;
  font-size: 20rpx;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
  flex-shrink: 0;
  box-shadow: 0 2rpx 8rpx rgba(76, 175, 80, 0.3);
}

.step-text {
  flex: 1;
  font-size: 20rpx;
  color: #666;
  line-height: 1.6;
  background-color: #fff;
  padding: 12rpx 16rpx;
  border-radius: 8rpx;
  box-shadow: 0 1rpx 4rpx rgba(0, 0, 0, 0.05);
}

.guide-materials {
  margin-bottom: 25rpx;
  background-color: #f9f9f9;
  padding: 20rpx;
  border-radius: 12rpx;
}

.materials-title {
  font-size: 22rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 15rpx;
}

.materials-list {
  font-size: 20rpx;
  color: #666;
  line-height: 1.6;
  background-color: #fff;
  padding: 12rpx 16rpx;
  border-radius: 8rpx;
  box-shadow: 0 1rpx 4rpx rgba(0, 0, 0, 0.05);
}

.detail-btn {
  width: 100%;
  padding: 20rpx;
  background: linear-gradient(135deg, #4CAF50, #388E3C);
  color: #fff;
  border-radius: 12rpx;
  font-size: 22rpx;
  font-weight: 600;
  box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.3);
  transition: all 0.3s ease;
}

.detail-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 6rpx 16rpx rgba(76, 175, 80, 0.4);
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

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-20rpx);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 响应式设计 */
@media (max-width: 375px) {
  .category-section {
    padding: 25rpx;
  }
  
  .guide-card {
    padding: 25rpx;
  }
  
  .title {
    font-size: 32rpx;
  }
  
  .category-item {
    min-width: 120rpx;
    padding: 25rpx 15rpx;
  }
  
  .category-icon {
    width: 60rpx;
    height: 60rpx;
  }
}
</style>