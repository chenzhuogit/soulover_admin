<template>
   <div class="dashboard-editor-container">
      <!-- 头部数据 -->
      <grid-card ref="gridCard" />
      <!-- 快捷入口 -->
      <grid-menu ref="gridMenu" />
      <!-- 用户概览 -->
      <overview-user ref="OverviewUser" />
      <!-- 订单统计 -->
      <orders-chart ref="OrdersChart" />
      <!-- 订单统计 -->
      <users-chart ref="UsersChart" />
   </div>
</template>

<script>
   import GridCard from './gridCard';
   import GridMenu from './gridMenu';
   import OverviewUser from './overviewUser';
   import OrdersChart from './ordersChart';
   import UsersChart from './usersChart';

   export default {
      name: 'Dashboard',
      components: { GridCard, GridMenu, OverviewUser, OrdersChart, UsersChart },
      data() {
         return {

         }
      },
      mounted() {

      },
      methods: {

      }
   }
</script>

<style lang="scss" scoped>
   .dashboard-editor-container {
      padding: 0px;
      background-color: rgb(240, 242, 245);
      position: relative;
   }
</style>
