'use strict';
const db = uniCloud.database();
const userCollection = db.collection('user');

exports.main = async (event, context) => {
  const { action, data } = event;
  
  try {
    switch (action) {
      case '登录':
        return await login(data);
      case '注册':
        return await register(data);
      case '获取用户信息':
        return await getUserInfo(data);
      case '更新用户信息':
        return await updateUserInfo(data);
      default:
        return {
          code: 400,
          message: '无效的操作'
        };
    }
  } catch (error) {
    console.error('用户操作失败:', error);
    return {
      code: 500,
      message: '操作失败',
      error: error.message
    };
  }
};

// 用户登录
async function login(data) {
  const { mobile, password } = data;
  
  if (!mobile || !password) {
    return {
      code: 400,
      message: '请输入手机号和密码'
    };
  }
  
  // 查询用户
  const user = await userCollection.where({ mobile }).get();
  
  if (user.data.length === 0) {
    return {
      code: 404,
      message: '用户不存在，请先注册'
    };
  }
  
  const userInfo = user.data[0];
  
  // 这里应该使用密码加密验证，为了简化示例，直接比较
  if (userInfo.password !== password) {
    return {
      code: 401,
      message: '密码错误'
    };
  }
  
  // 更新最后登录时间
  await userCollection.doc(userInfo._id).update({
    lastLoginTime: Date.now()
  });
  
  return {
    code: 200,
    message: '登录成功',
    data: {
      uid: userInfo.uid,
      nickname: userInfo.nickname,
      avatar: userInfo.avatar,
      mobile: userInfo.mobile
    }
  };
}

// 用户注册
async function register(data) {
  const { mobile, password, nickname, avatar } = data;
  
  if (!mobile || !password || !nickname) {
    return {
      code: 400,
      message: '请输入手机号、密码和昵称'
    };
  }
  
  // 检查用户是否已存在
  const existingUser = await userCollection.where({ mobile }).get();
  
  if (existingUser.data.length > 0) {
    return {
      code: 409,
      message: '用户已存在，请直接登录'
    };
  }
  
  // 生成uid
  const uid = 'user_' + Date.now() + Math.floor(Math.random() * 1000);
  
  // 创建用户
  const result = await userCollection.add({
    uid,
    mobile,
    password, // 这里应该使用密码加密，为了简化示例，直接存储
    nickname,
    avatar: avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20colorful%20simple%20style&image_size=square',
    registerTime: Date.now(),
    lastLoginTime: Date.now(),
    status: 1
  });
  
  return {
    code: 200,
    message: '注册成功',
    data: {
      uid,
      nickname,
      avatar: avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=default%20user%20avatar%20colorful%20simple%20style&image_size=square',
      mobile
    }
  };
}

// 获取用户信息
async function getUserInfo(data) {
  const { uid } = data;
  
  if (!uid) {
    return {
      code: 400,
      message: '请提供用户ID'
    };
  }
  
  const user = await userCollection.where({ uid }).get();
  
  if (user.data.length === 0) {
    return {
      code: 404,
      message: '用户不存在'
    };
  }
  
  const userInfo = user.data[0];
  
  return {
    code: 200,
    message: '获取成功',
    data: {
      uid: userInfo.uid,
      nickname: userInfo.nickname,
      avatar: userInfo.avatar,
      mobile: userInfo.mobile,
      email: userInfo.email
    }
  };
}

// 更新用户信息
async function updateUserInfo(data) {
  const { uid, nickname, avatar, email } = data;
  
  if (!uid) {
    return {
      code: 400,
      message: '请提供用户ID'
    };
  }
  
  // 检查用户是否存在
  const user = await userCollection.where({ uid }).get();
  
  if (user.data.length === 0) {
    return {
      code: 404,
      message: '用户不存在'
    };
  }
  
  // 准备要更新的字段
  const updateData = {};
  if (nickname !== undefined) {
    updateData.nickname = nickname;
  }
  if (avatar !== undefined) {
    updateData.avatar = avatar;
  }
  if (email !== undefined) {
    updateData.email = email;
  }
  
  // 如果没有要更新的字段
  if (Object.keys(updateData).length === 0) {
    return {
      code: 400,
      message: '请提供要更新的字段'
    };
  }
  
  // 更新用户信息
  await userCollection.doc(user.data[0]._id).update(updateData);
  
  // 获取更新后的用户信息
  const updatedUser = await userCollection.where({ uid }).get();
  const updatedUserInfo = updatedUser.data[0];
  
  return {
    code: 200,
    message: '更新成功',
    data: {
      uid: updatedUserInfo.uid,
      nickname: updatedUserInfo.nickname,
      avatar: updatedUserInfo.avatar,
      mobile: updatedUserInfo.mobile,
      email: updatedUserInfo.email
    }
  };
}