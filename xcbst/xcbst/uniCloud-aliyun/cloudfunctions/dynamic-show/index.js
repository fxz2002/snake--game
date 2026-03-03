'use strict';

const db = uniCloud.database();
const showCollection = db.collection('dynamic_show');
const dbCommand = db.command;

/**
 * 风采展示云函数
 * 提供风采的创建、获取列表、点赞、评论、分享功能
 */
exports.main = async (event, context) => {
  const { action, data, uid, userInfo } = event;
  
  try {
    // 构建用户上下文
    let userContext = {
      ...context,
      uid: uid || context.uid,
      userInfo: userInfo || context.userInfo || {}
    };
    
    // 需要登录的操作
    const needLoginActions = ['创建分享', '点赞分享', '评论分享'];
    if (needLoginActions.includes(action)) {
      // 检查用户是否登录
      if (!userContext.uid) {
        return {
          code: 401,
          message: '请先登录'
        };
      }
    }
    
    switch (action) {
      case '创建分享':
        return await createShow(data, userContext);
      case '获取分享列表':
        return await getShowList(data);
      case '点赞分享':
        return await likeShow(data, userContext);
      case '评论分享':
        return await commentShow(data, userContext);
      case '分享风采':
        return await shareShow(data);
      default:
        return {
          code: 400,
          message: '无效的操作'
        };
    }
  } catch (error) {
    console.error('云函数执行错误:', error);
    return {
      code: 500,
      message: '云函数执行错误',
      error: error.message
    };
  }
};

/**
 * 创建风采分享
 */
async function createShow(data, context) {
  const { content, image, video } = data;
  const { uid, userInfo } = context;
  
  // 验证参数
  if (!content) {
    return {
      code: 400,
      message: '缺少分享内容'
    };
  }
  
  // 验证用户身份
  if (!uid) {
    return {
      code: 401,
      message: '请先登录'
    };
  }
  
  try {
    // 构建分享数据
    const showData = {
      content,
      image,
      video,
      likes: 0,
      likeUsers: [],
      comments: [],
      authorId: uid,
      authorName: userInfo.nickname || '用户',
      authorAvatar: userInfo.avatar || '',
      createTime: new Date()
    };
    
    // 插入数据
    const result = await showCollection.add(showData);
    
    return {
      code: 200,
      message: '分享成功',
      data: {
        showId: result.id
      }
    };
  } catch (error) {
    console.error('创建分享失败:', error);
    return {
      code: 500,
      message: '创建分享失败',
      error: error.message
    };
  }
}

/**
 * 获取风采分享列表
 */
async function getShowList(data) {
  const { page = 1, pageSize = 10 } = data;
  
  try {
    // 计算总数
    const totalResult = await showCollection.count();
    const total = totalResult.total;
    
    // 分页查询
    const result = await showCollection
      .orderBy('createTime', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();
    
    return {
      code: 200,
      message: '获取分享列表成功',
      data: {
        list: result.data,
        total,
        page,
        pageSize
      }
    };
  } catch (error) {
    console.error('获取分享列表失败:', error);
    return {
      code: 500,
      message: '获取分享列表失败',
      error: error.message
    };
  }
}

/**
 * 点赞/取消点赞风采分享
 */
async function likeShow(data, context) {
  const { showId } = data;
  const { uid } = context;
  
  // 验证参数
  if (!showId) {
    return {
      code: 400,
      message: '缺少分享ID'
    };
  }
  
  // 验证用户身份
  if (!uid) {
    return {
      code: 401,
      message: '请先登录'
    };
  }
  
  try {
    // 获取分享信息
    const show = await showCollection.doc(showId).get();
    if (!show.data) {
      return {
        code: 404,
        message: '分享不存在'
      };
    }
    
    let updateData = {};
    let message = '';
    
    // 检查是否已经点赞
    if (show.data.likeUsers && show.data.likeUsers.includes(uid)) {
      // 取消点赞
      updateData = {
        likeUsers: dbCommand.pull(uid),
        likes: Math.max(0, show.data.likes - 1)
      };
      message = '取消点赞成功';
    } else {
      // 点赞
      updateData = {
        likeUsers: dbCommand.push(uid),
        likes: (show.data.likes || 0) + 1
      };
      message = '点赞成功';
    }
    
    // 更新分享信息
    await showCollection.doc(showId).update(updateData);
    
    return {
      code: 200,
      message: message
    };
  } catch (error) {
    console.error('点赞操作失败:', error);
    return {
      code: 500,
      message: '点赞操作失败',
      error: error.message
    };
  }
}

/**
 * 评论风采分享
 */
async function commentShow(data, context) {
  const { showId, content } = data;
  const { uid, userInfo } = context;
  
  // 验证参数
  if (!showId || !content) {
    return {
      code: 400,
      message: '缺少必要参数'
    };
  }
  
  // 验证用户身份
  if (!uid) {
    return {
      code: 401,
      message: '请先登录'
    };
  }
  
  try {
    // 获取分享信息
    const show = await showCollection.doc(showId).get();
    if (!show.data) {
      return {
        code: 404,
        message: '分享不存在'
      };
    }
    
    // 构建评论数据
    const commentData = {
      commentId: 'comment_' + Date.now() + '_' + uid,
      userId: uid,
      userName: userInfo.nickname || userInfo.username || '用户',
      userAvatar: userInfo.avatar || '',
      content,
      createTime: new Date()
    };
    
    console.log('评论数据:', commentData);
    
    // 更新分享信息
    await showCollection.doc(showId).update({
      comments: dbCommand.push(commentData),
      commentsCount: dbCommand.inc(1)
    });
    
    return {
      code: 200,
      message: '评论成功',
      data: {
        comment: commentData
      }
    };
  } catch (error) {
    console.error('评论失败:', error);
    return {
      code: 500,
      message: '评论失败',
      error: error.message
    };
  }
}

/**
 * 分享风采
 */
async function shareShow(data) {
  const { showId } = data;
  
  // 验证参数
  if (!showId) {
    return {
      code: 400,
      message: '缺少分享ID'
    };
  }
  
  try {
    // 获取分享信息
    const show = await showCollection.doc(showId).get();
    if (!show.data) {
      return {
        code: 404,
        message: '分享不存在'
      };
    }
    
    // 这里可以添加分享统计逻辑
    // 例如：增加分享次数字段
    
    return {
      code: 200,
      message: '分享成功'
    };
  } catch (error) {
    console.error('分享失败:', error);
    return {
      code: 500,
      message: '分享失败',
      error: error.message
    };
  }
}
