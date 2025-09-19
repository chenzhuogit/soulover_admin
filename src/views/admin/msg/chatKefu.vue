<template>
   <div class="app-container">
      <el-card class="chat_bg" style="margin: -15px -20px -26px">
         <JwChat-index :config="config" :showRightBox='false' :scrollType="scrollType" height="600px"
                       :taleList="historyList.list" @enter="bindEnter" @clickTalk="talkEvent"
                       v-model="inputMsg" :toolConfig="tool" :winBarConfig="winBarConfig" >
            <JwChat-rightbox :config="rightConfig" @click="rightClick" />
         </JwChat-index>
      </el-card>
      <audio src="http://api.znyun.net.cn/file/audio/msg1.mp3" ref='audio'
             hidden></audio>
   </div>
</template>

<script>
   export default {
      name: "Kefu",
      data() {
         return {
            loading: false,// 显示搜索条件
            queryParams: {
               pageNum: 1,
               pageSize: 10,
            },

            queryParams2: {
               pageNum: 1,
               pageSize: 10,
               chatId: 0
            },

            historyList: {
               list: [],
               total: 0,
               totalPage: 0
            },

            /* ******************************************** */
            /* ******************************************** */
            /* ******************************************** */

            inputMsg: '',
            scrollType: 'scroll',

            tool: {
               // show: ['file', 'history', 'img', ['文件1', '', '美图']],
               // showEmoji: false,
               callback: this.toolEvent
            },
            config: {
               img: 'http://api.znyun.net.cn/file/images/avatar_kefu.png',
               name: '客服-薇薇',
               dept: '点击可加载更多历史聊天记录',
               callback: this.bindCover,
               historyConfig:{
                  show: true,
                  tip: '加载更多',                        //滚动到顶时候显示的提示
                  callback: this.bindLoadHistory,     //点击加载更多的回调函数
               },
               quickList: [
                  {text: '这里是jwchat，您想了解什么问题。'},
                  {text: 'jwchat是最好的聊天组件'},
                  {text: '谁将烟焚散，散了纵横的牵绊；听弦断，断那三千痴缠。'},
                  {text: '长夏逝去。山野间的初秋悄然涉足。'},
                  {text: '江南风骨，天水成碧，天教心愿与身违。'},
                  {text: '总在不经意的年生。回首彼岸。纵然发现光景绵长。'},
                  {text: '外面的烟花奋力的燃着，屋里的人激情的说着情话'},
                  {text: '假如你是云，我就是雨，一生相伴，风风雨雨；'},
                  {text: '即使泪水在眼中打转，我依旧可以笑的很美，这是你学不来的坚强。'},
                  {text: '因为不知来生来世会不会遇到你，所以今生今世我会加倍爱你。'},
               ]
            },
            rightConfig: {
               listTip: '当前在线',
               notice: '【公告】这是一款高度自由的聊天组件，基于AVue、Vue、Element-ui开发。点个赞再走吧 ',
               list: [
                  {
                     name: 'JwChat',
                     "img": "../image/three.jpeg"
                  },
                  {
                     name: '留恋人间不羡仙',
                     "img": "../image/one.jpeg"
                  },
                  {
                     name: '只盼流星不盼雨',
                     "img": "../image/two.jpeg"
                  }
               ]
            },
            winBarConfig: {
               active: '0',
               width: '160px',
               listHeight: '60px',
               list: [],
               callback: this.bindWinBar,

            },

            MESSAGE_TYPE: {
               SYSTEM: 0,
               TEXT: 1,
               IMAGE: 2,
               AUDIO: 3,
               VIDEO: 4
            },
            shopId: 1,
            curChatId: false,
            userId: false,
            websocket: false,
            connected: false,
            connecting: false,
         }
      },
      mounted() {
         this.getChatsList();
         this.initWebSocket();
      },
      destroyed() {
         if (this.websocket) {
            this.websocket.close(); // 页面销毁后断开websocket连接
         }
      },
      methods: {
         /** 搜索按钮操作 */
         handleQuery() {
            this.queryParams.pageNum = 1;
            this.getChatsList();
         },
         handleQuery2() {
            this.queryParams2.pageNum = 1;
            this.scrollType = "scroll";
            this.getChatsHistoryList();
            this.setReadStatus();
         },
         /** 重置按钮操作 */
         resetQuery() {
            this.resetForm("queryForm");
            this.handleQuery();
         },
         getChatsList() {
            this.loading = true;
            this.request({
               url: '/api/admin/chatsC2S/JwChat/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false;
               if (res.code === 200) {
                  this.winBarConfig.list = res.rows;
                  if(res.total > 0) {
                     this.winBarConfig.active = res.rows[0].id;

                     this.curChatId = res.rows[0].id;
                     this.userId = res.rows[0].userId;
                     this.queryParams2.chatId = res.rows[0].id;
                     this.handleQuery2();
                  }
               }
            }).catch(() => {
               this.loading = false
            })
         },
         getChatsHistoryList() {
            this.request({
               url: '/api/admin/chatsC2S/history/JwChat/list',
               method: 'get',
               params: this.queryParams2
            }).then(res => {
               if (res.code === 200) {
                  if (this.queryParams2.pageNum == 1) this.historyList.list = []
                  this.historyList.list = [...res.rows, ...this.historyList.list]; //追加新数据

                  this.historyList.total = res.total;
                  this.historyList.totalPage = Math.floor((res.total + this.queryParams2.pageSize - 1) / this.queryParams2.pageSize);
               }
            }).catch(() => {

            })
         },

         bindEnter () {
            if (!this.connected || this.connecting) {
               this.msgInfo("WebSocket尚未连接~");
               return;
            }
            if(!this.userId) {
               this.msgInfo("没有选择用户");
               return;
            }

            let data = {
               chatId: this.curChatId,
               userId: this.userId,
               content: this.inputMsg,
               sendType: 2,                            //客服类型
               messageType: this.MESSAGE_TYPE.TEXT,
               chatsType: 1
            }
            this.websocket.send(JSON.stringify(data));

            //          console.log("bindEnter", this.curChatId, this.userId);
            //          console.log(this.inputMsg);
         },
         /**
          * @description:
          * @param {*} type 当前点击的按钮
          * @param {*} plyload 附加文件或者需要处理的数据
          * @return {*}
          */
         toolEvent (type, plyload) {
            console.log('tools', type, plyload)
         },
         /**
          * @description: 点击加载更多的回调函数
          * @param {*}
          * @return {*}
          */
         bindLoadHistory () {
            if(this.queryParams2.pageNum < this.historyList.totalPage) {
               this.queryParams2.pageNum ++;
               this.scrollType = "noroll";
               this.getChatsHistoryList();
            } else {
               this.config.historyConfig.tip = "没有更多消息了";
            }
         },
         bindCover (type) {
            this.bindLoadHistory();
         },
         bindWinBar (play = {}) {
            const {type, data={}} = play
            //       console.log("bindWinBar");
            //       console.log(data);
            if(type === 'winBar'){
               const { id, dept, name, img, userId } = data
               this.winBarConfig.active = id;
               if(this.curChatId != id) {
                  this.curChatId = id;
                  this.userId = userId;
                  this.queryParams2.chatId = id;
                  this.handleQuery2();
               }

            } else if(type === 'winBtn'){
               for(let i = 0; i < this.winBarConfig.list.length; i++) {
                  if(data.target.id === this.winBarConfig.list[i].id) {
                     this.winBarConfig.list.splice(i, 1);
                     break;
                  }
               }
            }
         },
         talkEvent(obj) {
            console.log("talkEvent");
            //      console.log(obj);

         },
         rightClick (type) {
            console.log('rigth', type)
         },

         /** ****************************************************************/
         /** *************************** WebSocket **************************/
         /** ****************************************************************/

         initWebSocket() {
            if (this.connected || this.connecting) {
               this.msgInfo("正在连接或者已经连接，请勿重复连接");
               return;
            }
            this.connecting = true;
            this.websocket = new WebSocket(process.env.VUE_APP_BASE_WSS + this.shopId);
            this.websocket.onmessage = this.onSocketMessage;
            this.websocket.onerror = this.onSocketError;
            this.websocket.onopen = this.onSocketOpen;
            this.websocket.onclose = this.onSocketClose;
         },
         onSocketOpen() {
            this.connecting = false;
            this.connected = true;
            // 连接建立之后执行send方法发送数据，这个和自己的后端沟通好需要传什么数据，我的是要进行token验证
            console.log("WebSocket连接成功");

         },
         onSocketError(e) {
            this.connecting = false
            this.connected = false
            //连接错误
            console.log("WebSocket连接失败");
            console.log(e);
         },
         onSocketMessage(e) {
            // 数据接收
            let msg = JSON.parse(e.data);
            //       console.log(e.data);

            this.playMsgAudio();
            if(!this.userId) {
               this.getChatsList();
            } else if(this.userId == Number(msg.userId)) {
               this.historyList.list.push(msg);
               this.setReadStatus();
            } else {
               if(msg.chatId != null) {
                  this.updateWinBarConfig(msg.chatId);
               }
            }
            //           console.log(e.data);
         },
         onSocketClose(e) {
            this.connecting = false
            this.connected = false
            // 关闭连接
            console.log("WebSocket已关闭连接", e);
         },

         setReadStatus() {
            if(this.curChatId) {
               this.request({
                  url: '/api/admin/chatsC2S/setRead',
                  method: 'post',
                  params: {
                     chatId: this.curChatId,
                     sendType: 1
                  }
               }).then(res => {
                  if (res.code === 200) {
                     console.log("设置所有用户->客服的聊天消息为已读");
                     for(let i = 0; i < this.winBarConfig.list.length; i++) {
                        if(this.curChatId == this.winBarConfig.list[i].id) {
                           this.winBarConfig.list[i].readNum = 0;
                           break;
                        }
                     }
                  }
               }).catch(() => {

               })
            }
         },

         updateWinBarConfig(chatId) {
            console.log("updateWinBarConfig", chatId);
            if(null == chatId || this.curChatId === Number(chatId)) return;

            this.request({
               url: '/api/admin/chatsC2S/JwChat/getOne',
               method: 'get',
               params: { chatId }
            }).then(res => {
               if (res.code === 200) {
                  //          console.log(res.data);
                  let oldObj = null;
                  for(let i = 0; i < this.winBarConfig.list.length; i++) {
                     if(chatId === this.winBarConfig.list[i].id) {
                        oldObj = this.winBarConfig.list[i];
                        this.winBarConfig.list.splice(i, 1);
                        break;
                     }
                  }
                  let newObj = res.data;
                  if(oldObj != null) {
                     newObj.readNum = oldObj.readNum + 1;
                  }
                  this.winBarConfig.list.unshift(newObj);
               }
            }).catch(() => {

            })
         },
         playMsgAudio() {
            this.$refs.audio.play();
            console.log('收到新消息')
         },
      },

   }
</script>

<style>

   .chat_bg {
      /*background-image: linear-gradient(to bottom right,#7a88ff,#7affaf);*/
      background-image: linear-gradient(to bottom right,#EDEDED,#EBEBEB);
   }

</style>
