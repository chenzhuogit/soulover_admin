<template>
   <div class="app-container">
      <!-- 使用el-input的时候，光标聚焦在输入框，按下回车，会刷新页面。这是因为当el-form表单中只有一个input时，按下回车建会自动触发页面的提交功能，
       产生刷新页面的行为,解决办法：在 el-form 中 加个 @submit.native.prevent -->
      <!-- TOP搜索FORM -->
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="80px">
         <el-form-item label="时间范图" prop="status" label-width="100px">
            <el-radio-group
               v-model="dateLimit"
               type="button"
               class="mr20"
               size="small"
               @change="selectChange(dateLimit)">
               <el-radio-button label="yesterday">昨天</el-radio-button>
               <el-radio-button label="lately7">最近7天</el-radio-button>
               <el-radio-button label="lately30">最近30天</el-radio-button>
            </el-radio-group>
            <el-date-picker
               v-model="timeVal"
               size="small"
               type="daterange"
               placement="bottom-end"
               :picker-options="pickerOptions"
               value-format="yyyy-MM-dd"
               format="yyyy-MM-dd"
               range-separator="至"
               start-placeholder="开始日期"
               end-placeholder="结束日期"
               @change="onchangeTime"
               style="width: 220px; height: 34px; margin-right: 20px"
               align="right">
            </el-date-picker>

         </el-form-item>

         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
         </el-form-item>
      </el-form>

      <!-- 主界面列表 -->
      <el-table v-loading="loading" :data="tableData.list"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">
         <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->
         <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->

         <!--<el-table-column prop="id" label="编号" fixed='left' min-width="60">
         </el-table-column>-->

         <el-table-column type="index" label="编号" fixed='left' width="80"
                          :index="(i) => this.queryParams.pageSize * this.queryParams.pageNum - (this.queryParams.pageSize - i - 1)" >
         </el-table-column>

         <el-table-column prop="visitorName" label="用户名称" min-width="120">
         </el-table-column>

         <el-table-column prop="visitorIp" label="访问者IP" min-width="120">
         </el-table-column>

         <el-table-column prop="visitorAddress" label="地址" min-width="120">
         </el-table-column>

         <el-table-column prop="createTime" label="访问时间" min-width="120" align="center">
         </el-table-column>

      </el-table>

      <!-- 翻页 -->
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
   import timeOptions from '@/utils/timeOptions';
   export default {
      name: 'couponCategory',
      data() {
         return {
            loading: false,// 显示搜索条件
            showSearch: true,
            queryParams: {
               pageNum: 1,
               pageSize: 10,
               dateLimitPram: '',
            },
            tableData: {
               list: [],
               total: 0
            },
            dateLimit: '',
            dateLimitPram: '',
            timeVal: [],
            pickerOptions: timeOptions, //快捷时间选项
         }
      },
      mounted() {
         const end = new Date();
         const start = new Date();
         start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
         this.timeVal = [start, end];

         this.dateLimit = 'lately7';
         this.dateLimitPram = 'lately7';
         this.getPageList()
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
         getPageList() {
            this.loading = true;

            this.queryParams.dateLimitPram = this.dateLimitPram;
            this.request({
               url: '/api/admin/user/visitor/listRecord',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false
               console.log(res)
               if (res.code === 200) {
                  this.tableData.list = res.rows
                  this.tableData.total = res.total
               }
            }).catch(() => {
               this.loading = false
            })
         },

         onchangeTime(e) {
            this.timeVal = e;
            this.dateLimit = e ? this.timeVal.join(',') : '';
            this.dateLimitPram = e ? this.timeVal.join(',') : '';
         },
         selectChange(limit) {
            if (limit === '') {
               //昨天的时间
               this.$set(this, 'dateLimitPram', 'yesterday');
               this.getPageList();
            } else {
               this.dateLimitPram = limit;
               this.getPageList();
            }
         },
      }

   }
</script>

<style scoped lang="scss">
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }
</style>
