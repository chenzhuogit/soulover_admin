<template>
   <div :class="className" :style="{height:height,width:width}" />
</template>

<script>
   import * as echarts from 'echarts';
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
            default: '300px'
         },
         chartData: {
            type: Object,
            default: null,
         },
      },
      data() {
         return {
            chart: null
         }
      },
      mounted() {
         this.$nextTick(() => {
            this.initChart()
         })
      },
      beforeDestroy() {
         if (!this.chart) {
            return
         }
         this.chart.dispose()
         this.chart = null
      },
      watch: {
         chartData: {
            handler(newVal, oldVal) {
               this.initChart();
            },
            deep: true, // 对象内部属性的监听，关键。
         },
      },
      methods: {
         initChart() {
            if(!this.chart) {
               this.chart = echarts.init(this.$el, 'macarons')
            }

            if(this.chartData) {
               this.chart.setOption(this.chartData);
            }
         }
      }
   }
</script>
