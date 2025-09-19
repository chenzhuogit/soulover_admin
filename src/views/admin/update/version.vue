<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="80px">
         <el-form-item label="App类型" prop="appid" label-width="75px">
            <el-select v-model="queryParams.appid" placeholder="请选择类型" clearable size="small"
                       @change="handleQuery">
               <el-option v-for="(item, index) in types" :key="index" :label="item.label"
                          :value="item.value">
               </el-option>
            </el-select>
         </el-form-item>

         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            <el-button type="primary" icon="el-icon-plus" size="mini" @click="showCreateDialog">添加</el-button>
         </el-form-item>
      </el-form>

      <el-table v-loading="loading" :data="tableData.list"
                @selection-change="handleSelectionChange"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">

         <el-table-column prop="id" label="编号" fixed='left' width="60">
         </el-table-column>

         <el-table-column prop="appid" label="APP类型" min-width="100">
            <template slot-scope="scope">
               <div v-if="scope.row.appid === types[0].value">{{ types[0].label }}</div>
               <div v-else-if="scope.row.appid === types[1].value">{{ types[1].label }}</div>
               <div v-else>未知</div>
            </template>
         </el-table-column>

         <el-table-column prop="version" label="版本号" min-width="100">
         </el-table-column>

         <el-table-column prop="wgtUrl" label="统一地址" min-width="200" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="androidWgtUrl" label="安卓地址" min-width="200" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="iosWgtUrl" label="苹果地址" min-width="200" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="isForce" label="升级方式" min-width="100">
            <template slot-scope="scope">
               <div v-if="scope.row.isForce === 0">普通升级</div>
               <div v-if="scope.row.isForce === 1">强制升级</div>
            </template>
         </el-table-column>

         <el-table-column prop="describes" label="描述" min-width="150" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="createTime" label="创建时间" width="160">
         </el-table-column>

         <el-table-column fixed='right' label="操作" width="120">
            <template slot-scope="scope">
               <el-button size="mini" type="text" icon="el-icon-edit" @click="showEditDialog(scope.row)">编辑
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除
               </el-button>
            </template>
         </el-table-column>
      </el-table>

      <!-- 修改弹框 -->
      <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" :width="dialogWidth" center>
         <el-form :model="dialogForm">
            <el-form-item label="APP类型：" :label-width="formLabelWidth">
               <el-radio-group v-model="dialogForm.appid">
                  <el-radio :label="types[0].value">{{ types[0].label }}</el-radio>
                  <el-radio :label="types[1].value">{{ types[1].label }}</el-radio>
               </el-radio-group>
            </el-form-item>
            <el-form-item label="版本号：" :label-width="formLabelWidth">
               <el-input v-model="dialogForm.version" placeholder="请输入版本号" style="width:75%;"></el-input>
            </el-form-item>
            <el-form-item label="统一地址：" :label-width="formLabelWidth">
               <el-input v-model="dialogForm.wgtUrl" placeholder="请输入统一地址" style="width:75%;"></el-input>
            </el-form-item>
            <el-form-item label="安卓地址：" :label-width="formLabelWidth">
               <el-input v-model="dialogForm.androidWgtUrl" placeholder="请输入安卓升级包地址" style="width:75%;"></el-input>
            </el-form-item>
            <el-form-item label="苹果地址：" :label-width="formLabelWidth">
               <el-input v-model="dialogForm.iosWgtUrl" placeholder="请输入苹果升级包地址" style="width:75%;"></el-input>
            </el-form-item>
            <el-form-item label="版本描述：" :label-width="formLabelWidth">
               <el-input v-model="dialogForm.describes" placeholder="请输入版本描述" style="width:75%;"></el-input>
            </el-form-item>
            <el-form-item label="升级方式：" :label-width="formLabelWidth">
               <el-radio-group v-model="dialogForm.isForce">
                  <el-radio :label="0">普通升级</el-radio>
                  <el-radio :label="1">强制升级</el-radio>
               </el-radio-group>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleEditSubmit()" v-if="dialogEditVisible">确 定</el-button>
            <el-button type="primary" @click="handleCreateSubmit()" v-if="dialogCreateVisible">确 定</el-button>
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
      name: "Version",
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
               appid: '',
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
               appid: '',
               version: '',
               wgtUrl: '',
               iosWgtUrl: '',
               androidWgtUrl: '',
               isForce: '',
               describes: '',
               createTime: '',
            },
            types: [
               {
                  label: '用户端',
                  value: '__UNI__AFA08CF',
               }, {
                  label: '商户端',
                  value: '__UNI__369B3DF',
               }
            ]
         }
      },
      mounted() {
         this.getList();
      },
      methods: {
         /** 搜索按钮操作 */
         handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList();
         },
         /** 重置按钮操作 */
         resetQuery() {
            this.resetForm("queryForm");
            this.handleQuery();
         },
         // 多选框选中数据
         handleSelectionChange(selection) {
            this.ids = selection.map(item => item.id)
            this.multiple = !selection.length
            this.single = selection.length != 1
         },
         getList() {
            this.loading = true;
            this.request({
               url: '/api/admin/version/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false
               if (res.code === 200) {
                  this.tableData.list = res.rows;
                  this.tableData.total = res.total;
               }
            }).catch(() => {
               this.loading = false
            })
         },

         handleDelete(row) {
            this.$confirm(`确定删除此条信息?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: "/api/admin/version/delete",
                  method: 'post',
                  params: {id: row.id}
               }).then(res => {
                  this.msgResponse(res);
               })
            }).then(() => {
               this.handleQuery();
            }).catch(() => {

            })
         },

         showCreateDialog() {
            for (let k in this.dialogForm) {
               this.dialogForm[k] = '';
            }

            this.dialogForm.appid = this.types[0].value;
            this.dialogForm.isForce = 0;

            this.dialogTitle = "添加版本信息";
            this.dialogVisible = true;
            this.dialogCreateVisible = true;
         },

         showEditDialog(rows) {
            for (let k in this.dialogForm) {
               this.dialogForm[k] = rows[k];
            }

            this.dialogTitle = "编缉版本信息";
            this.dialogVisible = true;
            this.dialogEditVisible = true;
         },
         handleCreateSubmit() {
            this.handleSubmit('/api/admin/version/insert')
         },
         handleEditSubmit() {
            this.handleSubmit('/api/admin/version/update')
         },
         handleSubmit(url) {
            if (this.validateForm()) {
               this.request({
                  url: url,
                  method: 'post',
                  data: this.dialogForm
               }).then(res => {
                  this.msgResponse(res);
                  setTimeout(() => {
                     this.hideDialog();
                  }, 500);
               }).then(() => {
                  this.handleQuery();
               }).catch(() => {
               })
            }
         },
         validateForm() {

            return true;
         },
         hideDialog() {
            this.onClose();
         },
         onClose() {
            this.dialogVisible = false;
            this.dialogEditVisible = false;
            this.dialogCreateVisible = false;
         }
      },

   }
</script>

<style>
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }
</style>
