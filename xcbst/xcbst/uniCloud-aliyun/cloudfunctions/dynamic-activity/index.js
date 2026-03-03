'use strict';

const db = uniCloud.database();
const activityCollection = db.collection('dynamic_activity');

/**
 * 活动召集云函数
 * 提供活动的创建、获取列表、获取详情、参与、取消参与功能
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
    const needLoginActions = ['createActivity', 'joinActivity', 'cancelJoin'];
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
      case 'createActivity':
        return await createActivity(data, userContext);
      case 'getActivityList':
        return await getActivityList(data);
      case 'getActivityDetail':
        return await getActivityDetail(data);
      case 'joinActivity':
        return await joinActivity(data, userContext);
      case 'cancelJoin':
        return await cancelJoin(data, userContext);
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
 * 创建活动
 */
async function createActivity(data, context) {
  const { title, description, date, location, image } = data;
  const { uid, userInfo } = context;
  
  // 验证参数
  if (!title || !description || !date || !location) {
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
    // 构建活动数据
    const activityData = {
      title,
      description,
      date,
      location,
      image,
      participants: [],
      participantCount: 0,
      authorId: uid,
      authorName: userInfo.nickname || '用户',
      authorAvatar: userInfo.avatar || '',
      createTime: new Date(),
      status: '进行中'
    };
    
    // 插入数据
    const result = await activityCollection.add(activityData);
    
    return {
      code: 200,
      message: '活动创建成功',
      data: {
        activityId: result.id
      }
    };
  } catch (error) {
    console.error('创建活动失败:', error);
    return {
      code: 500,
      message: '创建活动失败',
      error: error.message
    };
  }
}

/**
 * 获取活动列表
 */
async function getActivityList(data) {
  const { page = 1, pageSize = 10, status } = data;
  
  try {
    let query = activityCollection;
    
    // 按状态筛选
    if (status) {
      query = query.where({ status });
    }
    
    // 计算总数
    const totalResult = await query.count();
    const total = totalResult.total;
    
    // 分页查询
    const result = await query
      .orderBy('createTime', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();
    
    return {
      code: 200,
      message: '获取活动列表成功',
      data: {
        list: result.data,
        total,
        page,
        pageSize
      }
    };
  } catch (error) {
    console.error('获取活动列表失败:', error);
    return {
      code: 500,
      message: '获取活动列表失败',
      error: error.message
    };
  }
}

/**
 * 获取活动详情
 */
async function getActivityDetail(data) {
  const { activityId } = data;
  
  if (!activityId) {
    return {
      code: 400,
      message: '缺少活动ID'
    };
  }
  
  try {
    const result = await activityCollection.doc(activityId).get();
    
    if (!result.data) {
      return {
        code: 404,
        message: '活动不存在'
      };
    }
    
    return {
      code: 200,
      message: '获取活动详情成功',
      data: result.data
    };
  } catch (error) {
    console.error('获取活动详情失败:', error);
    return {
      code: 500,
      message: '获取活动详情失败',
      error: error.message
    };
  }
}

/**
 * 参与活动
 */
async function joinActivity(data, context) {
  const { activityId } = data;
  const { uid } = context;
  
  // 验证参数
  if (!activityId) {
    return {
      code: 400,
      message: '缺少活动ID'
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
    // 获取活动信息
    const activity = await activityCollection.doc(activityId).get();
    if (!activity.data) {
      return {
        code: 404,
        message: '活动不存在'
      };
    }
    
    // 检查是否已经参与
    if (activity.data.participants.includes(uid)) {
      return {
        code: 400,
        message: '您已经参与了该活动'
      };
    }
    
    // 更新活动信息
    const result = await activityCollection.doc(activityId).update({
      participants: db.command.push(uid),
      participantCount: activity.data.participantCount + 1
    });
    
    return {
      code: 200,
      message: '参与活动成功'
    };
  } catch (error) {
    console.error('参与活动失败:', error);
    return {
      code: 500,
      message: '参与活动失败',
      error: error.message
    };
  }
}

/**
 * 取消参与活动
 */
async function cancelJoin(data, context) {
  const { activityId } = data;
  const { uid } = context;
  
  // 验证参数
  if (!activityId) {
    return {
      code: 400,
      message: '缺少活动ID'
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
    // 获取活动信息
    const activity = await activityCollection.doc(activityId).get();
    if (!activity.data) {
      return {
        code: 404,
        message: '活动不存在'
      };
    }
    
    // 检查是否已经参与
    if (!activity.data.participants.includes(uid)) {
      return {
        code: 400,
        message: '您还没有参与该活动'
      };
    }
    
    // 更新活动信息
    const result = await activityCollection.doc(activityId).update({
      participants: db.command.pull(uid),
      participantCount: Math.max(0, activity.data.participantCount - 1)
    });
    
    return {
      code: 200,
      message: '取消参与成功'
    };
  } catch (error) {
    console.error('取消参与失败:', error);
    return {
      code: 500,
      message: '取消参与失败',
      error: error.message
    };
  }
}
