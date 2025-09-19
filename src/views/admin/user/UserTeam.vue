<template>
   <div class="app-container" style="padding-top: 5px">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="70px">
         <el-form-item label="类型" prop="status" label-width="45px">
            <el-radio-group
               v-model="queryParams.level"
               type="button"
               size="small"
               @change="getList">
               <el-radio-button label="1">一级团队</el-radio-button>
               <el-radio-button label="2">二级团队</el-radio-button>
            </el-radio-group>
         </el-form-item>
      </el-form>

      <el-table v-loading="loading" :data="tableData.list"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">
         <el-table-column prop="userId" label="编号" fixed='left' width="60">
         </el-table-column>

         <el-table-column prop="userName" label="用户名" fixed='left' min-width="120" show-overflow-tooltip>
         </el-table-column>
         <el-table-column prop="avatar" label="头像" width="100">
            <template slot-scope="scope">
               <el-avatar :src="scope.row.avatar" shape="square" size="medium">
                  <img src="~@/assets/images/moren2.png"/>
               </el-avatar>
            </template>
         </el-table-column>

         <el-table-column prop="status" label="是否启用" min-width="120">
            <template slot-scope="scope">
               <el-switch
                  v-model="scope.row.status"
                  :active-value="true"
                  :inactive-value="false"
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  @click.native="handleStatusChange(scope.row)"
               ></el-switch>
            </template>
         </el-table-column>

         <el-table-column prop="phone" label="电话号码" min-width="120">
         </el-table-column>

         <el-table-column prop="invitationCode" label="邀请码" min-width="100">
         </el-table-column>

         <el-table-column prop="inviterCode" label="邀请人码" min-width="100">
         </el-table-column>

         <el-table-column prop="lastIP" label="登录IP" min-width="120">
         </el-table-column>

         <el-table-column prop="lastTime" label="最后登录时间" min-width="100">
            <template slot-scope="scope">
               <el-col>
                  <span>{{ parseTime(scope.row.lastTime, '{h}:{i}:{s}') }}</span>
               </el-col>
               <el-col>
                  <span>{{ parseTime(scope.row.lastTime, '{y}-{m}-{d}') }}</span>
               </el-col>
            </template>
         </el-table-column>

         <el-table-column prop="createTime" label="注册时间" min-width="100">
            <template slot-scope="scope">
               <el-col>
                  <span>{{ parseTime(scope.row.createTime, '{h}:{i}:{s}') }}</span>
               </el-col>
               <el-col>
                  <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
               </el-col>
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
   </div>
</template>

<script>
   export default {
      name: 'UserTeam',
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
               level: 1,
               userId: ''
            },
            tableData: {
               list: [],
               total: 0
            },
         }
      },
      mounted() {

      },
      methods: {
         activated(userId) {
            this.queryParams.userId = userId;
            this.getList();
         },
         getList() {
            this.loading = true;
            this.request({
               url: '/api/admin/user/branchUsersList',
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
         // 修改状态
         handleStatusChange(row) {
            this.$confirm(`确定修改状态?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               this.request({
                  url: '/api/admin/user/changeStatus',
                  method: 'post',
                  params: {
                     id: row.userId,
                     status: row.status
                  }
               }).then(res => {
                  this.msgResponse(res);
               })
            }).catch(() => {
               row.status = !row.status
            })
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
