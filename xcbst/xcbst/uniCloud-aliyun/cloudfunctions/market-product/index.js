'use strict';

const db = uniCloud.database();
const productCollection = db.collection('market_product');

/**
 * 农产品/手工艺品云函数
 * 提供产品的创建、获取列表、获取详情、更新、删除功能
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
    const needLoginActions = ['创建产品', '更新产品', '删除产品'];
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
      case '创建产品':
        return await createProduct(data, userContext);
      case '获取产品列表':
        return await getProductList(data);
      case '获取产品详情':
        return await getProductDetail(data);
      case '更新产品':
        return await updateProduct(data, userContext);
      case '删除产品':
        return await deleteProduct(data, userContext);
      case '获取一村一品产品列表':
        return await getVillageProducts(data);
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
 * 创建产品
 */
async function createProduct(data, context) {
  const { name, category, description, price, stock, image, video, story, village, isVillageProduct } = data;
  const { uid, userInfo } = context;
  
  // 验证参数
  if (!name || !category || !description || !price) {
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
    // 构建产品数据
    const productData = {
      name,
      category,
      description,
      price,
      stock: stock || 0,
      image: image || [],
      video,
      story,
      village,
      isVillageProduct: isVillageProduct || false,
      sales: 0,
      views: 0,
      authorId: uid,
      authorName: userInfo.nickname || '用户',
      authorAvatar: userInfo.avatar || '',
      createTime: new Date(),
      updateTime: new Date()
    };
    
    // 插入数据
    const result = await productCollection.add(productData);
    
    return {
      code: 200,
      message: '产品创建成功',
      data: {
        productId: result.id
      }
    };
  } catch (error) {
    console.error('创建产品失败:', error);
    return {
      code: 500,
      message: '创建产品失败',
      error: error.message
    };
  }
}

/**
 * 获取产品列表
 */
async function getProductList(data) {
  const { page = 1, pageSize = 10, category, village } = data;
  
  try {
    // 构建查询条件
    let query = productCollection;
    if (category) {
      query = query.where({ category });
    }
    if (village) {
      query = query.where({ village });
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
      message: '获取产品列表成功',
      data: {
        list: result.data,
        total,
        page,
        pageSize
      }
    };
  } catch (error) {
    console.error('获取产品列表失败:', error);
    return {
      code: 500,
      message: '获取产品列表失败',
      error: error.message
    };
  }
}

/**
 * 获取产品详情
 */
async function getProductDetail(data) {
  const { productId } = data;
  
  // 验证参数
  if (!productId) {
    return {
      code: 400,
      message: '缺少产品ID'
    };
  }
  
  try {
    // 获取产品信息
    const product = await productCollection.doc(productId).get();
    if (!product.data) {
      return {
        code: 404,
        message: '产品不存在'
      };
    }
    
    // 增加浏览量
    await productCollection.doc(productId).update({
      views: product.data.views + 1
    });
    
    return {
      code: 200,
      message: '获取产品详情成功',
      data: product.data
    };
  } catch (error) {
    console.error('获取产品详情失败:', error);
    return {
      code: 500,
      message: '获取产品详情失败',
      error: error.message
    };
  }
}

/**
 * 更新产品
 */
async function updateProduct(data, context) {
  const { productId, name, category, description, price, stock, image, video, story, village, isVillageProduct } = data;
  const { uid } = context;
  
  // 验证参数
  if (!productId) {
    return {
      code: 400,
      message: '缺少产品ID'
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
    // 获取产品信息
    const product = await productCollection.doc(productId).get();
    if (!product.data) {
      return {
        code: 404,
        message: '产品不存在'
      };
    }
    
    // 验证权限
    if (product.data.authorId !== uid) {
      return {
        code: 403,
        message: '无权限修改此产品'
      };
    }
    
    // 构建更新数据
    const updateData = {
      updateTime: new Date()
    };
    
    if (name !== undefined) updateData.name = name;
    if (category !== undefined) updateData.category = category;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = price;
    if (stock !== undefined) updateData.stock = stock;
    if (image !== undefined) updateData.image = image;
    if (video !== undefined) updateData.video = video;
    if (story !== undefined) updateData.story = story;
    if (village !== undefined) updateData.village = village;
    if (isVillageProduct !== undefined) updateData.isVillageProduct = isVillageProduct;
    
    // 更新产品
    await productCollection.doc(productId).update(updateData);
    
    return {
      code: 200,
      message: '产品更新成功'
    };
  } catch (error) {
    console.error('更新产品失败:', error);
    return {
      code: 500,
      message: '更新产品失败',
      error: error.message
    };
  }
}

/**
 * 删除产品
 */
async function deleteProduct(data, context) {
  const { productId } = data;
  const { uid } = context;
  
  // 验证参数
  if (!productId) {
    return {
      code: 400,
      message: '缺少产品ID'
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
    // 获取产品信息
    const product = await productCollection.doc(productId).get();
    if (!product.data) {
      return {
        code: 404,
        message: '产品不存在'
      };
    }
    
    // 验证权限
    if (product.data.authorId !== uid) {
      return {
        code: 403,
        message: '无权限删除此产品'
      };
    }
    
    // 删除产品
    await productCollection.doc(productId).remove();
    
    return {
      code: 200,
      message: '产品删除成功'
    };
  } catch (error) {
    console.error('删除产品失败:', error);
    return {
      code: 500,
      message: '删除产品失败',
      error: error.message
    };
  }
}

/**
 * 获取一村一品产品列表
 */
async function getVillageProducts(data) {
  const { village, page = 1, pageSize = 10 } = data;
  
  try {
    // 构建查询条件
    let query = productCollection.where({ isVillageProduct: true });
    if (village) {
      query = query.where({ village });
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
      message: '获取一村一品产品列表成功',
      data: {
        list: result.data,
        total,
        page,
        pageSize
      }
    };
  } catch (error) {
    console.error('获取一村一品产品列表失败:', error);
    return {
      code: 500,
      message: '获取一村一品产品列表失败',
      error: error.message
    };
  }
}
