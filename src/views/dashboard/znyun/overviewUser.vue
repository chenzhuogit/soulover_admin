<template>
   <div class="divBox">
      <el-row :gutter="15">
         <el-col :xs="24" :sm="24" :md="24" :lg="18">
            <el-card shadow="never">
               <div class="flex flex-wrap justify-between mb30">
                  <div class="header_title">用户概览</div>
                  <div>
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
                     <el-button type="primary" size="small" class="mr15" @click="onSeach">查询</el-button>
                  </div>
               </div>
               <el-row>
                  <el-col :xs="24" :sm="24" :md="18" :lg="18">
                     <div class="user_chart">
                        <div class="acea-row">
                           <div class="user-visitUser">
                              <div class="data_num acea-row">
                                 <div class="inone">
                                    <div class="user_reg_tit">注册用户数量:{{ userView.registerNum || 0 }}</div>
                                    <div class="reg_time">环比增长率：{{ userView.registerNumRatio || "0%" }}</div>
                                 </div>
                              </div>
                           </div>
                           <div class="user-visitUser-ti column_center">
                              <span class="num_data">{{ userView.pageviews }}</span>
                              <span>访客</span>
                           </div>
                        </div>
                        <div class="orderUser">
                           <div class="user-orderUser acea-row">
                              <div class="data_num acea-row">
                                 <div class="inone">
                                    <div class="user_reg_tit">活跃用户数量:{{ userView.activeUserNum || 0 }}</div>
                                    <div class="reg_time">环比增长率：{{ userView.activeUserNumRatio || "0%" }}</div>
                                 </div>
                              </div>
                           </div>
                           <div class="user-orderUser-ti column_center">
                              <span class="num_data">{{ userView.orderUserNum }}</span>
                              <span>下单</span>
                           </div>
                        </div>
                        <div class="acea-row payOrderUser">
                           <div class="user-payOrderUser acea-row">
                              <div class="data_num acea-row">
                                 <div class="inone">
                                    <div class="user_reg_tit">充值用户数量:{{ userView.rechargeUserNum || 0 }}</div>
                                    <div class="reg_time">环比增长率：{{ userView.rechargeUserNumRatio || "0%" }}</div>
                                 </div>
                                 <div class="inone">
                                    <div class="user_reg_tit">客单价:{{ userView.customerPrice || "0:00" }}</div>
                                 </div>
                              </div>
                           </div>
                           <div class="user-payOrderUser-ti column_center">
                              <span class="num_data"> {{ userView.orderPayUserNum || 0 }}</span>
                              <span>成交用户</span>
                           </div>
                        </div>
                     </div>
                  </el-col>
               </el-row>
            </el-card>
         </el-col>
         <el-col :xs="24" :sm="24" :md="24" :lg="6">
            <el-card shadow="never">
               <div class="header_title">用户渠道</div>
               <pie-chart :chart-data="optionData" :height="'337px'" v-if="optionData"></pie-chart>
            </el-card>
         </el-col>
      </el-row>
   </div>
</template>

<script>
   import timeOptions from '@/utils/timeOptions';
   import PieChart from './charts/index'

   export default {
      components: { PieChart  },
      data() {
         return {
            optionData: {},
            userView: {},
            dateLimit: '',
            dateLimitPram: '',
            timeVal: [],
            pickerOptions: timeOptions, //快捷时间选项
         }
      },
      created() {
         const end = new Date();
         const start = new Date();
         start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
         this.timeVal = [start, end];
      },
      mounted() {
         this.dateLimit = 'lately7';
         this.dateLimitPram = 'lately7';
         this.getUserOverview();
         this.getChannel()
      },
      methods: {
         getChannel() {
            let platformData = [
               { name: 'H5', value: 0, channel: 'h5' },
               { name: 'APP', value: 0, channel: 'app' },
               { name: '小程序', value: 0, channel: 'routine' },
               { name: '公众号', value: 0, channel: 'public' }
            ]

            this.request({
               url: '/api/admin/statistic/home/userPlatformCount',
               method: 'get',
               params: {}
            }).then(res => {
               if (res.code === 200) {
                  let channelData = [];
                  platformData.forEach(item => {
                     for(let i = 0;i < res.rows.length; i++) {
                        let item2 = res.rows[i];
                        if (item.channel === item2.channel) {
                           channelData.push({
                              name: item.name,
                              value: item2.count,
                              channel: item2.channel,
                           });
                           continue;
                        }
                     }
                  });

                  this.optionData = {
                     tooltip: {
                        trigger: 'item'
                     },
                     legend: {
                        orient: 'vertical',
                        top: '0%',
                        left: 'right'
                     },
                     series: [
                        {
                           name: '访问来源',
                           type: 'pie',
                           radius: ['40%', '70%'],
                           avoidLabelOverlap: false,
                           label: {
                              show: false,
                              position: 'center'
                           },
                           labelLine: {
                              show: false
                           },
                           emphasis: {
                              label: {
                                 show: true,
                                 fontSize: 20,
                                 fontWeight: 'bold'
                              }
                           },
                           data: channelData
                        }
                     ]
                  }
               }
            }).catch(() => { })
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
               this.getUserOverview();
            } else {
               this.dateLimitPram = limit;
               this.getUserOverview();
            }
         },
         onSeach() {
            this.getUserOverview();
         },
         //用户概览
         getUserOverview() {
            this.request({
               url: '/api/admin/statistic/home/user/overview',
               method: 'get',
               params: { dateLimit: this.dateLimitPram }
            }).then(res => {
               if (res.code === 200) {
               //   console.log(res.data);
                  this.userView = res.data;
               }
            }).catch(() => { })
         }
      }
   }
</script>

<style lang="scss" scoped>
   .divBox {
      padding: 0px 15px 15px 15px;
   }

   .header_title {
      font-size: 16px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 600;
      color: #000000;
      padding-left: 8px;
      position: relative;

      &::before {
         position: absolute;
         content: '';
         width: 2px;
         height: 18px;
         background: #1890ff;
         top: 2px;
         left: 0;
      }
   }

   .flex {
      display: flex;
   }
   .flex-wrap {
      flex-wrap: wrap;
   }
   .justify-between {
      justify-content: space-between;
   }
   .header {
      &-title {
         font-size: 16px;
         color: rgba(0, 0, 0, 0.85);
      }
      &-time {
         font-size: 12px;
         color: #000000;
         opacity: 0.45;
      }
   }

   .data_num {
      height: 100px;
   }
   .user_chart {
      min-width: 900px;
   }
   .user-visitUser {
      width: 78%;
      height: 90px;
      background: #f2f6ff;
      // padding: 18px 0 18px 17px;
      -webkit-box-sizing: border-box;
      box-sizing: border-box;
      @media screen and (max-width: 1200px) {
         width: 55%;
      }
      @media screen and (max-width: 900px) {
         width: 35%;
      }
   }
   .user-visitUser-ti {
      width: 287px;
      height: 90px;
      background: #1890ff;
      transform: perspective(5.3em) rotateX(-11deg);
      margin-left: -93px;
      margin-top: 6px;
      text-align: center;
      color: #fff;
      font-size: 14px;
   }
   .column_center {
      display: flex;
      flex-direction: column;
      // justify-content: center;
      align-items: center;
      padding-top: 17px;
   }
   .orderUser {
      position: relative;
      top: -6px;
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      white-space: normal;
   }
   .payOrderUser {
      position: relative;
      top: -16px;
   }
   .user-orderUser {
      width: 78%;
      height: 90px;
      background: #f1fffa;
      box-sizing: border-box;
      @media screen and (max-width: 1200px) {
         width: 55%;
      }
      @media screen and (max-width: 900px) {
         width: 35%;
      }
   }
   .user-orderUser-ti {
      width: 218px;
      height: 93px;
      background: #4bcad5;
      transform: perspective(7.4em) rotateX(-20deg);
      margin-left: -59px;
      margin-top: 5px;
      text-align: center;
      color: #fff;
      font-size: 14px;
   }
   .user-orderUser-change,
   .user-orderUser-changeduan {
      height: 90px;
      border-bottom: 1px solid #d8d8d8;
      border-top: 1px solid #d8d8d8;
      margin-left: -19px;
   }
   .user-orderUser-change {
      width: 128px;
   }
   .user-payOrderUser {
      width: 78%;
      height: 90px;
      background: #f3f4f8;
      box-sizing: border-box;
      margin-top: 1px;
      @media screen and (max-width: 1200px) {
         width: 55%;
      }
      @media screen and (max-width: 900px) {
         width: 35%;
      }
   }
   .user-payOrderUser-ti {
      width: 145px;
      height: 87px;
      background: #5e7092;
      transform: perspective(3em) rotateX(-13deg);
      margin-left: -22px;
      margin-top: 13px;
      text-align: center;
      color: #fff;
      font-size: 14px;
   }
   .num_data {
      font-size: 24px;
      color: #fff;
      font-weight: 600;
      line-height: 33px;
   }
   .inone {
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-left: 61px;
   }

   .user_reg_tit {
      font-size: 16px;
      color: #333;
      font-weight: bold;
   }
   .reg_time {
      font-size: 14px;
      padding: 10px 0 10px;
      color: #333;
   }

</style>
