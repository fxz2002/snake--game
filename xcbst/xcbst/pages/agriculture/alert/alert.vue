<template>
  <view class="container">
    <view class="header">
      <text class="title">灾害预警</text>
      <text class="subtitle">及时了解天气变化，提前做好防范措施</text>
    </view>
    
    <view class="current-weather">
      <view class="weather-info">
        <view class="temp-section">
          <text class="temp">{{ weather.temp }}°C</text>
          <text class="weather">{{ weather.condition }}</text>
        </view>
        <view class="detail-section">
          <view class="weather-item">
            <text class="item-label">湿度</text>
            <text class="item-value">{{ weather.humidity }}%</text>
          </view>
          <view class="weather-item">
            <text class="item-label">风力</text>
            <text class="item-value">{{ weather.wind }}级</text>
          </view>
          <view class="weather-item">
            <text class="item-label">气压</text>
            <text class="item-value">{{ weather.pressure }}hPa</text>
          </view>
        </view>
      </view>
    </view>
    
    <view class="alert-section">
      <text class="section-title">预警信息</text>
      <view class="alert-list">
        <view class="alert-item urgent" v-for="(item, index) in alerts" :key="index" hover-class="alert-item-hover">
          <view class="alert-header">
            <text class="alert-title">{{ item.title }}</text>
            <text class="alert-level">{{ item.level }}</text>
          </view>
          <text class="alert-content">{{ item.content }}</text>
          <text class="alert-time">{{ item.time }}</text>
        </view>
      </view>
    </view>
    
    <view class="forecast-section">
      <text class="section-title">7天预报</text>
      <view class="forecast-list">
        <view class="forecast-item" v-for="(item, index) in forecast" :key="index" hover-class="forecast-item-hover">
          <text class="forecast-date">{{ item.date }}</text>
          <image class="forecast-icon" :src="item.icon" mode="aspectFill"></image>
          <text class="forecast-temp">{{ item.temp }}</text>
          <text class="forecast-condition">{{ item.condition }}</text>
        </view>
      </view>
    </view>
    
    <view class="settings-section">
      <text class="section-title">预警设置</text>
      <view class="setting-list">
        <view class="setting-item">
          <text class="setting-label">接收灾害预警</text>
          <switch class="setting-switch" v-model="settings.enableAlert" @change="saveSettings"></switch>
        </view>
        <view class="setting-item">
          <text class="setting-label">声音提醒</text>
          <switch class="setting-switch" v-model="settings.sound" @change="saveSettings"></switch>
        </view>
        <view class="setting-item">
          <text class="setting-label">振动提醒</text>
          <switch class="setting-switch" v-model="settings.vibration" @change="saveSettings"></switch>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const weather = ref({
  temp: 22,
  condition: '晴',
  humidity: 65,
  wind: 3,
  pressure: 1013
})

const alerts = ref([
  {
    title: '暴雨预警',
    level: '黄色',
    content: '预计未来24小时内本地将出现50mm以上的降雨，请注意防范内涝和山洪灾害。',
    time: '2026-02-05 10:30'
  },
  {
    title: '大风预警',
    level: '蓝色',
    content: '预计未来12小时内本地将出现6-7级大风，请注意防范。',
    time: '2026-02-05 08:15'
  }
])

const forecast = ref([
  {
    date: '今天',
    icon: '/static/icons/ob_icon.png',
    temp: '22°',
    condition: '晴'
  },
  {
    date: '明天',
    icon: '/static/icons/ob_icon.png',
    temp: '20°',
    condition: '多云'
  },
  {
    date: '后天',
    icon: '/static/icons/ob_icon.png',
    temp: '18°',
    condition: '小雨'
  },
  {
    date: '周四',
    icon: '/static/icons/ob_icon.png',
    temp: '16°',
    condition: '中雨'
  },
  {
    date: '周五',
    icon: '/static/icons/ob_icon.png',
    temp: '17°',
    condition: '多云'
  },
  {
    date: '周六',
    icon: '/static/icons/ob_icon.png',
    temp: '19°',
    condition: '晴'
  },
  {
    date: '周日',
    icon: '/static/icons/ob_icon.png',
    temp: '21°',
    condition: '晴'
  }
])

const settings = ref({
  enableAlert: true,
  sound: true,
  vibration: true
})

const saveSettings = () => {
  uni.showToast({
    title: '设置保存成功',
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

.current-weather {
  background: linear-gradient(135deg, #64B5F6, #2196F3);
  padding: 40rpx;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 8rpx 32rpx rgba(33, 150, 243, 0.3);
  animation: fadeInUp 0.6s ease-out 0.3s both;
}

.weather-info {
  display: flex;
  align-items: center;
  color: #fff;
}

.temp-section {
  flex: 1;
  text-align: center;
}

.temp {
  font-size: 64rpx;
  font-weight: bold;
  color: #fff;
  display: block;
  margin-bottom: 10rpx;
  text-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.3);
}

.weather {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.9);
  display: block;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}

.detail-section {
  flex: 1;
  background: rgba(255, 255, 255, 0.2);
  padding: 20rpx;
  border-radius: 12rpx;
  backdrop-filter: blur(10rpx);
}

.weather-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15rpx;
}

.weather-item:last-child {
  margin-bottom: 0;
}

.item-label {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.8);
}

.item-value {
  font-size: 20rpx;
  color: #fff;
  font-weight: 600;
}

.alert-section {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.4s both;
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

.alert-list {
}

.alert-item {
  padding: 25rpx;
  border-radius: 12rpx;
  margin-bottom: 20rpx;
  border-left: 6rpx solid #FFC107;
  background-color: #FFF8E1;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.alert-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 193, 7, 0.1), transparent);
  transition: left 0.6s ease;
}

.alert-item:hover::before {
  left: 100%;
}

.alert-item:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(255, 193, 7, 0.2);
}

.alert-item.urgent {
  background-color: #FFF3E0;
  border-left-color: #FF5722;
}

.alert-item.urgent::before {
  background: linear-gradient(90deg, transparent, rgba(255, 87, 34, 0.1), transparent);
}

.alert-item.urgent:hover {
  box-shadow: 0 8rpx 24rpx rgba(255, 87, 34, 0.2);
}

.alert-item-hover {
  transform: translateY(-2rpx);
}

.alert-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15rpx;
}

.alert-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  flex: 1;
  margin-right: 20rpx;
}

.alert-level {
  font-size: 18rpx;
  color: #FF5722;
  font-weight: 600;
  background-color: #FFEBEE;
  padding: 6rpx 16rpx;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(255, 87, 34, 0.2);
}

.alert-content {
  font-size: 20rpx;
  color: #666;
  line-height: 1.6;
  margin-bottom: 15rpx;
}

.alert-time {
  font-size: 18rpx;
  color: #999;
  background: #f0f0f0;
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
  align-self: flex-start;
}

.forecast-section {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  margin-bottom: 30rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.5s both;
}

.forecast-list {
  display: flex;
  overflow-x: auto;
  gap: 20rpx;
  padding-bottom: 20rpx;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.forecast-list::-webkit-scrollbar {
  display: none;
}

.forecast-item {
  flex: 0 0 130rpx;
  text-align: center;
  padding: 25rpx;
  background-color: #f9f9f9;
  border-radius: 12rpx;
  transition: all 0.3s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.forecast-item:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.1);
  background-color: #f0f8ff;
}

.forecast-item-hover {
  transform: translateY(-2rpx);
}

.forecast-date {
  font-size: 20rpx;
  color: #333;
  font-weight: 600;
  display: block;
  margin-bottom: 15rpx;
  background: linear-gradient(135deg, #4CAF50, #2E7D32);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.forecast-icon {
  width: 80rpx;
  height: 80rpx;
  margin: 15rpx auto;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.forecast-temp {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.forecast-condition {
  font-size: 18rpx;
  color: #666;
  display: block;
}

.settings-section {
  background-color: #fff;
  padding: 30rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  animation: fadeInUp 0.6s ease-out 0.6s both;
}

.setting-list {
}

.setting-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
  transition: all 0.3s ease;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item:hover {
  background-color: #f8f9fa;
  padding-left: 15rpx;
  border-radius: 8rpx;
}

.setting-label {
  font-size: 22rpx;
  color: #333;
  font-weight: 500;
}

.setting-switch {
  transform: scale(0.9);
  transition: transform 0.3s ease;
}

.setting-switch:hover {
  transform: scale(1);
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
  .current-weather {
    padding: 30rpx;
  }
  
  .temp {
    font-size: 52rpx;
  }
  
  .forecast-item {
    flex: 0 0 110rpx;
    padding: 20rpx;
  }
  
  .alert-section,
  .forecast-section,
  .settings-section {
    padding: 25rpx;
  }
}
</style>