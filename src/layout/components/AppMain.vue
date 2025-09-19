<template>
   <section class="app-main">
      <transition name="fade-transform" mode="out-in">
         <keep-alive :include="cachedViews">
            <router-view v-if="!$route.meta.link" :key="key"/>
         </keep-alive>
      </transition>
      <iframe-toggle/>
   </section>
</template>

<script>
import iframeToggle from './IframeToggle/index'
import cache from '@/plugins/cache'

export default {
   name: 'AppMain',
   components: { iframeToggle },
   computed: {
      cachedViews() {
         return this.$store.state.tagsView.cachedViews
      },
      key() {
         return this.$route.path
      }
   },
   data() {
      return {
         time: null, // 定时器
         ordersNo: cache.session.getJSON('timetask') // 上一次通知的订单号
      }
   },
   mounted() {
      if (Notification.permission === 'default') {
         Notification.requestPermission().then(permission => {
            if (permission !== 'granted') {
               console.log('用户拒绝了通知权限')
            }
         })
      }
      window.addEventListener('beforeunload', this.timeEnd)
      this.timeStart()
   },
   beforeDestroy() {
      window.removeEventListener('beforeunload', this.timeEnd)
   },
   methods: {
      /**
       * 启动定时器
       */
      timeStart() {
         const that = this
         if (null != that.time) that.timeEnd()
         that.time = setInterval(function() {
            that.task() // 定时刷新
         }, 5 * 1000)
      },
      /**
       * 关闭定时器
       */
      timeEnd() {
         if (null == this.time) return
         clearInterval(this.time)
      },
      task() {
         const that = this
         console.log('time-task')
         this.request({
            url: '/api/admin/orders/listAll',
            method: 'get',
            params: {
               pageNum: 1,
               pageSize: 1
            }
         }).then(res => {
            if (res.code === 200 && res.rows.length > 0 && res.rows[0].state === 1) {
               // if (res.code === 200 && res.rows.length > 0) {
               var ordersNo = res.rows[0].ordersNo
               if (that.ordersNo !== ordersNo) {
                  console.log(that.ordersNo, ordersNo)
                  that.ordersNo = ordersNo
                  cache.session.setJSON('timetask', ordersNo)
                  that.playAudio()
                  // 播放mp3
                  const notification = that.$notify({
                     title: '新订单提醒', duration: 10 * 1000, type: 'warning',
                     message: '您有一个新的订单，请及时处理！',
                     onClick: () => {
                        notification.close() // 立即关闭通知
                        // that.playAudio()
                        const path = '/orders/ordersProduct'
                        if (path === that.$route.path) {
                           that.$tab.refreshPage()
                        } else {
                           // 触发路由跳转
                           that.$router.replace({
                              path: path,
                              query: {}
                           })
                        }
                     }
                  })
               }
            }
         }).catch(() => {
         })
      },
      playAudio() {
         const audio = new Audio(require('@/assets/audio/order.mp3'))
         audio.play()
         // 确保音频只播放一次
         audio.addEventListener('ended', () => {
            audio.currentTime = 0 // 重置音频到开始位置
         })
      }
   }
}
</script>

<style lang="scss" scoped>
.app-main {
   /* 50= navbar  50  */
   min-height: calc(100vh - 50px);
   width: 100%;
   position: relative;
   overflow: hidden;
}

.fixed-header + .app-main {
   padding-top: 50px;
}

.hasTagsView {
   .app-main {
      /* 84 = navbar + tags-view = 50 + 34 */
      min-height: calc(100vh - 84px);
   }

   .fixed-header + .app-main {
      padding-top: 84px;
   }
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
   .fixed-header {
      padding-right: 17px;
   }
}
</style>
