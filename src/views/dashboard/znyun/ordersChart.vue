<template>
   <div class="divBox">
      <el-row>
         <el-col :span="24">
            <el-card shadow="never" class="dashboard-console-visit">
               <div slot="header">
                  <div class="acea-row row-between-wrapper">
                     <div class="acea-row row-middle">
                        <div class="header_title">订单统计</div>
                     </div>
                     <div class="checkTime">
                        <el-radio-group v-model="visitDate" class="pb10 pt5" @change="radioChange">
                           <el-radio-button label="30day">30天</el-radio-button>
                           <el-radio-button label="week">周</el-radio-button>
                           <el-radio-button label="month">月</el-radio-button>
                           <el-radio-button label="year">年</el-radio-button>
                        </el-radio-group>
                     </div>
                  </div>
               </div>
               <span class="font12">订单量趋势</span>
               <line-chart :xAxisData="xAxisData"
                           :yAxis="yAxis"
                           :legendData="legendData"
                           :seriesData="seriesData"
                           :axisLabelRotate="axisLabelRotate"/>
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
                  name: '金额',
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
                     show: true
                  }
               },
               {
                  type: 'value',
                  name: '数量',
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
                     show: true
                  }
               }
            ]
         }
      },
      created() {

      },
      mounted() {
         this.radioChange(this.visitDate);
      },
      methods: {
         radioChange(val) {
            if(val === '30day') {
               this.chartOrderIn30Days();
            } else {
               this.chartOrders(val);
            }
         },
         //30天订单量趋势
         chartOrderIn30Days() {
            this.xAxisData = [];
            this.request({
               url: '/api/admin/statistic/home/chart/order/30day',
               method: 'get',
               params: { showDemo: this.showDemo }
            }).then(res => {
               if (res.code === 200) {
                  let amount = []
                  let quantity = []
                  for (let key in res.data.amount) {
                     amount.push(Number(res.data.amount[key]))
                     this.xAxisData.push(key)
                  }
                  for (let key in res.data.quantity) {
                     quantity.push(Number(res.data.quantity[key]))
                  }

                  this.axisLabelRotate = 40; //X轴底部文本倾斜40度
                  this.legendData = ['订单金额', '订单数']
                  this.seriesData = [
                     {
                        name: this.legendData[0],
                        type: 'bar',
                        itemStyle: {
                           color: '#5B8FF9'
                        },
                        data: amount
                     },
                     {
                        name: this.legendData[1],
                        type: 'line',
                        smooth: true,
                        itemStyle: {
                           color: '#4BCAD5'
                        },
                        yAxisIndex: 1,
                        data: quantity
                     }
                  ]
               }
            })
         },
         chartOrders(type) {
            let url = '';
            let legendData = [];
            switch(type) {
               case 'week':
                  url = '/api/admin/statistic/home/chart/order/week';
                  legendData = ['上周金额', '本周金额', '上周订单数', '本周订单数'];
                  break;
               case 'month':
                  url = '/api/admin/statistic/home/chart/order/month';
                  legendData = ['上月金额', '本月金额', '上月订单数', '本月订单数'];
                  break;
               case 'year':
                  url = '/api/admin/statistic/home/chart/order/year';
                  legendData = ['去年金额', '今年金额', '去年订单数', '今年订单数'];
                  break;
            }

            this.xAxisData = [];
            this.request({
               url: url,
               method: 'get',
               params: { showDemo: this.showDemo }
            }).then(res => {
               if (res.code === 200) {
                  let preAmount = []
                  let amount = []
                  let quantity = []
                  let preQuantity = []
                  for (let key in res.data.preAmount) {
                     preAmount.push(Number(res.data.preAmount[key]))
                     this.xAxisData.push(key)
                  }
                  for (let key in res.data.amount) {
                     amount.push(Number(res.data.amount[key]))
                  }
                  for (let key in res.data.preQuantity) {
                     preQuantity.push(Number(res.data.preQuantity[key]))
                  }
                  for (let key in res.data.quantity) {
                     quantity.push(Number(res.data.quantity[key]))
                  }

                  this.axisLabelRotate = 0;
                  this.legendData = legendData
                  this.seriesData = [
                     {
                        name: this.legendData[0],
                        type: 'bar',
                        itemStyle: {
                           color: '#5B8FF9'
                        },
                        data: preAmount
                     },
                     {
                        name: this.legendData[1],
                        type: 'bar',
                        itemStyle: {
                           color: '#4BCAD5'
                        },
                        data: amount
                     },
                     {
                        name: this.legendData[2],
                        type: 'line',
                        smooth: true,
                        itemStyle: {
                           color: '#768A9C'
                        },
                        yAxisIndex: 1,
                        data: preQuantity
                     },
                     {
                        name: this.legendData[3],
                        type: 'line',
                        smooth: true,
                        itemStyle: {
                           color: '#E6A23C'
                        },
                        yAxisIndex: 1,
                        data: quantity
                     }
                  ]
               }
            }).catch(() => { })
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
