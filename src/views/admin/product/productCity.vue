<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
         <el-form-item label="状态" prop="status" label-width="45px">
            <el-select v-model="queryParams.status" placeholder="请选择状态" clearable size="small"
                       @change="handleQuery">
               <el-option label="关闭" :value="0"/>
               <el-option label="开启" :value="1"/>
            </el-select>
         </el-form-item>

         <el-form-item label="城市名称" prop="city" label-width="85px">
            <el-input
               v-model="queryParams.city"
               placeholder="请输入城市名称"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>
         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            <el-button type="primary" icon="el-icon-plus" size="mini" @click="showCreateDialog">添加城市</el-button>
         </el-form-item>
      </el-form>

      <el-table v-loading="loading" :data="tableData.list"
                @selection-change="handleSelectionChange"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">
         <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->
         <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->

         <el-table-column prop="id" label="编号" fixed='left' width="80">
         </el-table-column>

         <el-table-column prop="city" label="城市名称" min-width="120">
         </el-table-column>

         <el-table-column prop="code" label="城市编码" min-width="100">
         </el-table-column>

         <el-table-column prop="status" label="是否启用" min-width="100">
            <template slot-scope="scope">
               <el-switch v-model="scope.row.status"
                          @change="handleStatusChange(scope.row)"
                          :active-value="1" :inactive-value="0"
                          active-color="#13ce66" inactive-color="#ff4949">
               </el-switch>
            </template>
         </el-table-column>

         <el-table-column prop="status" label="订单交通费" min-width="100">
            <template slot-scope="scope">
               <el-switch v-model="scope.row.chargeState"
                          @change="handleChargeStatusChange(scope.row)"
                          :active-value="1" :inactive-value="0"
                          active-color="#13ce66" inactive-color="#ff4949">
               </el-switch>
            </template>
         </el-table-column>

         <el-table-column prop="initiateDistance" label="起步距离(km)" min-width="100">
         </el-table-column>

         <el-table-column prop="limitPriceDistance" label="收费距离(km)" min-width="100">
         </el-table-column>

         <el-table-column prop="initiatePrice" label="起步价" min-width="100">
            <template slot-scope="{ row }">
               <span>¥ {{ row.initiatePrice.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="firstPrice" label="一阶公里价" min-width="100">
            <template slot-scope="{ row }">
               <span>¥ {{ row.firstPrice.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="secondPrice" label="二阶公里价" min-width="100">
            <template slot-scope="{ row }">
               <span>¥ {{ row.secondPrice.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <!--<el-table-column prop="createTime" label="创建时间" width="160">
         </el-table-column>-->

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
            <el-form-item label="服务地区：" :label-width="formLabelWidth" style="width:85%">
               <el-cascader style="width:100%" size="large" :options="regionData"
                            v-model="storeAddress" :placeholder="storeAddre" @change="handleAddressChange"
                            :value="storeAddre">
               </el-cascader>
            </el-form-item>

            <el-form-item label="起步价距离：" :label-width="formLabelWidth" style="width:85%">
               <el-input v-model="dialogForm.initiateDistance" placeholder="出租车/网约车起步距离 公里 (非必填)" type="number" style="width:100%;"
                         onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"></el-input>
            </el-form-item>

            <el-form-item label="一阶收费路程：" :label-width="formLabelWidth" style="width:85%">
               <el-input v-model="dialogForm.limitPriceDistance" placeholder="超过起步价距离后的收费距离 公里 (非必填)" type="number" style="width:100%;"
                         onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"></el-input>
            </el-form-item>
            <el-form-item label="起步价：" :label-width="formLabelWidth" style="width:85%">
               <el-input v-model="dialogForm.initiatePrice" placeholder="出租车/网约车起步价 (非必填)" type="number" style="width:100%;"></el-input>
            </el-form-item>

            <el-form-item label="一阶公里价：" :label-width="formLabelWidth" style="width:85%">
               <el-input v-model="dialogForm.firstPrice" placeholder="超过起步距离后的每公里价 (非必填)" type="number" style="width:100%;"></el-input>
            </el-form-item>

            <el-form-item label="二阶公里价：" :label-width="formLabelWidth" style="width:85%">
               <el-input v-model="dialogForm.secondPrice" placeholder="超过短距收费路程后的每公里价 (非必填)" type="number" style="width:100%;"></el-input>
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
   import { provinceAndCityDataPlus, CodeToText } from 'element-china-area-data'

   export default {
      name: 'ProductCity',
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
               city: '',
               status: '',
            },
            tableData: {
               list: [],
               total: 0
            },

            dialogVisible: false,
            dialogEditVisible: false,
            dialogCreateVisible: false,
            dialogTitle: '添加分类',
            formLabelWidth: '150px',
            dialogWidth: '40%',

            dialogForm: {
               id: '',
               code: '',
               city: '',
               chargeState: '',
               initiateDistance: '',
               limitPriceDistance: '',
               initiatePrice: '',
               firstPrice: '',
               secondPrice: '',
            },
            regionData: provinceAndCityDataPlus,
            storeAddress: [],
            storeAddre: '请选择城市'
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
               url: '/api/admin/productCity/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false;
               console.log(res);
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
                  url: '/api/admin/productCity/changeStatus',
                  method: 'post',
                  params: {
                     id: row.id,
                     status: row.status
                  }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).catch(() => {
               row.status = row.status == 0 ? 1 : 0
            })
         },
         handleChargeStatusChange(row) {
            this.$confirm(`确定修改状态?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               this.request({
                  url: '/api/admin/productCity/changeChargeStatus',
                  method: 'post',
                  params: {
                     id: row.id,
                     status: row.chargeState
                  }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).catch(() => {
               row.chargeState = row.chargeState == 0 ? 1 : 0
            })
         },
         handleDelete(row) {
            this.$confirm(`确定删除此条信息?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: '/api/admin/productCity/delete',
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

         showCreateDialog() {
            for (let k in this.dialogForm) {
               this.dialogForm[k] = ''
            }

            this.storeAddress = []
            this.storeAddre = '请选择城市'

            this.dialogTitle = '添加服务城市'
            this.dialogVisible = true
            this.dialogCreateVisible = true
         },

         showEditDialog(rows) {
            for (let k in this.dialogForm) {
               this.dialogForm[k] = rows[k]
            }

            this.storeAddress = []
            this.storeAddre = ''
            if (!this.isEmpty(this.dialogForm.city)) {
               this.storeAddre = this.dialogForm.city
            }

            this.dialogTitle = '编缉服务城市'
            this.dialogVisible = true
            this.dialogEditVisible = true
         },
         handleCreateSubmit() {
            this.handleSubmit('/api/admin/productCity/insert')
         },
         handleEditSubmit() {
            this.handleSubmit('/api/admin/productCity/update')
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
         // 获取省市区
         handleAddressChange(arr) {
            /*console.log(arr)
            console.log(CodeToText[arr[0]])
            console.log(CodeToText[arr[1]])
            console.log(CodeToText[arr[2]])*/

            this.dialogForm.code = arr[1];
            this.dialogForm.city = CodeToText[arr[1]]

            if (this.dialogForm.city == '市辖区') {
               this.dialogForm.code = arr[0];
               this.dialogForm.city = CodeToText[arr[0]];
            }
         }
      }

   }
</script>

<style>
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }
</style>
