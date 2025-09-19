<template>
   <div>
      <!-- 使用素材库 -->
      <div v-if="mode==='attachment'">
         <div class="acea-row" v-if="multiple">
            <div class="picture" v-for="(item, index) in imageList" :style="boxSize" :key="index"
                 :draggable="draggable"
                 @dragstart="handleDragStart($event, item)"
                 @dragover="handleDragOver($event, item)"
                 @dragenter="handleDragEnter($event, item)"
                 @dragend="handleDragEnd($event, item)">
               <img :src="item" :style="fit"/>
               <span class="shadows"></span>
               <div class="op-icons">
                  <i class="el-icon-zoom-in el-icon-zoom-in" style="margin-right: 10px" @click="handlePreview(index)" />
                  <i class="el-icon-delete el-icon-del" style="margin-left: 1px" @click="handleRemove(index)" />
               </div>
            </div>
            <div class="upLoadPicBox" @click="showDialog" v-show="imageList.length < limit">
               <div class="upLoad" :style="boxSize">
                  <i class="el-icon-camera cameraIconfont"/>
               </div>
            </div>
         </div>
         <div class="upLoadPicBox" @click="showDialog" v-else>
            <div v-if="image" class="picture" :style="boxSize">
               <img :src="image" :style="fit"/>
               <span class="shadows"></span>
               <div class="op-icons">
                  <i class="el-icon-zoom-in el-icon-zoom-in" style="margin-right: 10px" @click.prevent.stop="handlePreview2" />
                  <i class="el-icon-delete el-icon-del" style="margin-left: 1px" @click.prevent.stop="handleRemove2" />
               </div>
            </div>
            <div v-else class="upLoad" :style="boxSize">
               <i class="el-icon-camera cameraIconfont"/>
            </div>
         </div>
         <el-dialog title="上传图片"
                    width="950px"
                    append-to-body
                    :visible.sync="visible"
                    :modal="modal"
                    :before-close="handleClose">

            <image-matters v-if="visible" :imageSize="imageSize" :pageSizes="pageSizes" :multiple="multiple"
                           :modelName="modelName" @getImage="getImage"/>
         </el-dialog>
      </div>
      <!-- 使用Element-ui原生组件上传 -->
      <div v-else>
         <div class="acea-row" v-if="multiple">
            <div class="picture" v-for="(item, index) in imageList" :style="boxSize" :key="index"
                 draggable="true"
                 @dragstart="handleDragStart($event, item)"
                 @dragover="handleDragOver($event, item)"
                 @dragenter="handleDragEnter($event, item)"
                 @dragend="handleDragEnd($event, item)">
               <img :src="item" :style="fit"/>
               <span class="shadows"></span>
               <div class="op-icons">
                  <i class="el-icon-zoom-in el-icon-zoom-in" style="margin-right: 10px" @click="handleImagePreview(index)" />
                  <i class="el-icon-delete el-icon-del" style="margin-left: 1px" @click="handleRemove(index)" />
               </div>
            </div>
            <div class="upLoadPicBox" v-show="imageList.length < limit">
               <div class="upLoad" :style="boxSize">
                  <el-upload style="font-size: 25px"
                             :headers="headers"
                             :action="uploadPath"
                             :data="{model: modelName}"
                             :show-file-list="false"
                             :on-success="uploadSuccess2"
                             :on-progress="onProgress2">
                     <el-progress v-if="percentage2 > 0 && percentage2 < 100"
                                  :width="70" :height="70" type="circle"
                                  :percentage="percentage2"></el-progress>
                     <i v-else class="el-icon-camera cameraIconfont"></i>
                  </el-upload>
               </div>
            </div>
         </div>
         <div class="upLoadPicBox" v-else>
            <el-upload style="font-size: 25px"
                       :headers="headers"
                       :action="uploadPath"
                       :data="{model: modelName}"
                       :show-file-list="false"
                       :on-success="uploadSuccess"
                       :on-progress="onProgress">
               <div v-if="percentage === 0 || percentage === 100">
                  <div v-if="image" class="picture" :style="boxSize">
                     <img :src="image" :style="fit"/>
                     <span class="shadows"></span>
                     <div class="op-icons">
                        <i class="el-icon-zoom-in el-icon-zoom-in" style="margin-right: 10px" @click.prevent.stop="handlePreview2" />
                        <i class="el-icon-delete el-icon-del" style="margin-left: 1px" @click.prevent.stop="handleRemove2" />
                     </div>
                  </div>
                  <div v-else class="upLoad" :style="boxSize">
                     <i class="el-icon-camera cameraIconfont"/>
                  </div>
               </div>
               <div v-if="percentage > 0 && percentage < 100">
                  <el-progress :width="progressWidth" type="circle" :percentage="percentage">
                  </el-progress>
               </div>
            </el-upload>
         </div>
      </div>

      <el-dialog :visible.sync="previewVisible" title="预览" width="800" append-to-body>
         <img :src="previewImageUrl" style="display: block; max-width: 100%; margin: 0 auto" />
      </el-dialog>
   </div>
</template>

<script>
   import ImageMatters from '@/views/components/upload/imageMatters/index.vue'
   import { getToken } from "@/utils/auth";

   export default {
      name: 'UploadImage',
      components: { ImageMatters },
      props: {
         value: {},
         multiple: {
            type: Boolean,
            default: false
         },
         modelName: {
            type: String,
            default: ''
         },
         limit: {
            type: Number,
            default: 10
         },
         boxSize: {
            type: Object,
            default: () => ({
               width: '60px',
               height: '60px'
            })
         },
         //上传方式：attachment 使用素材库 否则为Element-ui原生组件上传
         mode: {
            type: String,
            default: 'el-upload'
         },
         //object-fit属性：fill / contain / cover / none / scale-down
         fit: {
            type: Object,
            default: () => ({
               objectFit: 'cover'
            })
         },
         //是否可拖拽
         draggable: {
            type: Boolean,
            default: true
         },
      },
      data() {
         return {
            headers: {Authorization: "Bearer " + getToken()},

            previewImageUrl: '',
            previewVisible: false,
            visible: false,
            modal: true,         //是否需要遮罩层

            image: '',
            imageList: [],
            percentage: 0,          //进度条
            percentage2: 0,         //进度条
            progressWidth: 60,

            imageSize: {
               width: '80px',
               height: '80px'
            },
            pageSizes: [20, 30, 40, 50],

            uploadPath: process.env.VUE_APP_BASE_API + '/api/common/upload/image/a',   //这里不从mapGetters取路径
         }
      },
      beforeMount() {
         /*if (this.multiple) {
            // 接收 v-model 数据
            if (this.value) {
               //    this.imageList = JSON.parse(this.value)
               this.imageList = this.value
            }
         } else {
            // 接收 v-model 数据
            if (this.value) {
               this.image = this.value
            }
         }*/

         let idx = this.boxSize.width.indexOf('px');
         this.progressWidth = Number(this.boxSize.width.substring(0, idx))
      },
      watch: {
         value: {
            handler: function(val, oldVal) {
               if (this.multiple) {
                  // 接收 v-model 数据
                  if (val) {
                     //    this.imageList = JSON.parse(this.value)
                     this.imageList = val
                  } else {
                     this.imageList = [];
                  }
               } else {
                  // 接收 v-model 数据
                  if (val) {
                     this.image = val
                  } else {
                     this.image = '';
                  }
               }

               let idx = this.boxSize.width.indexOf('px');
               this.progressWidth = Number(this.boxSize.width.substring(0, idx))
            },
            immediate: true
         },

      },
      methods: {
         handleClose() {
            this.visible = false
         },
         getImage(img) {
            if (this.multiple) {
               img.forEach(item => {
                  if (this.imageList.indexOf(item.sattDir) === -1) {
                     this.imageList.push(item.sattDir)
                  }
               })
               this.$emit('input', this.imageList)
            } else {
               this.image = img[0].sattDir
               this.$emit('input', this.image)
            }
            this.visible = false
         },
         showDialog() {
            this.visible = true
         },
         // 预览
         handlePreview(index) {
            this.previewImageUrl = this.imageList[index];
            this.previewVisible = true;
         },
         handleRemove(i) {
            this.imageList.splice(i, 1)
            //   this.$emit('input', JSON.stringify(this.imageList))
            this.$emit('input', this.imageList)
         },
         // 预览
         handlePreview2() {
            this.previewImageUrl = this.image;
            this.previewVisible = true;
         },
         handleRemove2() {
            this.image = '';
            this.$emit('input', this.image)
         },
         // 移动
         handleDragStart(e, item) {
            if(this.draggable) {
               this.dragging = item
            }
         },
         handleDragEnd(e, item) {
            if(this.draggable) {
               this.dragging = null
            }
         },
         handleDragOver(e) {
            if(this.draggable) {
               e.dataTransfer.dropEffect = 'move'
            }
         },
         handleDragEnter(e, item) {
            if(!this.draggable) return;

            e.dataTransfer.effectAllowed = 'move'
            if (item === this.dragging) {
               return
            }
            const newItems = [...this.imageList]
            const src = newItems.indexOf(this.dragging)
            const dst = newItems.indexOf(item)
            newItems.splice(dst, 0, ...newItems.splice(src, 1))
            this.imageList = newItems
            this.$emit('input', this.imageList)
         },

         //上传成功
         uploadSuccess(res) {
            if(res.code === 200) {
               this.image = res.data.url;
               this.$emit('input', this.image)
            } else {
               this.msgError(res.msg)
            }
         },
         uploadSuccess2(res) {
            if(res.code === 200) {
               this.imageList.push(res.data.url)
               this.$emit('input', this.imageList)
            } else {
               this.msgError(res.msg)
            }
         },
         onProgress(event, file, fileList) {
          //  console.log('event, file, fileList', parseInt(event.percent))
            this.percentage = parseInt(event.percent)
         },
         onProgress2(event, file, fileList) {
         //   console.log('event, file, fileList', parseInt(event.percent))
            this.percentage2 = parseInt(event.percent)
         }
      }
   }

</script>

<style scoped lang="scss">
   .picture {
      width: 60px;
      height: 60px;
      border: 1px dotted rgba(0, 0, 0, 0.1);
      margin-right: 10px;
      position: relative;
      border-radius: 4px;

      img {
         width: 100%;
         height: 100%;
         border-radius: 4px;
      }
   }

   .shadows {
      position: absolute;
      top: 0;
      left: 0;
      display: none;
   }

   .op-icons {
      position: absolute;
      top: 0;
      left: 0;
      display: none;
   }

   .el-icon-zoom-in,.el-icon-del {
      font-size: 20px;
      color: #fff;
      cursor: pointer;
   }

   .picture:hover .shadows {
      width: 100%;
      height: 100%;
      background: #000;
      opacity: 0.4;
      border-radius: 4px;
      display: flex; /* 设置容器为Flex布局 */
      justify-content: center; /* 水平居中对齐子项目 */
      align-items: center;
   }

   .picture:hover .op-icons {
      width: 100%;
      height: 100%;
      display: flex; /* 设置容器为Flex布局 */
      justify-content: center; /* 水平居中对齐子项目 */
      align-items: center;
   }
</style>
