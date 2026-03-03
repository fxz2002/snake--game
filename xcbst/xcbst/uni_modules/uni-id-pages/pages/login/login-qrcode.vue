<!-- 二维码登录页 -->
<template>
	<view class="uni-content">
		<view class="login-logo">
			<image :src="logo"></image>
		</view>
		<!-- 顶部文字 -->
		<text class="title">二维码登录</text>
		<text class="tip">请使用手机扫描二维码登录</text>
		
		<!-- 二维码显示区域 -->
		<view class="qrcode-box">
			<image :src="qrcodeUrl" mode="widthFix" class="qrcode"></image>
			<text class="qrcode-tip">{{qrcodeStatus}}</text>
		</view>
		
		<!-- 刷新二维码按钮 -->
		<button class="refresh-btn" @click="refreshQrcode">刷新二维码</button>
		
		<!-- 扫码登录按钮（用于测试） -->
		<button class="scan-btn" @click="scanQrcode" v-if="isTest">扫描二维码</button>
		
		<!-- 固定定位的快捷登录按钮 -->
		<uni-id-pages-fab-login ref="uniFabLogin"></uni-id-pages-fab-login>
	</view>
</template>

<script>
	import config from '@/uni_modules/uni-id-pages/config.js'
	import mixin from '@/uni_modules/uni-id-pages/common/login-page.mixin.js';
	export default {
		mixins: [mixin],
		data() {
			return {
				logo: "/static/logo.png",
				qrcodeUrl: '',
				qrcodeStatus: '请扫描二维码',
				qrcodeId: '',
				isTest: false,
				timer: null
			}
		},
		async onLoad() {
			// 生成初始二维码
			await this.generateQrcode()
			// 开始轮询二维码状态
			this.startPolling()
		},
		onUnload() {
			// 清除定时器
			if (this.timer) {
				clearInterval(this.timer)
			}
		},
		methods: {
			async generateQrcode() {
				try {
					const uniIdCo = uniCloud.importObject("uni-id-co")
					const result = await uniIdCo.generateLoginQrcode()
					this.qrcodeId = result.qrcodeId
					this.qrcodeUrl = result.qrcodeUrl
					this.qrcodeStatus = '请扫描二维码'
				} catch (e) {
					uni.showToast({
						title: '生成二维码失败',
						icon: 'none',
						duration: 3000
					});
					console.error(e)
				}
			},
			
			refreshQrcode() {
				// 清除之前的定时器
				if (this.timer) {
					clearInterval(this.timer)
				}
				// 重新生成二维码
				this.generateQrcode()
				// 重新开始轮询
				this.startPolling()
			},
			
			startPolling() {
				// 每2秒轮询一次二维码状态
				this.timer = setInterval(async () => {
					await this.checkQrcodeStatus()
				}, 2000)
			},
			
			async checkQrcodeStatus() {
				try {
					const uniIdCo = uniCloud.importObject("uni-id-co")
					const result = await uniIdCo.checkLoginQrcodeStatus({ qrcodeId: this.qrcodeId })
					
					switch (result.status) {
						case 'scanned':
							this.qrcodeStatus = '已扫描，请确认登录'
							break
						case 'confirmed':
							this.qrcodeStatus = '登录成功'
							// 清除定时器
							if (this.timer) {
								clearInterval(this.timer)
							}
							// 登录成功，跳转到首页
							this.loginSuccess(result)
							break
						case 'expired':
							this.qrcodeStatus = '二维码已过期'
							// 清除定时器
							if (this.timer) {
								clearInterval(this.timer)
							}
							break
						default:
							this.qrcodeStatus = '请扫描二维码'
					}
				} catch (e) {
					console.error(e)
				}
			},
			
			scanQrcode() {
				// 调起扫码功能
				uni.scanCode({
					success: (res) => {
						console.log('扫码结果:', res)
						// 这里可以处理扫码结果
					},
					fail: (err) => {
						console.error('扫码失败:', err)
					}
				})
			},
			
			loginSuccess(result) {
				// 登录成功处理
				uni.showToast({
					title: '登录成功',
					icon: 'none',
					duration: 2000
				});
				// 跳转到首页
				uni.reLaunch({
					url: '/pages/index/index'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import "@/uni_modules/uni-id-pages/common/login-page.scss";

	.qrcode-box {
		text-align: center;
		margin: 40rpx 0;
		padding: 20rpx;
		background-color: #fff;
		border-radius: 10rpx;
		box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
	}

	.qrcode {
		width: 300rpx;
		height: 300rpx;
		margin: 0 auto;
	}

	.qrcode-tip {
		margin-top: 20rpx;
		font-size: 14px;
		color: #666;
	}

	.refresh-btn {
		margin-top: 20rpx;
		width: 80%;
		background-color: #f5f5f5;
		color: #333;
	}

	.scan-btn {
		margin-top: 20rpx;
		width: 80%;
		background-color: #4CAF50;
		color: #fff;
	}
</style>