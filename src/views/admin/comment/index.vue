<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
         <el-form-item label="是否回复" prop="isReply">
            <el-select v-model="queryParams.isReply" placeholder="请选择状态" clearable size="small"
                       @change="handleQuery" style="width: 145px">
               <el-option label="未回复" :value="0"/>
               <el-option label="已回复" :value="1"/>
            </el-select>
         </el-form-item>

         <el-form-item label="用户ID" prop="userId">
            <el-input
               style="width: 145px"
               v-model="queryParams.userId"
               placeholder="请输入用户ID"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item label="服务信息" prop="title">
            <el-input
               v-model="queryParams.title"
               placeholder="请输入服务名称、编号"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item label="内容搜索" prop="content">
            <el-input
               v-model="queryParams.content"
               placeholder="请输入评论内容"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
         </el-form-item>
      </el-form>

      <el-table v-loading="loading" :data="tableData.list"
                @selection-change="handleSelectionChange"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">
         <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->
         <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->

         <el-table-column type="index" label="编号" fixed='left' width="60"
                          :index="(i) => this.queryParams.pageSize * this.queryParams.pageNum - (this.queryParams.pageSize - i - 1)">
         </el-table-column>

         <el-table-column prop="userName" label="用户昵称" min-width="120" show-overflow-tooltip>
            <template slot-scope="scope">
               <div>{{ scope.row.userName }}</div>
               <div>ID:{{ scope.row.userId }}</div>
            </template>
         </el-table-column>

         <el-table-column prop="productName" label="专题名称" min-width="150">
            <template slot-scope="scope">
               <el-popover placement="top-start" width="80" trigger="hover" :content="'编号：' + scope.row.productId">
                  <span slot="reference"
                        style="display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 2;overflow: hidden;">
                      {{scope.row.productName}}
                  </span>
               </el-popover>
            </template>
         </el-table-column>

         <el-table-column prop="score" label="评分" min-width="80">
         </el-table-column>

         <el-table-column prop="content" label="评论内容" min-width="200">
            <template slot-scope="scope">
               <el-popover placement="top-start" width="300" trigger="hover" :content="scope.row.content">
                  <span slot="reference"
                        style="display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 2;overflow: hidden;">
                     {{scope.row.content}}
                  </span>
               </el-popover>
               <div v-if="scope.row.images">
                  <span v-for="(item,index) in scope.row.images.split(',')" :key="index">
                     <el-image :src="item" fit="cover" :preview-src-list="scope.row.images.split(',')"
                               style="width: 60px;height: 60px;vertical-align: bottom"/>
                  </span>
               </div>
            </template>
         </el-table-column>

         <el-table-column prop="replyContent" label="评论内容" min-width="200">
            <template slot-scope="scope">
               <el-popover placement="top-start" width="300" trigger="hover" :content="scope.row.replyContent">
                  <span slot="reference"
                        style="display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 2;overflow: hidden;">
                      {{scope.row.replyContent}}
                  </span>
               </el-popover>
            </template>
         </el-table-column>

         <el-table-column prop="isSelected" label="加精" width="100" align="center">
            <template slot-scope="scope">
               <el-switch v-model="scope.row.isSelected"
                          class="switch_isShow"
                          @change="handleStatusChange(scope.row)"
                          :active-value="1" :inactive-value="0"
                          active-text="是" inactive-text="否"
                          active-color="#13ce66" inactive-color="#ff4949">
               </el-switch>
            </template>
         </el-table-column>

         <!--<el-table-column prop="createTime" label="评论时间" width="160">
         </el-table-column>-->

         <el-table-column prop="messageInfo.createTime" label="评论时间" width="100">
            <template slot-scope="scope">
               <el-col>
                  <span>{{ parseTime(scope.row.createTime, '{h}:{i}:{s}') }}</span>
               </el-col>
               <el-col>
                  <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
               </el-col>
            </template>
         </el-table-column>

         <el-table-column fixed='right' label="操作" width="130">
            <template slot-scope="scope">
               <el-row>
                  <el-button size="mini" type="text" icon="el-icon-edit" @click="showReplyDialog(scope.row)">回复
                  </el-button>
               </el-row>
               <el-row>
                  <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除
                  </el-button>
               </el-row>

            </template>
         </el-table-column>
      </el-table>

      <!-- 回复弹框 -->
      <el-dialog title="请添加回复内容" @close="onClose" :visible.sync="dialogReplyVisible" width="35%" center>
         <el-form ref="dialogReplyForm" :model="dialogReplyForm" :rules="rules">
            <el-form-item label="">
               <el-input v-model="dialogReplyForm.replyContent" type="textarea" :rows="5" maxlength="100"
                         show-word-limit placeholder="100字以内"></el-input>
            </el-form-item>
         </el-form>
         <div style="text-align: center">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleReplySubmit">确 定</el-button>
         </div>
      </el-dialog>

      <pagination
         v-show="tableData.total"
         :total="tableData.total"
         :page.sync="queryParams.pageNum"
         :limit.sync="queryParams.pageSize"
         @pagination="getPageList"
      />
   </div>
</template>

<script>
   export default {
      name: 'Comment',
      data() {
         return {
            loading: false,// 显示搜索条件
            // 选中数组
            ids: [],
            // 非单个禁用
            single: true,
            // 非多个禁用
            multiple: true,
            showSearch: true,
            queryParams: {
               pageNum: 1,
               pageSize: 10,
               type: 0,
               isReply: '',
               userId: '',
               title: '',
               content: ''
            },
            tableData: {
               list: [],
               total: 0
            },
            dialogReplyForm: {
               id: '',
               replyContent: '',
            },
            rules: {
               /*title: [
                  { required: true, message: "素材分类名称不能为空", trigger: "blur" }
               ]*/
            },
            dialogReplyVisible: false,
         }
      },
      mounted() {
         if(this.$route.query && this.$route.query.commentId) {
            this.queryParams.title = this.$route.query.commentId;
         }
         this.getPageList();
      },
      methods: {
         /** 搜索按钮操作 */
         handleQuery() {
            this.queryParams.pageNum = 1
            this.getPageList()
         },
         /** 重置按钮操作 */
         resetQuery() {
            this.resetForm('queryForm')
            this.handleQuery()
         },
         // 多选框选中数据
         handleSelectionChange(selection) {
            this.ids = selection.map(item => item.id)
            this.multiple = !selection.length
            this.single = selection.length != 1
         },
         getPageList() {
            this.loading = true
            this.request({
               url: '/api/admin/comment/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false
            //   console.log(res.rows)
               if (res.code === 200) {
                  this.tableData.list = res.rows
                  this.tableData.total = res.total
               }
            }).catch(() => {
               this.loading = false
            })
         },
         // 修改状态
         handleStatusChange(row) {
            this.$confirm(`确定修改加精状态?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               this.request({
                  url: '/api/admin/comment/changeStatus',
                  method: 'post',
                  params: {
                     id: row.id
                  }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).catch(() => {
               row.isSelected = row.isSelected === 0 ? 1 : 0
            })
         },

         handleDelete(row) {
            this.$confirm(`确定删除此条信息?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: '/api/admin/comment/fakeDelete',
                  method: 'post',
                  params: { id: row.id }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).then(() => {
               setTimeout(() => {
                  this.handleQuery()
               }, 300)
            }).catch(() => {

            })
         },
         validateForm() {

            return true
         },
         /*validateForm() {
            let validate = false
            this.$refs.dialogForm.validate(valid => {
               validate = valid
            })
            return validate
         },*/
         showReplyDialog(rows) {
            for (let k in this.dialogReplyForm) {
               this.dialogReplyForm[k] = rows[k]
            }
            this.dialogReplyVisible = true
         },
         handleReplySubmit() {
            this.request({
               url: '/api/admin/comment/saveReply',
               method: 'post',
               params: this.dialogReplyForm
            }).then(res => {
               this.msgResponse(res)
               setTimeout(() => {
                  this.hideDialog()
               }, 500)
            }).then(() => {
               setTimeout(() => {
                  this.handleQuery()
               }, 300)
            }).catch(() => { })
         },
         hideDialog() {
            this.onClose()
         },
         onClose() {
            this.dialogReplyVisible = false;
         }
      }

   }
</script>

<style scoped>
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }
</style>
