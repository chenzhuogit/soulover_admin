<template>
   <div>
      <el-dialog
         title="优惠券"
         width="950px"
         append-to-body
         :visible.sync="visible"
         :modal="modal"
         :before-close="handleClose">

         <coupon-list v-if="visible" :multiSelect="multiple" :checkedRows="checkedRows" @getCouponItems="getCouponItems"/>
      </el-dialog>
   </div>
</template>

<script>
   import CouponList from '@/views/admin/components/couponList/index.vue'
   export default {
      name: 'couponListFrom',
      components: { CouponList },
      data() {
         return {
            visible: false,
            callback: function() { },
            multiple: false,     //是否多选
            modal: true,         //是否需要遮罩层
            checkedRows: [],
         }
      },
      methods: {
         handleClose() {
            this.visible = false
         },
         getCouponItems(couponItems) {
            this.callback(couponItems)
            this.visible = false
         }
      }
   }
</script>

<style lang="scss">
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }

</style>
