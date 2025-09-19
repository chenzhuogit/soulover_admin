<template>
   <div :class="className" :style="{height:height,width:width}"/>
</template>

<script>
   import * as echarts from 'echarts'

   require('echarts/theme/macarons') // echarts theme
   import resize from '@/views/dashboard/mixins/resize'

   export default {
      mixins: [resize],
      props: {
         className: {
            type: String,
            default: 'chart'
         },
         width: {
            type: String,
            default: '100%'
         },
         height: {
            type: String,
            default: '350px'
         },
         autoResize: {
            type: Boolean,
            default: true
         },
         showToolBox: {
            type: Boolean,
            default: false
         },
         axisLabelRotate: {   //X轴底部文本倾斜度
            type: Number,
            default: 0,
         },
         seriesData: {
            type: Array,
            default: () => [],
         },
         xAxisData: {
            type: Array,
            default: () => [],
         },
         yAxis: {
            type: Array,
            default: () => [],
         },
         legendData: {
            type: Array,
            default: () => [],
         },

      },
      data() {
         return {
            chart: null,
         }
      },
      watch: {
         seriesData: {
            deep: true,
            handler(newVal, oldVal) {
               this.initOrUpdateChart()
            }
         }
      },
      mounted() {
         this.$nextTick(() => {
            this.initOrUpdateChart()
         })
      },
      beforeDestroy() {
         if (!this.chart) {
            return
         }
         this.chart.dispose()
         this.chart = null
      },
      methods: {
         initOrUpdateChart() {
            if(!this.chart) {
               this.chart = echarts.init(this.$el, 'macarons')
            }

            let option = {
               toolbox: {
                  show: this.showToolBox,
                  feature: {
                     dataView: { show: true, readOnly: false },
                     magicType: {
                        type: ['line', 'bar'],
                        option: {
                           line: {

                           }
                        }
                     },
                  }
               },
               legend: {
                  data: this.legendData
               },
               tooltip: {
                  show: true,
                  trigger: 'axis',
                  axisPointer: {
                     type: 'cross',
                     label: {
                        show: true,
                        precision: 0
                     },
                  },
               },
               grid: {
                  left: 10,
                  right: 10,
                  bottom: 10,
                  top: 40,
                  containLabel: true
               },
               xAxis: {
                  type: 'category',
                  axisLine: {
                     lineStyle: {
                        color: '#D7DDE4',
                     },
                  },
                  axisTick: {
                     alignWithLabel: true,
                     lineStyle: {
                        color: '#D7DDE4',
                     },
                  },
                  splitLine: {
                     show: false,
                     lineStyle: {
                        color: '#F5F7F9',
                     },
                  },
                  axisLabel: {
                     interval: 0,
                     rotate: this.axisLabelRotate,
                     color: '#7F8B9C',
                  },
                  data: this.xAxisData,
               },
               yAxis: this.yAxis,
               series: this.seriesData
            }

            this.chart.setOption(option, true);
         },
      }
   }
</script>
