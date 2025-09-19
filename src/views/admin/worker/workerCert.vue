<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
         <el-form-item label="状态" prop="status" label-width="45px">
            <el-select v-model="queryParams.status" placeholder="请选择状态" clearable size="small"
                       @change="handleQuery">
               <el-option label="待审核" :value="0"/>
               <el-option label="已拒绝" :value="2"/>
            </el-select>
         </el-form-item>

         <el-form-item label="技师名称" prop="workerName" label-width="85px">
            <el-input
               v-model="queryParams.workerName"
               placeholder="请输入技师名称"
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
         <el-table-column type="expand" fixed='left' label="" width="40">
            <template slot-scope="props">
               <el-row>
                  <el-form label-position="left" inline class="demo-table-expand">
                     <el-form-item label="编号:">
                        <span>{{ props.row.id }}</span>
                     </el-form-item>
                     <el-form-item label="用户名:">
                        <span>{{ props.row.userName }}</span>
                     </el-form-item>
                     <el-form-item label="真实姓名:">
                        <span>{{ props.row.realName }}</span>
                     </el-form-item>
                     <el-form-item label="身份证号码:">
                        <span>{{ props.row.idCardNumber }}</span>
                     </el-form-item>
                     <el-form-item label="手机号:">
                        <span>{{ props.row.phone }}</span>
                     </el-form-item>
                     <el-form-item label="性别:">
                        <span v-if="props.row.sex == 1">男</span>
                        <span v-if="props.row.sex == 2">女</span>
                     </el-form-item>
                     <!--<el-form-item label="服务单量:">
                        <span>{{ props.row.serviceCount }}</span>
                     </el-form-item>-->
                     <el-form-item label="入驻类型:">
                        <span v-if="props.row.classify == 1">个人</span>
                        <span v-if="props.row.classify == 2">商家</span>
                     </el-form-item>
                     <el-form-item label="城市:">
                        <span>{{ props.row.city }}</span>
                     </el-form-item>
                     <el-form-item label="商家名称:">
                        <span>{{ props.row.businessName }}</span>
                     </el-form-item>
                     <el-form-item label="商家简称:">
                        <span>{{ props.row.businessShortName }}</span>
                     </el-form-item>
                     <el-form-item label="申请时间:">
                        <span>{{ props.row.createTime }}</span>
                     </el-form-item>
                  </el-form>
                  <el-form label-position="left" inline class="demo-table-expand2">
                     <el-form-item label="技师介绍">
                        <span>{{ props.row.introduce }}</span>
                     </el-form-item>
                  </el-form>
                  <el-form label-position="left" inline class="demo-table-expand2">
                     <el-form-item label="地址">
                        <span>{{ props.row.address }}</span>
                     </el-form-item>
                  </el-form>
               </el-row>
               <el-row style="margin-top: 10px; margin-left: 50px">
                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.idCardFront != null && props.row.idCardFront != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>身份证正面</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.idCardFront" :preview-src-list="[props.row.idCardFront]"
                                     fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.idCardBack != null && props.row.idCardBack != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>身份证反面</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.idCardBack" :preview-src-list="[props.row.idCardBack]" fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.businessLicenceImage != null && props.row.businessLicenceImage != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>营业执照</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.businessLicenceImage"
                                     :preview-src-list="[props.row.businessLicenceImage]" fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.certificateImage != null && props.row.certificateImage != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>职业资格证</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.certificateImage" :preview-src-list="[props.row.certificateImage]"
                                     fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.healthImage != null && props.row.healthImage != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>健康证</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.healthImage" :preview-src-list="[props.row.healthImage]"
                                     fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
               </el-row>
            </template>
         </el-table-column>

         <el-table-column prop="id" label="编号" fixed='left' min-width="60">
         </el-table-column>

         <el-table-column prop="headImage" label="头像" fixed='left' width="80">
            <template slot-scope="scope">
               <el-image :src="scope.row.headImage" :preview-src-list="[scope.row.headImage]"
                         fit="cover"
                         style="border-radius: 6px; width: 60px; height: 60px">
               </el-image>
            </template>
         </el-table-column>

         <el-table-column prop="userName" label="用户名" min-width="120" show-overflow-tooltip>
            <template slot-scope="scope">
               <span style="color: #008000;cursor: pointer;" @click="toUserDetails(scope.row)">
                  {{ scope.row.userName }}
               </span>
            </template>
         </el-table-column>

         <el-table-column prop="realName" label="真实姓名" min-width="120" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="phone" label="手机号" width="120">
            <template slot-scope="scope">
               <span style="color: #4f9dec;">
                  {{ scope.row.phone ? scope.row.phone : '未绑定' }}
               </span>
            </template>
         </el-table-column>

         <el-table-column prop="sex" label="性别" width="80">
            <template slot-scope="scope">
               <span v-if="scope.row.sex===1">男</span>
               <span v-else-if="scope.row.sex===2">女</span>
               <span v-else>未设置</span>
            </template>
         </el-table-column>

         <el-table-column prop="city" label="城市" min-width="80" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="classify" label="入驻类型" min-width="80" show-overflow-tooltip>
            <template slot-scope="scope">
               <span v-if="scope.row.classify === 1">个人</span>
               <span v-if="scope.row.classify === 2">商家</span>
            </template>
         </el-table-column>

         <el-table-column prop="auditContent" label="审核意见" min-width="120" show-overflow-tooltip>
         </el-table-column>

         <el-table-column fixed='right' prop="status" label="状态" width="80">
            <template slot-scope="scope">
               <span v-if="scope.row.status === 0">待审核</span>
               <span v-if="scope.row.status === 1">审核成功</span>
               <span v-if="scope.row.status === 2">已拒绝</span>
            </template>
         </el-table-column>

         <el-table-column prop="createTime" label="申请时间" width="160">
         </el-table-column>

         <el-table-column fixed='right' label="操作" width="180">
            <template slot-scope="scope">
               <el-button size="mini" type="text" icon="el-icon-edit" :disabled="scope.row.status !== 0"
                          @click="showRefuseDialog(scope.row)">拒绝
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-delete" :disabled="scope.row.status !== 0"
                          @click="handlePassSubmit(scope.row)">通过
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-delete"
                          @click="handleDelete(scope.row)">删除
               </el-button>
            </template>
         </el-table-column>
      </el-table>

      <!-- 修改弹框 -->
      <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" :width="dialogWidth" center>
         <el-form :model="dialogForm">
            <el-form-item label="拒绝理由：" :label-width="formLabelWidth">
               <el-input v-model="dialogForm.auditContent" placeholder="请输入拒绝理由" style="width:65%;"></el-input>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleRefuseSubmit()">确 定</el-button>
         </div>
      </el-dialog>

      <pagination
         v-show="tableData.total"
         :total="tableData.total"
         :page.sync="queryParams.pageNum"
         :limit.sync="queryParams.pageSize"
         @pagination="getList"
      />
   </div>
</template>

<script>
   export default {
      name: 'WorkerCert',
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
               status: '',
               workerName: ''
            },
            tableData: {
               list: [],
               total: 0
            },

            dialogVisible: false,
            dialogEditVisible: false,
            dialogCreateVisible: false,
            dialogTitle: '添加分类',
            formLabelWidth: '200px',
            dialogWidth: '50%',

            dialogForm: {
               id: '',
               status: '',
               auditContent: ''
            },
            elColSpan: 3,
         }
      },
      mounted() {
         this.getList()
      },
      methods: {
         /** 搜索按钮操作 */
         handleQuery() {
            this.queryParams.pageNum = 1
            this.getList()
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
         getList() {
            this.loading = true
            this.request({
               url: '/api/admin/shop/joinApply/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false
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
            this.$confirm(`确定修改状态?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               this.request({
                  url: '/api/admin/xxx/changeStatus',
                  method: 'post',
                  params: {
                     id: row.id,
                     status: row.status
                  }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).catch(() => {
               row.status = !row.status
            })
         },

         handleDelete(row) {
            this.$confirm(`确定删除此条信息?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: '/api/admin/shop/joinApply/delete',
                  method: 'post',
                  params: { id: row.id }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).then(() => {
               this.handleQuery()
            }).catch(() => {

            })
         },
         handleSubmit(url) {
            if (this.validateForm()) {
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
                  this.handleQuery()
               }).catch(() => {
               })
            }
         },
         handlePassSubmit(row) {
            this.$confirm(`确定通过审核?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: '/api/admin/shop/joinApply/auditCert',
                  method: 'post',
                  params: {
                     id: row.id,
                     status: 1
                  }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).then(() => {
               this.handleQuery()
            }).catch(() => {

            })
         },

         showRefuseDialog(rows) {
            this.dialogForm.id = rows.id
            this.dialogForm.status = 2
            this.dialogForm.auditContent = '提交的资料不合格'
            this.dialogTitle = '审核拒绝'
            this.dialogVisible = true
         },
         handleRefuseSubmit() {
            if (this.validateForm()) {
               this.request({
                  url: '/api/admin/shop/joinApply/auditCert',
                  method: 'post',
                  params: this.dialogForm
               }).then(res => {
                  this.msgResponse(res)
                  setTimeout(() => {
                     this.hideDialog()
                  }, 500)
               }).then(() => {
                  this.handleQuery()
               }).catch(() => {

               })
            }
         },
         validateForm() {

            return true
         },
         hideDialog() {
            this.onClose()
         },
         onClose() {
            this.dialogVisible = false
            this.dialogEditVisible = false
            this.dialogCreateVisible = false
         },
         toUserDetails(row) {
            console.log(row);
            this.$router.push({
               path: '/AppUser/userCenter',
               query: {userId: row.userId}
            })
         },
      }

   }
</script>

<style>
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }

   .special-label .el-form-item__label {
      line-height: 20px;
   }
</style>
