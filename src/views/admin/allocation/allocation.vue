<template>
   <div class="app-container">
      <el-tabs v-model="activeName" @tab-click="handleClick">
         <el-tab-pane label="全局系统配置" name="xitong">
         </el-tab-pane>
         <el-tab-pane label="财务配置" name="caiwu">
         </el-tab-pane>
         <el-tab-pane label="佣金配置" name="yongjin">
         </el-tab-pane>
         <el-tab-pane label="微信配置" name="fifth">
         </el-tab-pane>
         <el-tab-pane label="支付宝配置" name="sixth">
         </el-tab-pane>
         <el-tab-pane label="短信配置" name="seventh">
         </el-tab-pane>
         <el-tab-pane label="协议配置" name="xieyi">
         </el-tab-pane>
         <el-tab-pane label="消息推送配置" name="push">
         </el-tab-pane>
         <el-tab-pane label="文件上传配置" name="upload">
         </el-tab-pane>
      </el-tabs>

      <el-table v-loading="tableDataLoading" :data="tableData"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}"
      >
         <el-table-column fixed prop="type" label="编号" align="center" width="80">
         </el-table-column>
         <el-table-column prop="name" label="类型">
         </el-table-column>
         <el-table-column prop="value" label="内容" width="500">
            <template slot-scope="scope">
               <div
                  style="display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 3;overflow: hidden;max-height:80px;"
               >
                            <span v-if="dataTypes[scope.row.type]">
                                {{ dataTypes[scope.row.type][scope.row.value] }}
                            </span>
                  <span v-else>{{ scope.row.value }}</span>

               </div>
            </template>
         </el-table-column>
         <el-table-column prop="sort" label="排序" width="60">
         </el-table-column>
         <el-table-column prop="createTime" label="创建时间" width="160">
         </el-table-column>
         <el-table-column label="操作" prop="id" width="120">
            <template slot-scope="scope">
               <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-edit"
                  v-hasPermi="['allocation:edit']"
                  @click="showEditDialog(scope.$index, scope.row)"
               >编辑
               </el-button>
               <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-sort"
                  v-hasPermi="['allocation:edit']"
                  @click="showSortDialog(scope.$index, scope.row)"
               >排序
               </el-button>
            </template>
         </el-table-column>
      </el-table>

      <!-- 修改弹框 -->
      <el-dialog title="修改" :visible.sync="dialogFormVisible1" center>
         <el-form :model="form">
            <el-form-item label="配置类型：" :label-width="formLabelWidth">
               <el-input v-model="form.name" :style="formElWidth" readonly></el-input>
            </el-form-item>
            <el-form-item label="内容：" :label-width="formLabelWidth">
               <el-input v-model="form.value" :style="formElWidth"></el-input>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button size="small" @click="dialogFormVisible1 = false">取 消</el-button>
            <el-button size="small" type="primary" @click="handleEditSubmit">确 定</el-button>
         </div>
      </el-dialog>

      <el-dialog title="修改" :visible.sync="dialogFormVisible2" center width="60%">
         <el-form :model="form">
            <el-form-item label="配置类型：" label-width="100px">
               <el-input v-model="form.name" :style="formElWidth" readonly></el-input>
            </el-form-item>
            <el-form-item label="内容：" label-width="100px">
               <Editor v-model="form.value" :mode="'attachment'" :height="300"/>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button size="small" @click="dialogFormVisible2 = false">取 消</el-button>
            <el-button size="small" type="primary" @click="handleEditSubmit">确 定</el-button>
         </div>
      </el-dialog>

      <el-dialog title="修改" :visible.sync="dialogFormVisible3" center>
         <el-form :model="form">
            <el-form-item label="配置类型：" :label-width="formLabelWidth">
               <el-input v-model="form.name" :style="formElWidth" readonly></el-input>
            </el-form-item>
            <el-form-item label="内容：" :label-width="formLabelWidth">
               <el-radio-group v-model="radioValue" size="small" @change="onRadioChange" fill="#66b1ff">
                  <el-radio-button :label="labelValue1">{{ radioLabel1 }}</el-radio-button>
                  <el-radio-button :label="labelValue2">{{ radioLabel2 }}</el-radio-button>
                  <el-radio-button :label="labelValue3" v-if="!this.isEmpty(radioLabel3)">{{ radioLabel3 }}
                  </el-radio-button>
               </el-radio-group>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button size="small" @click="dialogFormVisible3 = false">取 消</el-button>
            <el-button size="small" type="primary" @click="handleEditSubmit">确 定</el-button>
         </div>
      </el-dialog>

      <el-dialog title="排序" :visible.sync="dialogSortVisible" center>
         <el-form :model="sortForm">
            <el-form-item label="配置类型：" :label-width="formLabelWidth">
               <el-input v-model="sortForm.name" :style="formElWidth" readonly></el-input>
            </el-form-item>
            <el-form-item label="序列：" :label-width="formLabelWidth">
               <el-input-number v-model="sortForm.sort" @change="handleSortChange" :min="0"></el-input-number>
            </el-form-item>

         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button size="small" @click="dialogSortVisible = false">取 消</el-button>
            <el-button size="small" type="primary" @click="handleSortSubmit">确 定</el-button>
         </div>
      </el-dialog>
   </div>
</template>

<script>
export default {
   name: 'Allocation',
   components: {},
   data() {
      return {
         condition: 'xitong',
         activeName: 'xitong',
         tableDataLoading: false,
         dialogFormVisible1: false,
         dialogFormVisible2: false,
         dialogFormVisible3: false,
         dialogSortVisible: false,
         formLabelWidth: '200px',
         formElWidth: 'width:80%',
         form: {
            shopId: null,
            id: '',
            name: '',
            value: '',
            type: ''
         },
         sortForm: {
            shopId: null,
            id: '',
            name: '',
            type: '',
            sort: 0
         },
         tableData: [],

         dataTypes: {
            600: {                      //上传方式 1本地 2阿里云oss 3腾讯云COS
               1: '本地',
               2: '阿里云OSS',
               3: '腾讯云COS'
            },
            222: {                      //微信提现方式 1自动 2手动
               1: '自动',
               2: '手动'
            },
            303: {                      //支付宝转账方式 1支付宝证书  2支付宝秘钥 3手动
               1: '支付宝证书',
               2: '支付宝秘钥',
               3: '手动'
            },
            304: {                      //支付宝方式 1证书 2秘钥
               1: '证书',
               2: '秘钥'
            },
            401: {                      //短信服务商1 腾讯云 2 阿里云
               1: '腾讯云',
               2: '阿里云'
            },
            110: { 0: '否', 1: '是' },              //H5推广是否分享APP下载页面
            113: { 0: '否', 1: '是' },              //商家端小程序上架是否显示
            114: { 0: '否', 1: '是' },              //用户端小程序上架是否显示
            117: { 0: '否', 1: '是' },              //新用户注册是否邀请码必填
            118: { 0: '否', 1: '是' },              //新用户注册是否邀请码必填
            207: { 0: '否', 1: '是' },              //微信小程序是否开启微信登录
            208: { 0: '否', 1: '是' },              //h5是否开启Oauth2授权
            213: { 0: '否', 1: '是' },              //公众号是否自动登录
            215: { 0: '否', 1: '是' },              //是否开启APP微信分享
            216: { 0: '否', 1: '是' },              //微信小程序登录是否获取手机号
            224: { 0: '否', 1: '是' },              //微信支付开关
            306: { 0: '否', 1: '是' },              //支付宝开关
            607: { 0: '否', 1: '是' },              //文件是否保存至本地（云存储）
            802: { 0: '否', 1: '是' }               //是否开启佣金
         },
         radioValue: 1,
         radioLabel1: '主题一',
         radioLabel2: '主题二',
         radioLabel3: '主题三',
         labelValue1: 1,
         labelValue2: 2,
         labelValue3: 3
      }
   },
   created() {

   },
   watch: {
      '$route.query.shopId': 'initData' // 监听路由参数的变化
   },
   methods: {
      handleClick(tab, event) {
         if (tab._props.label == '全局系统配置') {
            this.condition = 'xitong'
            this.handleQuery()
         }
         if (tab._props.label == '首页配置') {
            this.condition = 'shouye'
            this.handleQuery()
         }
         if (tab._props.label == '微信配置') {
            this.condition = 'weixin'
            this.handleQuery()
         }
         if (tab._props.label == '支付宝配置') {
            this.condition = 'zhifubao'
            this.handleQuery()
         }
         if (tab._props.label == '短信配置') {
            this.condition = 'duanxin'
            this.handleQuery()
         }
         if (tab._props.label == '协议配置') {
            this.condition = 'xieyi'
            this.handleQuery()
         }
         if (tab._props.label == '消息推送配置') {
            this.condition = 'push'
            this.handleQuery()
         }
         if (tab._props.label == '文件上传配置') {
            this.condition = 'upload'
            this.handleQuery()
         }
         if (tab._props.label == '财务配置') {
            this.condition = 'caiwu'
            this.handleQuery()
         }
         if (tab._props.label == '佣金配置') {
            this.condition = 'yongjin'
            this.handleQuery()
         }
      },

      // 修改弹框
      showEditDialog(index, rows) {
         if (this.dataTypes[rows.type]) {
            this.showDialog3(index, rows)
         } else if (rows.classify == 'xieyi') {
            this.showDialog2(index, rows)
         } else {
            this.showDialog1(index, rows)
         }
      },

      showDialog1(index, rows) {
         this.dialogFormVisible1 = true
         this.form.id = rows.id
         this.form.type = rows.type
         this.form.name = rows.name
         this.form.value = rows.value
         this.form.createTime = rows.createTime
         this.form.classify = rows.classify
      },

      showDialog2(index, rows) {
         this.dialogFormVisible2 = true
         this.form.id = rows.id
         this.form.type = rows.type
         this.form.name = rows.name
         this.form.value = rows.value
         this.form.createTime = rows.createTime
         this.form.classify = rows.classify
      },

      // 修改弹框
      showDialog3(index, rows) {
         this.dialogFormVisible3 = true
         this.form.id = rows.id
         this.form.type = rows.type
         this.form.name = rows.name
         this.form.value = rows.value
         this.form.createTime = rows.createTime
         this.form.classify = rows.classify

         this.radioLabel3 = ''

         let idx = 0
         let v = this.dataTypes[rows.type]
         for (let k in v) {
            if (idx == 0) {
               this.radioLabel1 = v[k]
               this.labelValue1 = Number(k)
            } else if (idx == 1) {
               this.radioLabel2 = v[k]
               this.labelValue2 = Number(k)
            } else if (idx == 2) {
               this.radioLabel3 = v[k]
               this.labelValue3 = Number(k)
            }
            idx++
         }
         this.radioValue = Number(rows.value)
      },

      onRadioChange(val) {
         this.form.value = String(val)
      },

      // 修改
      handleEditSubmit() {
         this.request({
            url: '/api/admin/config/update',
            method: 'post',
            data: this.form
         }).then(response => {
            if (response.code === 200) {
               this.msgSuccess('修改成功')
               this.dialogFormVisible1 = false
               this.dialogFormVisible2 = false
               this.dialogFormVisible3 = false
               setTimeout(() => {
                  this.handleQuery()
               }, 600)

            }
         })
      },

      /** 搜索按钮操作 */
      handleQuery() {
         this.tableDataLoading = true
         this.request({
            url: '/api/admin/config/type/condition/' + this.condition,
            method: 'get',
            params: { shopId: this.form.shopId }
         }).then(response => {
            this.tableData = response.data
            this.tableData.sort((a, b) => {
               return a.sort - b.sort
            })
            this.tableDataLoading = false
         })

      },

      // 修改排序弹框
      showSortDialog(index, rows) {
         this.sortForm.id = rows.id
         this.sortForm.name = rows.name
         this.sortForm.type = rows.type
         this.sortForm.sort = rows.sort
         this.dialogSortVisible = true
      },
      // 修改排序
      handleSortSubmit() {
         this.request({
            url: '/api/admin/config/changeSort',
            method: 'post',
            params: this.sortForm
         }).then(response => {
            if (response.code === 200) {
               this.msgSuccess('修改成功')
               this.dialogSortVisible = false
               setTimeout(() => {
                  this.handleQuery()
               }, 600)
            }
         })
      },
      handleSortChange() {

      },
      initData() {
         this.form.shopId = this.$route.query && this.$route.query.shopId
         this.sortForm.shopId = this.$route.query && this.$route.query.shopId
         this.handleQuery()
      }
   },
   mounted() {
      this.initData()
   }
}
</script>

<style scoped>
.el-dialog__wrapper {
   display: flex;
   justify-content: center;
   align-items: center;
}

.ql-editor {
   height: 300px;
}
</style>
