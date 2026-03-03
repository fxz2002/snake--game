<template>
  <view class="container">
    <view class="header">
      <text class="title">就业信息</text>
      <text class="subtitle">返乡就业/招聘信息</text>
    </view>
    
    <view class="search-section">
      <view class="search-bar">
        <uni-icon type="search" color="#999"></uni-icon>
        <input class="search-input" placeholder="搜索职位" v-model="searchKeyword"></input>
        <button class="search-btn" @click="searchJob">搜索</button>
      </view>
      <view class="filter-section">
        <text class="filter-title">职位类型</text>
        <view class="filter-list">
          <view class="filter-item" :class="{ active: activeType === 'all' }" @click="selectType('all')">全部</view>
          <view class="filter-item" :class="{ active: activeType === 'agriculture' }" @click="selectType('agriculture')">农业相关</view>
          <view class="filter-item" :class="{ active: activeType === 'service' }" @click="selectType('service')">服务业</view>
          <view class="filter-item" :class="{ active: activeType === 'tech' }" @click="selectType('tech')">技术类</view>
          <view class="filter-item" :class="{ active: activeType === 'other' }" @click="selectType('other')">其他</view>
        </view>
      </view>
    </view>
    
    <view class="job-list">
      <view class="job-card" v-for="(item, index) in jobs" :key="index" hover-class="job-card-hover">
        <text class="job-title">{{ item.title }}</text>
        <text class="job-company">{{ item.company }}</text>
        <view class="job-meta">
          <text class="job-salary">{{ item.salary }}</text>
          <text class="job-location">{{ item.location }}</text>
          <text class="job-type">{{ item.type }}</text>
        </view>
        <text class="job-desc">{{ item.description }}</text>
        <button class="apply-btn" @click="applyJob(item)">申请职位</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import uniIcon from '@/uni_modules/uni-icon/components/uni-icon/uni-icon.vue'

const searchKeyword = ref('')
const activeType = ref('all')
const jobs = ref([
  {
    id: 1,
    title: '农场管理员',
    company: '绿色生态农场',
    salary: '5000-8000元/月',
    location: '本地',
    type: '农业相关',
    description: '负责农场日常管理，包括作物种植、养殖等工作，要求有相关经验'
  },
  {
    id: 2,
    title: '乡村电商运营',
    company: '家乡好物馆',
    salary: '4000-6000元/月',
    location: '本地',
    type: '服务类',
    description: '负责农产品电商平台运营，包括产品上架、推广等工作'
  },
  {
    id: 3,
    title: '乡村教师',
    company: '乡村小学',
    salary: '3000-5000元/月',
    location: '本地',
    type: '服务类',
    description: '负责小学课程教学，要求有教师资格证'
  },
  {
    id: 4,
    title: '农业技术员',
    company: '农业技术推广站',
    salary: '4500-7000元/月',
    location: '本地',
    type: '技术类',
    description: '负责农业技术推广，指导农民科学种植'
  }
])

const searchJob = () => {
  uni.showToast({
    title: `搜索: ${searchKeyword.value}`,
    icon: 'none'
  })
}

const selectType = (type) => {
  activeType.value = type
  uni.showToast({
    title: `选择类型: ${type}`,
    icon: 'none'
  })
}

const applyJob = (job) => {
  uni.showToast({
    title: `申请职位: ${job.title}`,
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
  color: #2196F3;
  display: block;
  margin-bottom: 15rpx;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 2rpx 8rpx rgba(33, 150, 243, 0.3);
}

.subtitle {
  font-size: 22rpx;
  color: #666;
  display: block;
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.search-section {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

.search-bar {
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  border-radius: 25rpx;
  padding: 0 20rpx;
  margin-bottom: 25rpx;
  transition: all 0.3s ease;
}

.search-bar:focus-within {
  box-shadow: 0 0 0 4rpx rgba(33, 150, 243, 0.1);
}

.search-bar uni-icon {
  font-size: 24rpx;
  margin-right: 15rpx;
}

.search-input {
  flex: 1;
  height: 60rpx;
  font-size: 22rpx;
  color: #333;
}

.search-btn {
  padding: 12rpx 25rpx;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  color: #fff;
  border-radius: 20rpx;
  font-size: 20rpx;
  font-weight: 600;
  box-shadow: 0 2rpx 8rpx rgba(33, 150, 243, 0.3);
  transition: all 0.3s ease;
}

.search-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 4rpx 12rpx rgba(33, 150, 243, 0.4);
}

.filter-section {
}

.filter-title {
  font-size: 22rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
  position: relative;
  padding-left: 12rpx;
}

.filter-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4rpx;
  height: 20rpx;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  border-radius: 2rpx;
}

.filter-list {
  display: flex;
  overflow-x: auto;
  gap: 15rpx;
  padding-bottom: 15rpx;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.filter-list::-webkit-scrollbar {
  display: none;
}

.filter-item {
  padding: 12rpx 25rpx;
  background-color: #f5f5f5;
  border-radius: 25rpx;
  font-size: 20rpx;
  color: #666;
  white-space: nowrap;
  transition: all 0.3s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.filter-item:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.filter-item.active {
  background: linear-gradient(135deg, #2196F3, #1976D2);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 4rpx 12rpx rgba(33, 150, 243, 0.3);
}

.job-list {
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

.job-card {
  padding: 30rpx;
  border-bottom: 1rpx solid #f0f0f0;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.job-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 6rpx;
  height: 100%;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  transform: scaleY(0);
  transition: transform 0.3s ease;
}

.job-card:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.job-card:hover::before {
  transform: scaleY(1);
}

.job-card:last-child {
  border-bottom: none;
}

.job-card-hover {
  background-color: #f8f9fa;
}

.job-title {
  font-size: 26rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 12rpx;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.job-company {
  font-size: 22rpx;
  color: #666;
  display: block;
  margin-bottom: 20rpx;
  font-weight: 500;
}

.job-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 15rpx;
  margin-bottom: 20rpx;
}

.job-salary {
  font-size: 22rpx;
  font-weight: 600;
  color: #FF5722;
  background-color: #FFF3E0;
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(255, 87, 34, 0.2);
}

.job-location {
  font-size: 20rpx;
  color: #666;
  background-color: #E3F2FD;
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(33, 150, 243, 0.2);
}

.job-type {
  font-size: 20rpx;
  color: #666;
  background-color: #E8F5E9;
  padding: 8rpx 20rpx;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(76, 175, 80, 0.2);
}

.job-desc {
  font-size: 20rpx;
  color: #666;
  display: block;
  margin-bottom: 25rpx;
  line-height: 1.6;
  background-color: #f9f9f9;
  padding: 15rpx;
  border-radius: 8rpx;
}

.apply-btn {
  width: 100%;
  padding: 20rpx;
  background: linear-gradient(135deg, #2196F3, #1976D2);
  color: #fff;
  border-radius: 12rpx;
  font-size: 22rpx;
  font-weight: 600;
  box-shadow: 0 4rpx 12rpx rgba(33, 150, 243, 0.3);
  transition: all 0.3s ease;
}

.apply-btn:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 6rpx 16rpx rgba(33, 150, 243, 0.4);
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
  .search-section {
    padding: 25rpx;
  }
  
  .job-card {
    padding: 25rpx;
  }
  
  .title {
    font-size: 32rpx;
  }
  
  .job-title {
    font-size: 24rpx;
  }
}
</style>