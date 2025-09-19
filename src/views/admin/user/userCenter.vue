<template>
   <div class="app-container">
      <div style="display: inline-block;font-size:18px;margin-bottom: 10px;">
         <el-page-header @back="prev" content="用户详情">
         </el-page-header>
      </div>
      <el-tabs v-model="activeName" @tab-click="handleTabClick">
         <el-tab-pane label="基本信息" name="tab0">
            <UserDetails ref="UserDetails"/>
         </el-tab-pane>
         <el-tab-pane label="经营信息" name="tab1">
            <UserBusiness ref="UserBusiness"/>
         </el-tab-pane>
         <el-tab-pane label="提现记录" name="tab2">
            <UserCashOut ref="UserCashOut"/>
         </el-tab-pane>
         <el-tab-pane label="钱包明细" name="tab3">
            <UserWallet ref="UserWallet"/>
         </el-tab-pane>
         <el-tab-pane label="支付记录" name="tab4">
            <UserRecharge ref="UserRecharge"/>
         </el-tab-pane>
         <el-tab-pane label="浏览足迹" name="tab5">
            <UserBrowse ref="UserBrowse"/>
         </el-tab-pane>
         <el-tab-pane label="我的访客" name="tab6">
            <UserVisitor ref="UserVisitor"/>
         </el-tab-pane>
         <el-tab-pane label="上门地址" name="tab7">
            <UserAddress ref="UserAddress"/>
         </el-tab-pane>
         <el-tab-pane label="我的订单" name="tab8">
            <UserOrders ref="UserOrders"/>
         </el-tab-pane>
         <el-tab-pane label="我的接单" name="tab9">
            <UserTakeOrders ref="UserTakeOrders"/>
         </el-tab-pane>
         <el-tab-pane label="我的投诉" name="tab10">
            <UserComplaint ref="UserComplaint"/>
         </el-tab-pane>
         <el-tab-pane label="我的团队" name="tab11">
            <UserTeam ref="UserTeam"/>
         </el-tab-pane>
      </el-tabs>
   </div>
</template>

<script>
   import UserDetails from '@/views/admin/user/UserDetails';
   import UserBusiness from '@/views/admin/user/UserBusiness';
   import UserCashOut from '@/views/admin/user/UserCashOut';
   import UserWallet from '@/views/admin/user/UserWallet';
   import UserRecharge from '@/views/admin/user/UserRecharge';
   import UserBrowse from '@/views/admin/user/UserBrowse';
   import UserVisitor from '@/views/admin/user/UserVisitor';
   import UserAddress from '@/views/admin/user/UserAddress';
   import UserOrders from '@/views/admin/user/UserOrders';
   import UserTakeOrders from '@/views/admin/user/UserTakeOrders';
   import UserComplaint from '@/views/admin/user/UserComplaint';
   import UserTeam from '@/views/admin/user/UserTeam';


   export default {
      components: {
         UserDetails,        //用户详情
         UserBusiness,       //服务统计
         UserCashOut,        //提现记录
         UserWallet,         //钱包明细
         UserRecharge,       //充值明细
         UserBrowse,         //浏览足迹
         UserVisitor,        //我的访客
         UserAddress,        //上门地址
         UserOrders,         //我的订单
         UserTakeOrders,     //我的接单
         UserComplaint,      //我的投诉
         UserTeam            //我的团队
      },
      name: "UserCenter",
      data() {
         return {
            userId: '',
            activeName: 'tab0',
         }
      },
      mounted() {
         this.userId = this.$route.query && this.$route.query.userId;
         this.setTabActivate(this.activeName)
      },
      methods: {
         // 返回上一级
         prev() {
            this.$store.dispatch('tagsView/delView', this.$route)
            this.$router.back()
         },
         handleTabClick(tab, event) {
            this.activeName = tab._props.name;
            this.setTabActivate(this.activeName);
         },
         setTabActivate(tabName) {
            if (tabName === 'tab0') {
               this.$refs.UserDetails.activated(this.userId);
            } else if (tabName === 'tab1') {
               this.$refs.UserBusiness.activated(this.userId);
            } else if (tabName === 'tab2') {
               this.$refs.UserCashOut.activated(this.userId);
            } else if (tabName === 'tab3') {
               this.$refs.UserWallet.activated(this.userId);
            } else if (tabName === 'tab4') {
               this.$refs.UserRecharge.activated(this.userId);
            } else if (tabName === 'tab5') {
               this.$refs.UserBrowse.activated(this.userId);
            } else if (tabName === 'tab6') {
               this.$refs.UserVisitor.activated(this.userId);
            } else if (tabName === 'tab7') {
               this.$refs.UserAddress.activated(this.userId);
            } else if (tabName === 'tab8') {
               this.$refs.UserOrders.activated(this.userId);
            } else if (tabName === 'tab9') {
               this.$refs.UserTakeOrders.activated(this.userId);
            } else if (tabName === 'tab10') {
               this.$refs.UserComplaint.activated(this.userId);
            } else if (tabName === 'tab11') {
               this.$refs.UserTeam.activated(this.userId);
            }
         }
      },
   }
</script>

<style>

</style>
