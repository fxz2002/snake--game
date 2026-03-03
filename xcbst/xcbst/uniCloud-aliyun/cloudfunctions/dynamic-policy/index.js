'use strict';

const db = uniCloud.database();
const policyCollection = db.collection('dynamic_policy');

/**
 * 村务公开云函数
 * 提供政策的获取列表、获取详情、搜索功能
 */
exports.main = async (event, context) => {
  const { action, data } = event;
  
  try {
    switch (action) {
      case '获取政策列表':
        return await getPolicyList(data);
      case '获取政策详情':
        return await getPolicyDetail(data);
      case '搜索政策':
        return await searchPolicy(data);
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
 * 获取政策列表
 */
async function getPolicyList(data) {
  const { page = 1, pageSize = 10, type } = data;
  
  try {
    let query = policyCollection;
    
    // 按类型筛选
    if (type) {
      query = query.where({ type });
    }
    
    // 计算总数
    const totalResult = await query.count();
    const total = totalResult.total;
    
    // 分页查询
    const result = await query
      .orderBy('publishTime', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();
    
    return {
      code: 200,
      message: '获取政策列表成功',
      data: {
        list: result.data,
        total,
        page,
        pageSize
      }
    };
  } catch (error) {
    console.error('获取政策列表失败:', error);
    return {
      code: 500,
      message: '获取政策列表失败',
      error: error.message
    };
  }
}

/**
 * 获取政策详情
 */
async function getPolicyDetail(data) {
  const { policyId } = data;
  
  if (!policyId) {
    return {
      code: 400,
      message: '缺少政策ID'
    };
  }
  
  try {
    const result = await policyCollection.doc(policyId).get();
    
    if (!result.data) {
      return {
        code: 404,
        message: '政策不存在'
      };
    }
    
    return {
      code: 200,
      message: '获取政策详情成功',
      data: result.data
    };
  } catch (error) {
    console.error('获取政策详情失败:', error);
    return {
      code: 500,
      message: '获取政策详情失败',
      error: error.message
    };
  }
}

/**
 * 搜索政策
 */
async function searchPolicy(data) {
  const { keyword, page = 1, pageSize = 10 } = data;
  
  if (!keyword) {
    return {
      code: 400,
      message: '缺少搜索关键词'
    };
  }
  
  try {
    // 使用正则表达式搜索标题和内容
    const regex = new RegExp(keyword, 'i');
    const query = policyCollection.where({
      $or: [
        { title: db.RegExp(regex) },
        { content: db.RegExp(regex) }
      ]
    });
    
    // 计算总数
    const totalResult = await query.count();
    const total = totalResult.total;
    
    // 分页查询
    const result = await query
      .orderBy('publishTime', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();
    
    return {
      code: 200,
      message: '搜索政策成功',
      data: {
        list: result.data,
        total,
        page,
        pageSize
      }
    };
  } catch (error) {
    console.error('搜索政策失败:', error);
    return {
      code: 500,
      message: '搜索政策失败',
      error: error.message
    };
  }
}
