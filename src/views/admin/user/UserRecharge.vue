<template>
   <div class="app-container">
      <el-table v-loading="loading" :data="tableData.list"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">
         <el-table-column prop="id" label="编号" fixed='left' width="80">
         </el-table-column>

         <el-table-column prop="userName" label="用户名称" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="ordersNo" label="支付订单号" width="220">
         </el-table-column>

         <el-table-column prop="money" label="支付金额" width="100">
            <template slot-scope="{ row }">
               <span>¥ {{ row.money.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column label="分类" width="120">
            <template slot-scope="scope">
               <span v-if="scope.row.classify === 0">钱包余额</span>
               <span v-if="scope.row.classify === 1">app微信</span>
               <span v-else-if="scope.row.classify === 2">微信公众号</span>
               <span v-else-if="scope.row.classify === 3">微信小程序</span>
               <span v-else-if="scope.row.classify === 4">支付宝</span>
               <span v-else>暂无</span>
            </template>
         </el-table-column>

         <el-table-column label="状态" width="120">
            <template slot-scope="scope">
               <span v-if="scope.row.state === 0">待支付</span>
               <span v-if="scope.row.state === 1">支付成功</span>
               <span v-if="scope.row.state === 2">支付失败</span>
            </template>
         </el-table-column>

         <el-table-column prop="createTime" label="创建时间" width="160">
         </el-table-column>

         <el-table-column prop="payTime" label="支付时间" width="160">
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
      name: "UserRecharge",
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
               userId: undefined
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
               url: '/api/admin/cash/rechargeList',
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
