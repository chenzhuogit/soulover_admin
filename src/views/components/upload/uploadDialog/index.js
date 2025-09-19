import Element from 'element-ui';
import '@/assets/styles/element-variables.scss';
import uploadDialogComponent from './index.vue';
import Vue from 'vue';
import Cookies from 'js-cookie';
Vue.use(Element, {
  size: Cookies.get('size') || 'medium', // set element-ui default size
});
const uploadDialog = {};
uploadDialog.install = function (Vue, options) {
  const ToastConstructor = Vue.extend(uploadDialogComponent);
  // 生成一个该子类的实例
  const instance = new ToastConstructor();
  instance.$mount(document.createElement('div'));
  document.body.appendChild(instance.$el);
  Vue.prototype.$showUploadDialog = function (callback, multiple, modelName, modal) {
    instance.visible = true;
    instance.callback = callback;
    instance.multiple = multiple;
    instance.modelName = modelName;
    instance.modal =  modal == null ? true : modal;
  };
};
export default uploadDialog;
