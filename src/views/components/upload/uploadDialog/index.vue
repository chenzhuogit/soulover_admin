<template>
   <div>
      <el-dialog
         title="上传图片"
         width="950px"
         append-to-body
         :visible.sync="visible"
         :modal="modal"
         :before-close="handleClose">

         <image-matters v-if="visible" :imageSize="imageSize" :pageSizes="pageSizes" :multiple="multiple" :modelName="modelName" @getImage="getImage"/>
      </el-dialog>
   </div>
</template>

<script>
   import ImageMatters from '@/views/components/upload/imageMatters/index.vue'

   export default {
      name: 'UploadDialog',
      components: { ImageMatters },
      data() {
         return {
            visible: false,
            callback: function() { },
            modelName: '',
            multiple: false,     //是否多选
            modal: true,         //是否需要遮罩层

            imageSize: {
               width: '80px',
               height: '80px'
            },
            pageSizes: [20, 30, 40, 50]
         }
      },
      methods: {
         handleClose() {
            this.visible = false
         },
         getImage(img) {
            this.callback(img)
            this.visible = false
         }
      }
   }
</script>

<style lang="scss">
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }

</style>
