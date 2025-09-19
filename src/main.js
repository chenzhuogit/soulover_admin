import Vue from 'vue'

import Cookies from 'js-cookie'

import ElementUI from 'element-ui'
import './assets/styles/element-variables.scss'

import '@/assets/iconfont/iconfont';
import '@/assets/iconfont/iconfont.css';
import '@/assets/styles/index.scss' // global css
import '@/assets/styles/ruoyi.scss' // ruoyi css
import App from './App'
import store from './store'
import router from './router'
import directive from './directive' // directive
import plugins from './plugins' // plugins
import {download} from '@/utils/request'
import request from '@/utils/request';

import './assets/icons' // icon
import './permission' // permission control
import {getDicts} from "@/api/system/dict/data";
import {getConfigKey} from "@/api/system/config";
import {
   parseTime,
   resetForm,
   addDateRange,
   selectDictLabel,
   selectDictLabels,
   handleTree,
   isEmpty,
   normalizer
} from "@/utils/ruoyi";
// 分页组件
import Pagination from "@/components/Pagination";
// 自定义表格工具组件
import RightToolbar from "@/components/RightToolbar"
// 富文本组件
import Editor from "@/components/Editor"
// 文件上传组件
import FileUpload from "@/components/FileUpload"
// 图片上传组件
import ImageUpload from "@/components/ImageUpload"
// 图片预览组件
import ImagePreview from "@/components/ImagePreview"
// 字典标签组件
import DictTag from '@/components/DictTag'
// 头部标签组件
import VueMeta from 'vue-meta'
// 字典数据组件
import DictData from '@/components/DictData'
// JwChat聊天框组件
import JwChat from 'jwchat';
// 图片管理弹窗
import uploadDialog from '@/views/components/upload/uploadDialog'
//图片上传组件
import UploadImage from '@/views/components/upload/uploadImage/index'
// 选择商品列表
import ProductListFrom from '@/views/admin/components/productList/productListFrom'
// 选择优惠券列表
import CouponListFrom from '@/views/admin/components/couponList/couponListFrom'

// 懒加载
import VueLazyload from 'vue-lazyload'

// 全局方法挂载
Vue.prototype.getDicts = getDicts
Vue.prototype.getConfigKey = getConfigKey
Vue.prototype.parseTime = parseTime
Vue.prototype.resetForm = resetForm
Vue.prototype.addDateRange = addDateRange
Vue.prototype.selectDictLabel = selectDictLabel
Vue.prototype.selectDictLabels = selectDictLabels
Vue.prototype.download = download
Vue.prototype.handleTree = handleTree
Vue.prototype.isEmpty = isEmpty
Vue.prototype.normalizer = normalizer
Vue.prototype.request = request;

Vue.prototype.msgSuccess = function (msg) {
   this.$message({showClose: true, message: msg, type: "success"});
}

Vue.prototype.msgWarning = function (msg) {
   this.$message({showClose: true, message: msg, type: "warning"});
}

Vue.prototype.msgError = function (msg) {
   this.$message({showClose: true, message: msg, type: "error"});
}

Vue.prototype.msgInfo = function (msg) {
   this.$message.info(msg);
}

Vue.prototype.msgResponse = function (response) {
   if (response.code === 200) {
      this.msgSuccess("操作成功")
   } else {
      this.msgError(response.msg);
   }
}

// 全局组件挂载
Vue.component('DictTag', DictTag)
Vue.component('Pagination', Pagination)
Vue.component('RightToolbar', RightToolbar)
Vue.component('Editor', Editor)
Vue.component('FileUpload', FileUpload)
Vue.component('ImageUpload', ImageUpload)
Vue.component('ImagePreview', ImagePreview)
Vue.component('UploadImage', UploadImage)

Vue.use(directive)
Vue.use(plugins)
Vue.use(VueMeta)
Vue.use(JwChat)
Vue.use(uploadDialog);
Vue.use(ProductListFrom);
Vue.use(CouponListFrom);
DictData.install()

Vue.use(VueLazyload, {
   preLoad: 1.3,
   error: require('./assets/images/no.png'),
   loading: require('./assets/images/moren.jpg'),
   attempt: 1,
   listenEvents: ['scroll', 'wheel', 'mousewheel', 'resize', 'animationend', 'transitionend', 'touchmove']
})

/**
 * If you don't want to use mock-server
 * you want to use MockJs for mock api
 * you can execute: mockXHR()
 *
 * Currently MockJs will be used in the production environment,
 * please remove it before going online! ! !
 */

Vue.use(ElementUI, {
   size: Cookies.get('size') || 'medium' // set element-ui default size
})

Vue.config.productionTip = false

// 带有斑马纹
ElementUI.Table.props.stripe = {
   default: true,
   type: Boolean
}

// 带有边框
ElementUI.Table.props.border = {
   default: true,
   type: Boolean
}

new Vue({
   el: '#app',
   router,
   store,
   render: h => h(App)
})
