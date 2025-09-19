<template>
   <div class="divBox">
      <el-row :gutter="15">
         <el-col :xs="24" :sm="24" :md="24" :lg="12">
            <el-card shadow="never">
               <div class="header_title">快捷入口</div>
               <div class="nav_grid">
                  <div class="nav_grid_item" v-for="(item, index) in navList" :key="index"
                       @click="navigatorTo(item.url)" v-if="checkPermi(item.perms)">
                     <div class="pic_badge" :style="{ backgroundColor: item.bgColor }">
                        <span class="iconfont" :class="item.icon"></span>
                     </div>
                     <p>{{ item.title }}</p>
                  </div>
               </div>
            </el-card>
         </el-col>

         <el-col :xs="24" :sm="24" :md="24" :lg="12">
            <el-card shadow="never">
               <div class="header_title">运营数据</div>
               <div class="nav_grid">
                  <div v-for="(item, index) in businessList" :key="index"
                     class="nav_grid_item" @click="">
                     <p class="num_data">{{ item.value || 0 }}</p>
                     <p class="label">{{ item.title }}</p>
                  </div>
               </div>
            </el-card>
         </el-col>
      </el-row>
   </div>
</template>

<script>
   import { checkPermi } from '@/utils/permission'

   export default {
      data() {
         return {
            navList: [
               { bgColor: '#1890FF', title: '用户管理', icon: 'icon-yonghuzhongxin', url: '/AppUser/userList', perms: ['user:list'] },
               { bgColor: '#1BBE6B', title: '系统配置', icon: 'icon-xitongguanli', url: '/operation/allocation', perms: ['allocation:list'] },
               { bgColor: '#9C26B0', title: '服务管理', icon: 'icon-service', url: '/product/productCenter', perms: ['product:list'] },
               { bgColor: '#F56C6C', title: '服务订单', icon: 'icon-dingdan', url: '/orders/ordersProduct', perms: ['ordersProduct:list'] },
               { bgColor: '#1890FF', title: '优惠券',   icon: 'icon-youhuiquan', url: '/marketing/coupon/couponCategory', perms: ['coupon:category:list'] },
               { bgColor: '#EF9C20', title: '入驻审核', icon: 'icon-shangjiaruzhuguanli', url: '/worker/workerCert', perms: ['workerCert:list'] },
               { bgColor: '#F37B1D', title: '服务评论', icon: 'icon-pinglun', url: '/msg/comment', perms: ['comment:list'] },
               { bgColor: '#4BCAD5', title: '会员管理', icon: 'icon-huiyuanguanli', url: '/AppUser/member/vipUsers', perms: ['vip:user:list'] },
               { bgColor: '#8DC63F', title: '提现审核', icon: 'icon-tixian', url: '/finance/cashout', perms: ['cashout:list'] },
               { bgColor: '#A277FF', title: '素材管理', icon: 'icon-sucai', url: '/operation/attachment', perms: ['attachment:list'] },
            ],
            businessList: [],
         }
      },
      mounted() {
         this.getList();
      },
      methods: {
         checkPermi,
         navigatorTo(path) {
            if(path) {
               this.$router.push(path);
            }
         },
         getList() {
            this.request({
               url: '/api/admin/statistic/home/business',
               method: 'get',
               params: {}
            }).then(res => {
               if (res.code === 200) {
                  this.businessList = res.rows;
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
      margin-bottom: 10px;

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

   .nav_grid {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin-bottom: 0px;
   }

   .nav_grid_item {
      width: 20%;
      height: 100px;
      margin-top: 20px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      cursor: pointer;

      img {
         width: 58px;
         height: 58px;
      }

      .pic_badge {
         width: 58px;
         height: 58px;
         display: flex;
         justify-content: center;
         align-items: center;
         color: #fff;
         border-radius: 4px;

         .iconfont {
            font-size: 30px;
         }
      }

      p {
         height: 17px;
         font-size: 14px;
         font-family: PingFangSC-Regular, PingFang SC;
         font-weight: 400;
         color: #000000;
         line-height: 17px;
         margin-top: 12px;
      }

      .num_data {
         font-size: 28px;
         font-weight: 600;
         color: #333;
         text-align: center;
         margin-bottom: 18px;
      }

      .label {
         font-size: 14px;
         color: #666666;
         text-align: center;
      }
   }

</style>
