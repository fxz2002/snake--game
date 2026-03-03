// 二维码登录云函数
'use strict';
const uniID = require('uni-id')
const qrcode = require('qrcode')

exports.main = async (event, context) => {
	const { action, params } = event
	
	switch (action) {
		case 'generateLoginQrcode':
			return await generateLoginQrcode(params)
		case 'checkLoginQrcodeStatus':
			return await checkLoginQrcodeStatus(params)
		case 'scanLoginQrcode':
			return await scanLoginQrcode(params)
		case 'confirmLoginQrcode':
			return await confirmLoginQrcode(params)
		default:
			return {
				code: 400,
				message: 'Invalid action'
			}
	}
}

// 生成登录二维码
async function generateLoginQrcode(params) {
	try {
		// 生成唯一的二维码ID
		const qrcodeId = Date.now().toString(36) + Math.random().toString(36).substr(2)
		
		// 生成二维码内容
		const qrcodeContent = JSON.stringify({
			qrcodeId,
			timestamp: Date.now(),
			expire: Date.now() + 5 * 60 * 1000 // 5分钟过期
		})
		
		// 生成二维码图片URL
		const qrcodeUrl = await qrcode.toDataURL(qrcodeContent)
		
		// 存储二维码状态
		const db = uniCloud.database()
		await db.collection('login_qrcodes').add({
			qrcodeId,
			status: 'pending', // pending, scanned, confirmed, expired
			timestamp: Date.now(),
			expire: Date.now() + 5 * 60 * 1000
		})
		
		return {
			code: 0,
			message: 'success',
			qrcodeId,
			qrcodeUrl
		}
	} catch (e) {
		return {
			code: 500,
			message: '生成二维码失败',
			error: e.message
		}
	}
}

// 检查二维码状态
async function checkLoginQrcodeStatus(params) {
	const { qrcodeId } = params
	
	try {
		const db = uniCloud.database()
		const qrcode = await db.collection('login_qrcodes').where({ qrcodeId }).get()
		
		if (qrcode.data.length === 0) {
			return {
				code: 404,
				message: '二维码不存在',
				status: 'invalid'
			}
		}
		
		const qrcodeInfo = qrcode.data[0]
		
		// 检查是否过期
		if (Date.now() > qrcodeInfo.expire) {
			// 更新状态为过期
			await db.collection('login_qrcodes').where({ qrcodeId }).update({
				status: 'expired'
			})
			return {
				code: 0,
				message: 'success',
				status: 'expired'
			}
		}
		
		return {
			code: 0,
			message: 'success',
			status: qrcodeInfo.status
		}
	} catch (e) {
		return {
			code: 500,
			message: '检查二维码状态失败',
			error: e.message
		}
	}
}

// 扫描二维码
async function scanLoginQrcode(params) {
	const { qrcodeId, userId } = params
	
	try {
		const db = uniCloud.database()
		const qrcode = await db.collection('login_qrcodes').where({ qrcodeId }).get()
		
		if (qrcode.data.length === 0) {
			return {
				code: 404,
				message: '二维码不存在'
			}
		}
		
		const qrcodeInfo = qrcode.data[0]
		
		// 检查是否过期
		if (Date.now() > qrcodeInfo.expire) {
			return {
				code: 410,
				message: '二维码已过期'
			}
		}
		
		// 更新状态为已扫描
		await db.collection('login_qrcodes').where({ qrcodeId }).update({
			status: 'scanned',
			userId
		})
		
		return {
			code: 0,
			message: '扫码成功'
		}
	} catch (e) {
		return {
			code: 500,
			message: '扫码失败',
			error: e.message
		}
	}
}

// 确认登录
async function confirmLoginQrcode(params) {
	const { qrcodeId, userId } = params
	
	try {
		const db = uniCloud.database()
		const qrcode = await db.collection('login_qrcodes').where({ qrcodeId, userId }).get()
		
		if (qrcode.data.length === 0) {
			return {
				code: 404,
				message: '二维码不存在或无权限'
			}
		}
		
		const qrcodeInfo = qrcode.data[0]
		
		// 检查是否过期
		if (Date.now() > qrcodeInfo.expire) {
			return {
				code: 410,
				message: '二维码已过期'
			}
		}
		
		// 检查状态是否为已扫描
		if (qrcodeInfo.status !== 'scanned') {
			return {
				code: 400,
				message: '二维码状态不正确'
			}
		}
		
		// 获取用户信息
		const userInfo = await db.collection('uni-id-users').where({ _id: userId }).get()
		if (userInfo.data.length === 0) {
			return {
				code: 404,
				message: '用户不存在'
			}
		}
		
		// 生成token
		const token = await uniID.createToken({ userId })
		
		// 更新状态为已确认
		await db.collection('login_qrcodes').where({ qrcodeId }).update({
			status: 'confirmed',
			token: token.token
		})
		
		return {
			code: 0,
			message: '登录成功',
			token: token.token,
			userInfo: userInfo.data[0]
		}
	} catch (e) {
		return {
			code: 500,
			message: '确认登录失败',
			error: e.message
		}
	}
}