<template>
   <div style="margin-top: 10px; text-align: left">
      <el-form :model="dialogForm" ref="dialogForm" :rules="rules">
         <el-form-item label="服务名称：" prop="productName" :label-width="formLabelWidth">
            <el-input v-model="productName" placeholder="请输入名称" style="width:100%;" disabled></el-input>
         </el-form-item>
         <el-form-item label="用户昵称：" prop="userName" :label-width="formLabelWidth">
            <el-input v-model="dialogForm.userName" placeholder="请输入用户昵称" style="width:100%;"></el-input>
         </el-form-item>
         <el-form-item label="头像：" prop="avatar" :label-width="formLabelWidth">
            <upload-image v-model="dialogForm.avatar" :boxSize="{width: '60px', height: '60px'}" :multiple="false"/>
         </el-form-item>
         <el-form-item label="评论图片：" :label-width="formLabelWidth">
            <upload-image v-model="imageList" :multiple="true" :limit="6" :modelName="'comment'"
                          :boxSize="{width: '60px', height: '60px'}"/>
         </el-form-item>
         <!--<el-form-item label="满意度：" prop="score" :label-width="formLabelWidth">
            <el-select v-model="dialogForm.score"  clearable size="medium">
               <el-option label="★ ★ ★ ★ ★" :value="5"/>
               <el-option label="★ ★ ★ ★" :value="4"/>
               <el-option label="★ ★ ★" :value="3"/>
               <el-option label="★ ★" :value="2"/>
               <el-option label="★" :value="1"/>
            </el-select>
         </el-form-item>-->
         <el-form-item label="满意度：" prop="score" :label-width="formLabelWidth">
            <el-rate v-model="dialogForm.score" style="margin-top: 9px"></el-rate>
         </el-form-item>
         <el-form-item label="评论内容：" prop="content" :label-width="formLabelWidth">
            <el-input v-model="dialogForm.content" type="textarea" :rows="4" maxlength="100"
                      show-word-limit placeholder="100字以内"></el-input>
         </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer dialog-bottom">
         <el-button @click="hideDialog">取 消</el-button>
         <el-button type="primary" @click="handleCreateSubmit()">确 定</el-button>
      </div>

   </div>
</template>

<script>
   export default {
      name: 'CommentFakeForm',
      props: {
         currentRow: {
            type: Object,
            default: null
         },
         keyNum: {
            type: Number,
            default: 0
         },
      },
      data() {
         return {
            dialogEditVisible: true,
            dialogCreateVisible: false,
            formLabelWidth: '100px',

            productName: '',
            imageList: [],

            dialogForm: {
               userName: '',
               productId: '',
               avatar: '',
               content: '',
               images: '',
               score: 5,
            },
            rules: {
               userName: [
                  { required: true, message: "请输入用户昵称", trigger: "blur" }
               ],
               avatar: [
                  { required: true, message: "请上传用户头像", trigger: "blur" }
               ],
               content: [
                  { required: true, message: "请输入评论内容", trigger: "blur" }
               ]
            },
         }
      },
      mounted() {

      },
      watch: {
         currentRow: {
            handler: function(val, oldVal) {
               this.dialogForm.productId = val.id;
               this.productName = val.name;
            },
            immediate: true
         },
         keyNum: {
            deep: true,
            handler(val) {
               if( val > 0 ) {
                  this.resetForm('dialogForm');
                  this.dialogForm.avatar = '';
                  this.imageList = [];
               }
            }
         },
      },
      methods: {
         handleCreateSubmit() {
            this.handleSubmit('/api/admin/comment/commentFake/insert')
         },
         handleSubmit(url) {
            if (this.validateForm()) {
               this.dialogForm.images = this.imageList.toString();
               this.request({
                  url: url,
                  method: 'post',
                  data: this.dialogForm
               }).then(res => {
                  this.msgResponse(res)
                  setTimeout(() => {
                     this.hideDialog()
                  }, 500)
               }).then(() => {
                  this.$emit('getList');
               }).catch(() => {

               })
            }
         },
         validateForm() {
            let validate = false
            this.$refs.dialogForm.validate(valid => {
               validate = valid
            })
            return validate
         },
         hideDialog() {
            this.$msgbox.close();
         },
      }
   }
</script>

<style lang="scss">


</style>
