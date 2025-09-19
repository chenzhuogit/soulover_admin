import request from '@/utils/request'

// 查询渠道管理列表
export function listChannel_info(query) {
  return request({
    url: '/system/channel_info/list',
    method: 'get',
    params: query
  })
}

// 查询渠道管理详细
export function getChannel_info(id) {
  return request({
    url: '/system/channel_info/' + id,
    method: 'get'
  })
}

// 新增渠道管理
export function addChannel_info(data) {
  return request({
    url: '/system/channel_info',
    method: 'post',
    data: data
  })
}

// 修改渠道管理
export function updateChannel_info(data) {
  return request({
    url: '/system/channel_info',
    method: 'put',
    data: data
  })
}

// 删除渠道管理
export function delChannel_info(id) {
  return request({
    url: '/system/channel_info/' + id,
    method: 'delete'
  })
}
