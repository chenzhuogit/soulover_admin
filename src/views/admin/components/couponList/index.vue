<template>
   <div class="">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="90px">
         <el-form-item label="优惠券名称" prop="keywords">
            <el-input
               v-model="queryParams.keywords"
               placeholder="输入优惠券名称"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            <el-button type="primary" icon="el-icon-check" size="mini" @click="okHandler">确定</el-button>
         </el-form-item>
      </el-form>
      <!-- 服务列表 -->
      <el-table v-loading="loading" :data="tableData.list"
                @selection-change="handleSelectionChange"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">

         <el-table-column fixed='left' width="55">
            <template slot="header" slot-scope="scope">
               <el-checkbox slot="reference" :indeterminate="isIndeterminate" v-model="isCheckAll" @change="checkAllChange" />
            </template>
            <template slot-scope="scope">
               <el-checkbox :value="checkedIds.indexOf(scope.row.id) > -1" @change="(v) => checkSingleChange(v, scope.row)" />
            </template>
         </el-table-column>

         <el-table-column type="index" label="编号" fixed='left' width="60"
                          :index="(i) => this.queryParams.pageSize * this.queryParams.pageNum - (this.queryParams.pageSize - i - 1)" >
         </el-table-column>

         <el-table-column prop="name" label="优惠券名称" min-width="120" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="money" label="优惠券面值" min-width="120" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="minPrice" label="最低消费额" min-width="120" show-overflow-tooltip>
            <template slot-scope="scope">
               <span>{{ scope.row.minPrice === 0 ? '不限制' : scope.row.minPrice }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="name" label="有效期限" min-width="120" show-overflow-tooltip>
            <template slot-scope="scope">
                <span>{{
                  scope.row.isFixedTime === 1 ? scope.row.useStartTime + ' 一 ' + scope.row.useEndTime : '不限制'
                }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="name" label="剩余数量" min-width="120" show-overflow-tooltip>
            <template slot-scope="scope">
               <span>{{ !scope.row.isLimited ? '不限量' : scope.row.lastTotal }}</span>
            </template>
         </el-table-column>
      </el-table>

      <pagination
         v-show="tableData.total"
         :total="tableData.total"
         :page.sync="queryParams.pageNum"
         :limit.sync="queryParams.pageSize"
         :page-sizes="[5, 10, 15, 20]"
         @pagination="getList"
      />

   </div>
</template>

<script>

   export default {
      name: "CouponList",
      props: {
         multiSelect: {
            type: Boolean,
            default: false
         },
         checkedRows: {
            type: Array,
            default: () => [],
         },
      },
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
               pageSize: 5,
               keywords: '',
               type: 3,
            },
            tableData: {
               list: [],
               total: 0
            },

            categoryList: [],           //主品类列表

            categoryValue: '',

            checkedIds: [],   //当前页选中的数据
            isCheckAll: false,
            isIndeterminate: false,

         }
      },
      mounted() {
         this.getList();

         if(this.checkedRows.length) {
            this.checkedIds = this.checkedRows.map((item) => {
               return item.id;
            });
         }
      },
      methods: {
         /** 搜索按钮操作 */
         handleQuery() {
            this.queryParams.pageNum = 1;
            this.getList();
         },
         /** 重置按钮操作 */
         resetQuery() {
            this.categoryValue = '';
            this.resetForm("queryForm");
            this.handleQuery();
         },
         // 多选框选中数据
         handleSelectionChange(selection) {
            this.ids = selection.map(item => item.id);
            this.multiple = !selection.length;
            this.single = selection.length !== 1;
         },
         getList() {
            this.request({
               url: '/api/admin/coupon/send/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false
               if (res.code === 200) {
                  this.tableData.list = res.rows;
                  this.tableData.total = res.total;

                  this.indeterminateStatus();
               }
            }).catch(() => { })
         },
         okHandler() {
            this.$emit('getCouponItems', this.checkedRows);
         },
         checkAllChange(val) {
            if(val) {
               this.tableData.list.forEach(item => {
                  let index = this.checkedIds.indexOf(item.id);
                  if (index === -1) {
                     this.checkedIds.push(item.id);
                     this.checkedRows.push(item);
                  }
               });
            } else {
               this.tableData.list.forEach(item => {
                  let index = this.checkedIds.indexOf(item.id);
                  if (index > -1) {
                     this.checkedIds.splice(index, 1);
                     this.checkedRows.splice(index, 1);
                  }
               });
            }

            this.indeterminateStatus();
         },
         checkSingleChange(val, rows) {
            if(this.multiSelect) {
               if (val) {
                  let index = this.checkedIds.indexOf(rows.id);
                  if (index === -1) {
                     this.checkedIds.push(rows.id);
                     this.checkedRows.push(rows);
                  }
               } else {
                  let index = this.checkedIds.indexOf(rows.id);
                  if (index > -1) {
                     this.checkedIds.splice(index, 1);
                     this.checkedRows.splice(index, 1);
                  }
               }

               this.indeterminateStatus();
            }
            else {
               this.checkedIds = [];
               this.checkedRows.length = 0;
               if(val) {
                  this.checkedIds.push(rows.id);
                  this.checkedRows.push(rows);
               }
            }
         },
         indeterminateStatus() {
            let checkedCount = 0;
            this.tableData.list.forEach(item => {
               if(this.checkedIds.indexOf(item.id) > -1) {
                  checkedCount ++;
               }
            });
            this.isIndeterminate = checkedCount > 0 && checkedCount < this.tableData.list.length;
            this.isCheckAll = checkedCount > 0 && checkedCount === this.tableData.list.length;
         }
      },

   }
</script>

<style lang="scss">


</style>
