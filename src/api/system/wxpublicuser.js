import request from '@/utils/request'

// 查询微信公众号用户列表
export function listWxpublicuser(query) {
  return request({
    url: '/system/wxpublicuser/list',
    method: 'get',
    params: query
  })
}

// 查询微信公众号用户详细
export function getWxpublicuser(id) {
  return request({
    url: '/system/wxpublicuser/' + id,
    method: 'get'
  })
}

// 新增微信公众号用户
export function addWxpublicuser(data) {
  return request({
    url: '/system/wxpublicuser',
    method: 'post',
    data: data
  })
}

// 修改微信公众号用户
export function updateWxpublicuser(data) {
  return request({
    url: '/system/wxpublicuser',
    method: 'put',
    data: data
  })
}

// 删除微信公众号用户
export function delWxpublicuser(id) {
  return request({
    url: '/system/wxpublicuser/' + id,
    method: 'delete'
  })
}
