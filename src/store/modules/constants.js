const state = {
   RECOMMEND_SPECIAL: 0,              //专题
   RECOMMEND_NEWS: 1,                 //新闻
   RECOMMEND_LINK: 3,                 //自定义跳转
   RECOMMEND_PRODUCT: 4,              //商品
   RECOMMEND_WORKER: 6,               //咨询师
   RECOMMEND_SPECIAL_SOURCE: 10,      //素材
   RECOMMEND_HOME_AD: 13,             //首页广告
   RECOMMEND_BG_IMAGE: 99,            //其他

   CATEGORY_HOME_RECOMMEND: 0,         //前端首页推荐
   CATEGORY_HOME_ICON: 1,              //首页导航
   CATEGORY_MY_RECOMMEND: 2,           //个人中心菜单
   CATEGORY_HOME_BANNER: 3,            //首页轮播图
   CATEGORY_ELSE: 9,                   //其他

   SUNDAY: 1,              //星期日
   MONDAY: 2,              //星期一
   TUESDAY: 3,             //星期二
   WEDNESDAY: 4,           //星期三
   THURSDAY: 5,            //星期四
   FRIDAY: 6,              //星期五
   SATURDAY: 7,            //星期六

   ORDER_TYPE_PRODUCT: 1,     // 购买服务订单
   ORDER_TYPE_VIP: 2,         // 购买会员订单
   ORDER_TYPE_RECHARGE: 3,    // 充值订单
   ORDER_TYPE_PSYCHIC: 4,     // 咨询服务订单
   ORDER_TYPE_SPECIAL: 5,     // 购买专题订单

   OP_TYPE_QUERY: 0,          //操作类型：查询
   OP_TYPE_CREATE: 1,         //操作类型：新增
   OP_TYPE_EDIT: 2,           //操作类型：编辑
   OP_TYPE_DELETE: 3,         //操作类型：删除

   UPLOAD_PATH: process.env.VUE_APP_BASE_API + '/api/common/upload/image/a',
}

const mutations = {}

const actions = {}

export default {
   namespaced: true,
   state,
   mutations,
   actions
}
