<template>
   <div class="divBox">
      <el-row>
         <el-col :span="24">
            <el-card shadow="never" class="dashboard-console-visit">
               <div slot="header">
                  <div class="acea-row row-middle">
                     <div class="header_title">用户统计</div>
                  </div>
               </div>
               <line-chart :xAxisData="xAxisData"
                           :yAxis="yAxis"
                           :legendData="legendData"
                           :seriesData="seriesData"
                           :axisLabelRotate="axisLabelRotate"
                           :showToolBox="true"/>
            </el-card>
         </el-col>
      </el-row>
   </div>
</template>

<script>

   import LineChart from './charts/LineChart'

   export default {
      components: { LineChart },
      data() {
         return {
            showDemo: false,
            visitDate: '30day',
            axisLabelRotate: 0,
            legendData: [],
            seriesData: [],
            xAxisData: [],
            yAxis: [
               {
                  type: 'value',
                  name: '人数',
                  axisLine: {
                     show: false
                  },
                  axisTick: {
                     show: false
                  },
                  axisLabel: {
                     color: '#7F8B9C'
                  },
                  splitLine: {
                     show: true,
                     lineStyle: {
                        color: '#F5F7F9'
                     }
                  },
                  splitArea: {
                     show: false
                  }
               }
            ]
         }
      },
      created() {

      },
      mounted() {
         this.chartUserIn30Days();
      },
      methods: {
         //30天订单量趋势
         chartUserIn30Days() {
            this.request({
               url: '/api/admin/statistic/home/chart/user/30day',
               method: 'get',
               params: { showDemo: this.showDemo }
            }).then(res => {
               if (res.code === 200) {
                  let amount = []
                  for (let key in res.data) {
                     amount.push(res.data[key]);
                     this.xAxisData.push(key);
                  }

                  this.axisLabelRotate = 40; //X轴底部文本倾斜40度
                  this.seriesData = [
                     {
                        name: '人数（人）',
                        type: 'line',
                        tooltip: true,
                        smooth: true,
                        symbol: 'none',
                        areaStyle: {
                           opacity: 0.2,
                        },
                        data: amount,
                     },
                  ];
               }
            })
         },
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
      padding-bottom: 5px;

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

   .checkTime {
      ::v-deepel-radio__input {
         display: none;
      }
   }

   .dashboard-console-visit {
      ::v-deepel-card__header {
         padding: 14px 20px !important;
      }

      ul {
         li {
            list-style-type: none;
            margin-top: 12px;
         }
      }
   }

</style>
