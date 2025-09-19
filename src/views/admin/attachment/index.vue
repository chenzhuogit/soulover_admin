<template>
   <div class="app-container">
      <image-matters ref="UploadImage" :pictureType="pictureType" :multiple="true" />
   </div>
</template>

<script>
   import ImageMatters from '@/views/components/upload/imageMatters/index.vue'

   export default {
      components: {
         ImageMatters,
      },
      name: 'Attachment',
      data() {
         return {
            pictureType: 'maintain',
         }
      },
      mounted() {

      },
      methods: {

      }
   }
</script>

<style scoped lang="scss">

</style>
