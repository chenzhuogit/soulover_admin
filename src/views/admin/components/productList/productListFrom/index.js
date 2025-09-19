import Element from 'element-ui';
import '@/assets/styles/element-variables.scss';
import productListComponent from './index.vue';
import Vue from 'vue';
import Cookies from 'js-cookie';

Vue.use(Element, {
   size: Cookies.get('size') || 'medium', // set element-ui default size
});
const uploadDialog = {};
uploadDialog.install = function (Vue, options) {
   const ToastConstructor = Vue.extend(productListComponent);
   // 生成一个该子类的实例
   const instance = new ToastConstructor();
   instance.$mount(document.createElement('div'));
   document.body.appendChild(instance.$el);
   Vue.prototype.$modalProductList = function (callback, multiple = true, checkedRows, modal = true) {
      instance.visible = true;
      instance.callback = callback;
      instance.multiple = multiple;
      instance.checkedRows = checkedRows;
      instance.modal = modal;
   };
};
export default uploadDialog;
