<template>
   <div>
      <el-dialog
         title="商品列表"
         width="950px"
         append-to-body
         :visible.sync="visible"
         :modal="modal"
         :before-close="handleClose">

         <product-list v-if="visible" :multiSelect="multiple" :checkedRows="checkedRows" @getProductItems="getProductItems"/>
      </el-dialog>
   </div>
</template>

<script>
   import ProductList from '@/views/admin/components/productList/index.vue'
   export default {
      name: 'productListFrom',
      components: { ProductList },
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
         getProductItems(productItems) {
            this.callback(productItems)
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
