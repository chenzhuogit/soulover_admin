<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
         <el-form-item label="状态" prop="status" label-width="45px">
            <el-select v-model="queryParams.status" placeholder="请选择优惠券状态" clearable size="small"
                       @change="handleQuery"
            >
               <el-option label="未开启" :value="0"/>
               <el-option label="开启" :value="1"/>
            </el-select>
         </el-form-item>

         <el-form-item label="优惠券名称" prop="name" label-width="85px">
            <el-input
               v-model="queryParams.name"
               placeholder="请输入优惠券名称"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item label="领取方式" prop="type">
            <el-select v-model="queryParams.type" placeholder="请选择领取方式" clearable size="small"
                       @change="handleQuery"
            >
               <el-option label="手动领取" :value="1"/>
               <el-option label="新人券" :value="2"/>
               <el-option label="赠送券" :value="3"/>
            </el-select>
         </el-form-item>

         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            <el-button type="primary" icon="el-icon-plus" size="mini" @click="routerAddCoupon">添加优惠劵</el-button>
         </el-form-item>
      </el-form>

      <el-table v-loading="loading" :data="tableData.list"
                @selection-change="handleSelectionChange"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}"
      >
         <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->

         <el-table-column type="index" label="编号" fixed="left" width="60"
                          :index="(i) => this.queryParams.pageSize * this.queryParams.pageNum - (this.queryParams.pageSize - i - 1)"
         >
         </el-table-column>

         <el-table-column prop="name" label="名称" min-width="160">
         </el-table-column>

         <el-table-column label="类型" min-width="80">
            <template slot-scope="{ row }">
               <span>{{ useType[row.useType] }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="money" label="面值" min-width="80">
            <template slot-scope="{ row }">
               <span>¥ {{ row.money.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="name" label="领取方式" min-width="80">
            <template slot-scope="{ row }">
               <span>{{ receiveType[row.type] }}</span>
            </template>
         </el-table-column>

         <el-table-column label="领取日期" min-width="140">
            <template slot-scope="{ row }">
               <div v-if="row.receiveEndTime">
                  <el-col>
                     <span>{{ row.receiveStartTime }}</span>
                  </el-col>
                  <el-col>
                     <span>{{ row.receiveEndTime }}</span>
                  </el-col>
               </div>
               <span v-else>不限时</span>
            </template>
         </el-table-column>

         <el-table-column label="使用时间" min-width="80">
            <template slot-scope="{ row }">
               <div v-if="row.day">
                  {{ row.day }}天
               </div>
               <span v-else>
                  <div v-if="row.useEndTime">
                  <el-col>
                     <span>{{ row.useStartTime }}</span>
                  </el-col>
                  <el-col>
                     <span>{{ row.useEndTime }}</span>
                  </el-col>
               </div>
					</span>
            </template>
         </el-table-column>

         <el-table-column label="发布数量" min-width="100">
            <template slot-scope="{ row }">
               <span v-if=" !row.isLimited ">不限量</span>
               <div v-else>
                  <el-col>
                     <span class="fa">发布：{{ row.total }}</span>
                  </el-col>
                  <el-col>
                     <span class="sheng">剩余：{{ row.lastTotal }}</span>
                  </el-col>
               </div>
            </template>
         </el-table-column>

         <el-table-column label="是否开启" min-width="80">
            <template slot-scope="scope">
               <el-switch
                  v-model="scope.row.status"
                  :active-value="true"
                  :inactive-value="false"
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  active-text=""
                  inactive-text=""
                  @click.native="handleStatusChange(scope.row)"
               />
            </template>
         </el-table-column>

         <el-table-column fixed="right" label="操作" width="150">
            <template slot-scope="scope">
               <el-button size="mini" type="text" @click="showIssuedDialog(scope.row)">
                  领取记录
               </el-button>
               <el-button size="mini" type="text" @click="showFaFangDialog(scope.row)">
                  手动发放
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除
               </el-button>
            </template>
         </el-table-column>
      </el-table>
      <pagination
         v-show="tableData.total"
         :total="tableData.total"
         :page.sync="queryParams.pageNum"
         :limit.sync="queryParams.pageSize"
         @pagination="getList"
      />

      <!--------------- 领取记录 ----------------->
      <el-dialog title="领取记录" :visible.sync="issuedDialogVisible" width="60%" @close="onIssuedDialogClose">
         <el-table v-loading="loading" :data="issuedTableData.list" style="width: 100%"
                   :header-cell-style="{'text-align':'center'}" :cell-style="{'text-align':'center'}"
         >
            <el-table-column label="用户头像" min-width="80" className="image-cell">
               <template slot-scope="scope">
                  <el-image :src="scope.row.avatar"
                            style="width: 36px; height: 36px" :preview-src-list="[scope.row.avatar]"
                  />
               </template>
            </el-table-column>
            <el-table-column prop="nickname" label="用户名" min-width="100"/>
            <el-table-column prop="createTime" label="领取时间" min-width="180"/>

            <el-table-column prop="is_fail" label="是否可用" min-width="60">
               <template slot-scope="scope">
                  <i v-if="scope.row.status === 0" class="el-icon-check" style="font-size: 14px;color: #0092DC;"/>
                  <i v-else class="el-icon-close" style="font-size: 14px;color: #ed5565;"/>
               </template>
            </el-table-column>

            <el-table-column label="使用状态" min-width="60">
               <template slot-scope="scope">
                  <span>{{ statusType[scope.row.status] }}</span>
               </template>
            </el-table-column>
         </el-table>
         <div class="block">
            <pagination
               v-show="issuedTableData.total"
               :total="issuedTableData.total"
               :page.sync="issuedQueryParams.pageNum"
               :limit.sync="issuedQueryParams.pageSize"
               :page-sizes="[5, 10]"
               @pagination="getIssuedList"
            />
         </div>
      </el-dialog>

      <!-- 手动发放卷 -->
      <el-dialog title="手动发放" :visible.sync="fafangVisible" width="500px" append-to-body>
         <div style="padding-bottom: 20px;">
            <el-input
               v-model="userSearchQuery"
               placeholder="请输入搜索的用户账号"
               style="width: 300px;"
            ></el-input>
            <el-button
               type="primary"
               @click="userSearch"
               style="margin-left: 10px;"
            >搜索
            </el-button>
         </div>
         <el-form ref="fafangForm" :model="fafangForm" :rules="fafangRules" label-width="80px">
            <el-form-item label="发放用户" prop="userId">
               <el-cascader
                  v-model="fafangForm.userId"
                  placeholder="发放用户"
                  :options="users"
                  :props="{ multiple: false }"
                  filterable
               ></el-cascader>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="submitFaFangForm">确 定</el-button>
            <el-button @click="cancelFaFang">取 消</el-button>
         </div>
      </el-dialog>

   </div>
</template>

<script>

export default {
   name: 'couponCategory',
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
            name: '',
            type: ''
         },
         tableData: {
            list: [],
            total: 0
         },
         useType: {
            1: '通用券',
            2: '商品券',
            3: '品类券'
         },
         receiveType: {
            1: '手动领取',
            2: '新人券',
            3: '赠送券'
         },
         statusType: {
            0: '未使用',
            1: '已使用',
            2: '已过期'
         },
         issuedDialogVisible: false,
         issuedQueryParams: {
            pageNum: 1,
            pageSize: 5,
            couponId: ''
         },
         issuedTableData: {
            list: [],
            total: 0
         },
         fafangVisible: false,
         userSearchQuery: '',
         users: [],
         fafangForm: {
            couponId: '',
            userId: ''
         },
         fafangRules: {
            couponId: [
               { required: true, message: '发放券异常', trigger: 'blur' }
            ],
            userId: [
               { required: true, message: '请选择发放用户', trigger: 'change' }
            ]
         }

      }
   },
   created() {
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
            url: '/api/admin/coupon/list',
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

      routerAddCoupon() {
         this.$router.push({
            path: '/marketing/coupon/couponCreate'
         })
      },

      handleReceiveUsers() {
         this.$http({
            url: this.$http.adornUrl(`coupon/info`),
            method: 'post',
            params: this.$http.adornParams({
               'id': row.id
            })
         }).then(({
            data
         }) => {
            if (data.code === 0) {
               console.log(data.data.coupon)
            } else {
               this.$message.error(data.msg)
            }
         }).catch(() => {
            this.$message.error(data.msg)
         })
      },

      // 修改状态
      handleStatusChange(row) {
         this.$confirm(`确定修改优惠券状态?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            this.request({
               url: '/api/admin/coupon/update/status',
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
         this.$confirm(`确定删除此条优惠券信息?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            return this.request({
               url: '/api/admin/coupon/delete',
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

      /*********************************************************/
      showIssuedDialog(row) {
         this.issuedDialogVisible = true
         this.issuedQueryParams.couponId = row.id
         this.getIssuedList()
      },
      getIssuedList() {
         this.loading = true
         this.request({
            url: '/api/admin/coupon/user/list',
            method: 'get',
            params: this.issuedQueryParams
         }).then(res => {
            this.loading = false
            if (res.code === 200) {
               this.issuedTableData.list = res.rows
               this.issuedTableData.total = res.total
            }
         }).catch(() => {
            this.loading = false
         })
      },
      onIssuedDialogClose() {
         this.issuedDialogVisible = false
         this.issuedTableData.total = 0
         this.issuedTableData.list = []
         this.issuedQueryParams.pageNum = 1
         this.issuedQueryParams.couponId = ''

      },

      /*********************************************************/
      showFaFangDialog(row) {
         this.fafangVisible = true
         this.userSearchQuery = ''
         this.fafangForm.couponId = row.id
         this.fafangForm.userId = ''
      },
      userSearch() {
         if (!this.userSearchQuery) {
            this.$message.error('请输入用户账号，支持模糊搜索')
            return
         }
         this.request({
            url: '/api/admin/user/list',
            method: 'get',
            params: {
               pageNum: 1,
               pageSize: 10,
               phone: this.userSearchQuery,
               userType: 1
            }
         }).then(res => {
            if (res.code === 200) {
               var params = []
               for (const index in res.rows) {
                  params.push({
                     value: res.rows[index]['userId'],
                     label: res.rows[index]['phone'],
                     data: res.rows[index]
                  })
               }
               this.users = params
            }
         }).catch(() => {
         })
      },
      submitFaFangForm() {
         this.$refs['fafangForm'].validate(valid => {
            if (valid) {
               console.log('手动发放', JSON.stringify(this.fafangForm))
               this.request({
                  url: '/api/admin/coupon/fafang',
                  method: 'post',
                  params: {
                     couponId: this.fafangForm.couponId,
                     userId: this.fafangForm.userId[0]
                  }
               }).then(res => {
                  console.log(res)
                  this.msgResponse(res)
                  this.cancelFaFang()
                  this.getList()
               }).catch(() => {
               })
            }
         })
      },
      cancelFaFang() {
         this.fafangVisible = false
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

.fa {
   color: #0a6aa1;
   display: block;
}

.sheng {
   color: #ff0000;
   display: block;
}


</style>
