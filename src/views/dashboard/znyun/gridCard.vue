<template>
   <div class="divBox">
      <el-row :gutter="15">
         <el-col v-bind="grid" class="ivu-mb" v-for="(item, index) in tableData.list" :key="index">
            <el-card shadow="never">
               <div class="acea-row row-between-wrapper">
                  <div class="acea-row align-center">
                     <span class="main_tit">{{ item.title }}</span>
                  </div>
                  <el-tag type="primary">今日</el-tag>
               </div>
               <div class="content" v-if="viewData">
                  <span class="content-number block my10">{{ item.todayValues }}</span>
                  <div class="divider"></div>
                  <div class="acea-row row-between-wrapper">
                     <span class="content-time">昨日数据</span>
                     <span class="content-time">{{ item.yesterdayValues }}</span>
                  </div>
               </div>
            </el-card>
         </el-col>
      </el-row>
   </div>
</template>

<script>
   export default {

      data() {
         return {
            grid: { xl: 6, lg: 6, md: 12, sm: 12, xs: 24 },
            viewData: {},
            tableData: {
               list: [],
               total: 0
            },
         }
      },
      mounted() {
         this.getList();
      },
      methods: {
         getList() {
            this.request({
               url: '/api/admin/statistic/home/index',
               method: 'get',
               params: {}
            }).then(res => {
               if (res.code === 200) {
                  this.tableData.list = res.rows;
               }
            }).catch(() => { })
         },
      }
   }
</script>

<style lang="scss" scoped>
   .divBox {
      padding: 15px 15px 0px 15px;
   }

   .ivu-mb {
      margin-bottom: 15px;
   }

   .main_tit {
      color: #333;
      font-size: 14px;
      font-weight: 500;
   }

   .content-time {
      font-size: 14px;
      color: #333;
      font-weight: 500;
   }

   .my10 {
      margin: 10px 0 10px;
   }

   .align-center {
      align-items: center;
   }

   .content {
      &-number {
         font-size: 30px;
         font-weight: 600;
         font-family: PingFangSC-Semibold, PingFang SC;
         color: #333;
      }

      &-time {
         font-size: 14px;
         color: #333333;
         font-weight: 400;
      }
   }

   .divider {
      padding: 15px 0 0;
      border-top: 1px solid #dcdfe6
   }
</style>
