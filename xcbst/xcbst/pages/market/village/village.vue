<template>
  <view class="container">
    <view class="header">
      <text class="title">一村一品</text>
      <text class="subtitle">为每个村子打造特色产品专栏，展示乡村文化</text>
    </view>
    
    <view class="village-list">
      <view class="village-card" v-for="(village, index) in villages" :key="index">
        <image class="village-image" :src="village.image" mode="aspectFill"></image>
        <view class="village-info">
          <text class="village-name">{{ village.name }}</text>
          <text class="village-desc">{{ village.description }}</text>
          <text class="village-feature">特色产品：{{ village.feature }}</text>
          <button class="view-btn" @click="viewVillageProducts(village)">查看产品</button>
        </view>
      </view>
    </view>
    
    <view class="cultural-section">
      <text class="section-title">乡村文化展示</text>
      <view class="cultural-list">
        <view class="cultural-item" v-for="(item, index) in culturalItems" :key="index">
          <image class="cultural-image" :src="item.image" mode="aspectFill"></image>
          <text class="cultural-title">{{ item.title }}</text>
          <text class="cultural-desc">{{ item.description }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const villages = ref([
  {
    id: 1,
    name: '草莓村',
    description: '以种植草莓为主，每年举办草莓采摘节',
    feature: '新鲜草莓、草莓酱、草莓酒',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=strawberry%20village%20scenic%20view%20green%20fields&image_size=square'
  },
  {
    id: 2,
    name: '编织村',
    description: '传统手工编织技艺传承村，产品远销国内外',
    feature: '手工编织篮、编织帽、编织装饰品',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20crafts%20village%20handmade%20weaving&image_size=square'
  },
  {
    id: 3,
    name: '水稻村',
    description: '优质水稻种植基地，产出的大米口感香糯',
    feature: '农家大米、稻田鸭、稻田鱼',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=paddy%20field%20village%20rice%20cultivation&image_size=square'
  },
  {
    id: 4,
    name: '蔬菜村',
    description: '有机蔬菜种植基地，提供新鲜健康的蔬菜',
    feature: '有机蔬菜、蔬菜种苗、蔬菜加工产品',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vegetable%20farm%20village%20green%20houses&image_size=square'
  }
])

const culturalItems = ref([
  {
    id: 1,
    title: '传统节日',
    description: '每年春节举办传统庙会，展示民俗文化',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20village%20festival%20cultural%20activity&image_size=square'
  },
  {
    id: 2,
    title: '民间艺术',
    description: '传统剪纸、泥人等民间艺术的传承与发展',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20folk%20art%20paper%20cutting%20crafts&image_size=square'
  },
  {
    id: 3,
    title: '乡村美食',
    description: '当地特色美食，传承百年的烹饪技艺',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20village%20food%20local%20cuisine&image_size=square'
  }
])

// 查看村庄产品
const viewVillageProducts = async (village) => {
  try {
    // 调用云函数获取村庄产品
    const result = await uniCloud.callFunction({
      name: 'market-product',
      data: {
        action: 'getVillageProducts',
        data: {
          village: village.name
        }
      }
    })
    
    if (result.result && result.result.code === 200) {
      const products = result.result.data.list
      if (products.length > 0) {
        // 可以跳转到产品列表页面，或者在当前页面显示
        uni.showToast({
          title: `找到${products.length}个${village.name}的产品`,
          icon: 'success'
        })
      } else {
        uni.showToast({
          title: `${village.name}暂无产品`,
          icon: 'none'
        })
      }
    } else {
      uni.showToast({
        title: '获取产品失败',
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

// 页面加载时的初始化
onMounted(() => {
  // 这里可以加载村庄列表数据
  // 目前使用静态数据，后续可以通过云函数获取
})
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
  color: #4CAF50;
  display: block;
  margin-bottom: 10rpx;
}

.subtitle {
  font-size: 20rpx;
  color: #666;
  display: block;
}

.village-list {
  margin-bottom: 40rpx;
}

.village-card {
  background-color: #fff;
  border-radius: 12rpx;
  overflow: hidden;
  margin-bottom: 20rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.village-image {
  width: 100%;
  height: 250rpx;
}

.village-info {
  padding: 20rpx;
}

.village-name {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  display: block;
  margin-bottom: 10rpx;
}

.village-desc {
  font-size: 20rpx;
  color: #666;
  display: block;
  margin-bottom: 10rpx;
  line-height: 1.4;
}

.village-feature {
  font-size: 20rpx;
  color: #4CAF50;
  font-weight: 600;
  display: block;
  margin-bottom: 20rpx;
}

.view-btn {
  padding: 10rpx 25rpx;
  background-color: #4CAF50;
  color: #fff;
  border-radius: 20rpx;
  font-size: 20rpx;
  font-weight: 600;
}

.cultural-section {
  background-color: #fff;
  padding: 20rpx;
  border-radius: 12rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.section-title {
  font-size: 24rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 20rpx;
}

.cultural-list {
  display: flex;
  overflow-x: auto;
  gap: 20rpx;
  padding-bottom: 10rpx;
}

.cultural-item {
  width: 250rpx;
  background-color: #f9f9f9;
  border-radius: 8rpx;
  overflow: hidden;
  padding: 15rpx;
  flex-shrink: 0;
}

.cultural-image {
  width: 100%;
  height: 150rpx;
  border-radius: 8rpx;
  margin-bottom: 15rpx;
}

.cultural-title {
  font-size: 20rpx;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 8rpx;
}

.cultural-desc {
  font-size: 18rpx;
  color: #666;
  display: block;
  line-height: 1.3;
}
</style>