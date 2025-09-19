<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
         <el-form-item label="使用状态" prop="status">
            <el-select v-model="queryParams.status" placeholder="请选择优惠券状态" clearable size="small"
                       @change="handleQuery">
               <el-option label="已使用" value="1"/>
               <el-option label="未使用" value="0"/>
               <el-option label="已过期" value="2"/>
            </el-select>
         </el-form-item>
         <!--<el-form-item label="领取人" prop="uid">
            <el-select v-model="queryParams.uid" class="selWidth" reserve-keyword remote filterable
                       :remote-method="remoteMethod" :loading="loading" placeholder="请输入领取人" clearable
                       @change="handleQuery">
               <el-option
                  v-for="item in options"
                  :key="item.uid"
                  :label="item.userName"
                  :value="item.uid">
               </el-option>
            </el-select>
         </el-form-item>-->
         <el-form-item label="领取人" prop="userName">
            <el-input
               v-model="queryParams.userName"
               placeholder="请输入领取人"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item label="优惠劵" prop="name">
            <el-input
               v-model="queryParams.name"
               placeholder="请输入优惠劵"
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
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">
         <el-table-column type="index" label="编号" fixed='left' width="60"
                          :index="(i) => this.queryParams.pageSize * this.queryParams.pageNum - (this.queryParams.pageSize - i - 1)" >
         </el-table-column>

         <el-table-column prop="name" label="优惠券名称" min-width="150">
         </el-table-column>

         <el-table-column prop="nickname" label="领取人" min-width="130">
         </el-table-column>

         <el-table-column prop="money" label="面值" min-width="60">
            <template slot-scope="{ row }">
               <span>¥ {{ row.money.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="minPrice" label="最低消费" min-width="60">
            <template slot-scope="{ row }">
               <span>¥ {{ row.minPrice.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="startTime" label="开始使用时间" min-width="110">
         </el-table-column>

         <el-table-column prop="endTime" label="结束使用时间" min-width="110">
         </el-table-column>

         <el-table-column prop="name" label="获取方式" min-width="60">
            <template slot-scope="{ row }">
               <span>{{ receiveType[row.type] }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="is_fail" label="是否可用" min-width="60">
            <template slot-scope="scope">
               <i v-if="scope.row.status === 0" class="el-icon-check" style="font-size: 14px;color: #0092DC;"/>
               <i v-else class="el-icon-close" style="font-size: 14px;color: #ed5565;"/>
            </template>
         </el-table-column>

         <el-table-column label="使用状态" min-width="60">
            <template slot-scope="{ row }">
               <span>{{ statusType[row.status] }}</span>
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
      name: "CouponUser",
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
            //   uid: '',
               name: '',
               status: '',
               userName: ''
            },
            tableData: {
               list: [],
               total: 0
            },
            statusType: {
               0: '未使用',
               1: '已使用',
               2: '已过期'
            },
            receiveType: {
               'receive': '自己领取',
               'send': '后台发送',
               'give': '满赠',
               'new': '新人',
               'buy': '购买赠送'
            },

            loading: false,
            options: []
         }
      },
      created() {
         this.getList();
      },
      methods: {
         remoteMethod(query) {
            if (query !== '') {
               this.loading = true;
               setTimeout(() => {
                  this.request({
                     url: '/api/admin/user/searchList',
                     method: 'get',
                     params: {
                        'pageNum': 1,
                        'pageSize': 10,
                        'keywords': query
                     }
                  }).then(res => {
                     this.loading = false
                     if (res.code === 200) {
                        this.options = res.rows;
                     }
                  }).catch(() => {
                     this.loading = false
                  })
               }, 200);
            } else {
               this.options = [];
            }
         },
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
               url: '/api/admin/coupon/user/list',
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


         handleSizeChange(val) {
            this.tableFrom.limit = val;
            this.handleQuery()
         },
         handleCurrentChange(val) {
            this.tableFrom.page = val
            this.handleQuery()
         },

      },
      mounted() {

      }
   }
</script>

<style scoped>
   .selWidth {
      /* width: 250px !important; */
   }
</style>
