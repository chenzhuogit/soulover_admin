<template>
   <div class="">

      <div class="detailtabel">
         <div class="table_main">
            <table>
               <tbody>
               <tr>
                  <th>用户</th>
                  <td style="display:table-cell; vertical-align:middle">
                     <div style="display: flex;align-items: center ">
                        <el-avatar :src="tableData.avatar" shape="square" :size="45">
                           <img src="~@/assets/images/moren2.png"/>
                        </el-avatar>
                        <span style="margin-left: 20px;">{{ tableData.userName }}</span>
                     </div>
                  </td>
                  <th>性别</th>
                  <td>
                     <span v-if="tableData.sex===0">未设置</span>
                     <span v-if="tableData.sex===1">男</span>
                     <span v-if="tableData.sex===2">女</span>
                     <el-button size="mini" style="color: #4f9dec;background: #fff;border: none;"
                                @click="handleSexChange(tableData.userId,tableData.sex)"
                     >修改
                     </el-button>
                  </td>
                  <th>年龄</th>
                  <td class="border-rt">
                     <span v-if="tableData.age">{{ tableData.age }}</span>
                     <span v-else>未设置</span>
                     <el-button size="mini" style="color: #4f9dec;background: #fff;border: none;"
                                @click="showAgeChangeDialog(tableData)"
                     >修改
                     </el-button>
                  </td>
               </tr>
               <tr>
                  <th>钱包余额</th>
                  <td style="color: rgb(245, 108, 108)">
                     {{ tableData.money ? `${tableData.money}元` : '0元' }}
                     <el-button size="mini"
                                style="color: #4f9dec;background: #fff;border: none;"
                                @click="showMoneyChangeDialog(tableData)"
                     >修改金额
                     </el-button>
                  </td>
                  <th>邀请码</th>
                  <td>{{ tableData.invitationCode }}</td>
                  <th>邀请人邀请码</th>
                  <td class="border-rt">{{ tableData.inviterCode }}</td>
               </tr>
               <tr>
                  <th>佣金余额</th>
                  <td style="color: rgb(245, 108, 108)">
                     {{ tableData.brokerMoney ? `${tableData.brokerMoney}元` : '0元' }}
                     <el-button size="mini"
                                style="color: #4f9dec;background: #fff;border: none;"
                                @click="showBrokerMoneyChangeDialog(tableData)"
                     >修改金额
                     </el-button>
                  </td>
                  <th>手机号</th>
                  <td>{{ tableData.phone ? tableData.phone : '未绑定' }}</td>
                  <th>地址</th>
                  <td class=" border-rt">{{ tableData.address ? tableData.address : '未绑定' }}</td>
               </tr>
               <tr>
                  <th>是否入驻</th>
                  <td>
                     <span v-if="tableData.isAuthentication===1">已入驻</span>
                     <span v-else>未入驻</span>
                  </td>
                  <th class="border-bt">注册时间</th>
                  <td class="border-bt">{{ tableData.createTime }}</td>
                  <th class="border-bt">用户状态</th>
                  <td class="border-bt border-rt">
                     <span v-if="tableData.status == 1 ">正常</span>
                     <span v-if="tableData.status == 0 " style="color: #f56c6c;">禁用</span>
                     <el-button size="mini"
                                style="color: #4f9dec;background: #fff;border: none;"
                                @click="handleStatusChange(tableData.userId)"
                     >更改状态
                     </el-button>
                  </td>
               </tr>
               <tr>
                  <th>渠道号</th>
                  <td class="border-bt">
                     {{ tableData.channel }}
                     <el-button size="mini"
                                style="color: #4f9dec;background: #fff;border: none;"
                                @click="handleChannelChangeDialog(tableData)"
                     >编辑
                     </el-button>
                  </td>
               </tr>
               </tbody>

            </table>

         </div>

      </div>


      <!-- 修改年龄 -->
      <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible1" :width="dialogWidth" center>
         <el-form :model="dialogForm">
            <el-form-item label="年龄：" :label-width="formLabelWidth">
               <el-input-number v-model="dialogForm.age" @change="" :min="10" :max="100"></el-input-number>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleAgeChange()">确 定</el-button>
         </div>
      </el-dialog>

      <!-- 修改钱包余额 -->
      <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible2" :width="dialogWidth" center>
         <el-form :model="dialogForm">
            <el-form-item label="修改类型：" :label-width="formLabelWidth">
               <el-radio-group v-model="editMoneyType">
                  <el-radio :label="1">增加</el-radio>
                  <el-radio :label="2">减少</el-radio>
               </el-radio-group>
            </el-form-item>
            <el-form-item label="金额：" :label-width="formLabelWidth">
               <el-input-number v-model="dialogForm.money" @change="" :min="10" :max="1000"></el-input-number>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleMoneyChange()">确 定</el-button>
         </div>
      </el-dialog>

      <!-- 修改佣金金额 -->
      <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible3" :width="dialogWidth" center>
         <el-form :model="dialogForm">
            <el-form-item label="修改类型：" :label-width="formLabelWidth">
               <el-radio-group v-model="editMoneyType">
                  <el-radio :label="1">增加</el-radio>
                  <el-radio :label="2">减少</el-radio>
               </el-radio-group>
            </el-form-item>
            <el-form-item label="金额：" :label-width="formLabelWidth">
               <el-input-number v-model="dialogForm.brokerMoney" @change="" :min="10" :max="1000"></el-input-number>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleBrokerMoneyChange()">确 定</el-button>
         </div>
      </el-dialog>

      <!-- 修改渠道号 -->
      <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible4" :width="dialogWidth" center>
         <el-form :model="dialogForm">
            <el-form-item label="渠道号：" :label-width="formLabelWidth">
               <el-input v-model="dialogForm.channel" type="text" auto-complete="off" placeholder="请输入渠道号"
               ></el-input>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleChannelChange()">确 定</el-button>
         </div>
      </el-dialog>

   </div>
</template>

<script>
export default {
   name: 'UserDetails',
   data() {
      return {
         loading: false,// 显示搜索条件
         // 选中数组
         ids: [],
         // 非单个禁用
         single: true,
         // 非多个禁用
         multiple: true,
         showSearch: true,
         queryParams: {
            pageNum: 1,
            pageSize: 10,
            id: undefined
         },
         tableData: {},

         dialogVisible1: false,
         dialogVisible2: false,
         dialogVisible3: false,
         dialogVisible4: false,
         dialogTitle: '添加分类',
         formLabelWidth: '200px',
         dialogWidth: '50%',

         dialogForm: {
            id: '',
            age: '',
            rate: '',
            zhiRate: '',
            feiRate: '',
            channel: '',
            money: 10,
            brokerMoney: 10
         },
         editRateType: '',
         editMoneyType: 1
      }
   },
   mounted() {

   },
   methods: {
      activated(userId) {
         this.queryParams.id = userId

         if (this.tableData == null || Object.keys(this.tableData).length == 0) {
            this.getUserDetails()
         }
      },
      getUserDetails() {
         this.loading = true
         this.request({
            url: '/api/admin/user/details',
            method: 'get',
            params: this.queryParams
         }).then(res => {
            this.loading = false
            if (res.code === 200) {
               this.tableData = res.data
               console.log(res.data)
            }
         }).catch(() => {
            this.loading = false
         })
      },

      // 修改状态
      handleStatusChange(userId) {
         this.$confirm(`确定修改状态?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            this.request({
               url: '/api/admin/user/changeStatus',
               method: 'post',
               params: {
                  id: userId
                  //              status: row.status
               }
            }).then(res => {
               this.msgResponse(res)
               if (res.code === 200) {
                  setTimeout(() => {
                     let status = this.tableData.status
                     this.tableData.status = status == 0 ? 1 : 0
                  }, 600)
               }
            })
         }).catch(() => {
         })
      },

      // 修改用户性别
      handleSexChange(userId, sex) {
         this.$confirm(`确定修改用户性别?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            sex = (sex == 1 ? 2 : 1)
            this.request({
               url: '/api/admin/user/edit',
               method: 'post',
               data: {
                  id: userId,
                  sex: sex
               }
            }).then(res => {
               this.msgResponse(res)
               if (res.code === 200) {
                  setTimeout(() => {
                     this.getUserDetails()
                  }, 600)
               }
            })
         }).catch(() => {
         })
      },

      /************** 修改用户年龄 ***************/
      showAgeChangeDialog(rows) {
         this.dialogForm.id = rows.userId
         this.dialogForm.age = rows.age

         this.dialogWidth = '40%'
         this.formLabelWidth = '180px'
         this.dialogTitle = '修改用户年龄'
         this.dialogVisible1 = true
      },

      handleAgeChange() {
         this.request({
            url: '/api/admin/user/edit',
            method: 'post',
            data: {
               id: this.dialogForm.id,
               age: this.dialogForm.age
            }
         }).then(res => {
            this.msgResponse(res)
            this.hideDialog()
            if (res.code === 200) {
               setTimeout(() => {
                  this.getUserDetails()
               }, 600)
            }
         }).catch(() => {

         })
      },

      /************** 修改用户钱包金额 ***************/
      showMoneyChangeDialog(rows) {
         this.dialogWidth = '40%'
         this.formLabelWidth = '180px'
         this.dialogVisible2 = true
         this.dialogTitle = '修改钱包余额'

         this.dialogForm.id = rows.userId
         this.dialogForm.money = 10
      },
      handleMoneyChange() {
         this.request({
            url: '/api/admin/wallet/changeMoney',
            method: 'post',
            params: {
               type: this.editMoneyType,
               userId: this.dialogForm.id,
               money: this.dialogForm.money
            }
         }).then(res => {
            this.msgResponse(res)
            this.hideDialog()
            if (res.code === 200) {
               setTimeout(() => {
                  this.getUserDetails()
               }, 600)
            }
         }).catch(() => {

         })
      },

      /************** 修改用户佣金余额 ***************/
      showBrokerMoneyChangeDialog(rows) {
         this.dialogWidth = '40%'
         this.formLabelWidth = '180px'
         this.dialogVisible3 = true
         this.dialogTitle = '修改佣金余额'

         this.dialogForm.id = rows.userId
         this.dialogForm.brokerMoney = 10
      },
      handleBrokerMoneyChange() {
         this.request({
            url: '/api/admin/wallet/changeBrokerMoney',
            method: 'post',
            params: {
               type: this.editMoneyType,
               userId: this.dialogForm.id,
               brokerMoney: this.dialogForm.brokerMoney
            }
         }).then(res => {
            this.msgResponse(res)
            this.hideDialog()
            if (res.code === 200) {
               setTimeout(() => {
                  this.getUserDetails()
               }, 600)
            }
         }).catch(() => {

         })
      },

      /************** 修改渠道号 ***************/
      handleChannelChangeDialog(rows) {
         this.dialogForm.id = rows.userId
         this.dialogForm.channel = rows.channel

         this.dialogWidth = '40%'
         this.formLabelWidth = '180px'
         this.dialogTitle = '修改渠道号'
         this.dialogVisible4 = true
      },

      handleChannelChange() {
         this.request({
            url: '/api/admin/user/edit',
            method: 'post',
            data: {
               id: this.dialogForm.id,
               channel: this.dialogForm.channel
            }
         }).then(res => {
            this.msgResponse(res)
            this.hideDialog()
            if (res.code === 200) {
               setTimeout(() => {
                  this.getUserDetails()
               }, 600)
            }
         }).catch(() => {

         })
      },

      hideDialog() {
         this.onClose()
      },
      onClose() {
         this.dialogVisible1 = false
         this.dialogVisible2 = false
         this.dialogVisible3 = false
         this.dialogVisible4 = false
      }
   }

}
</script>

<style>
.detailtabel h2 {
   margin-top: 0;
}

.detailtabel .table_main table {
   width: 100%;
}

.detailtabel .table_main {
   border: 1px solid #e8e8e8;
}

.detailtabel table tr {
   border-bottom: 1px solid #e8e8e8;
}

.detailtabel table tr th {
   background-color: #fafafa;
   padding: 16px 24px;
   border-right: 1px solid #e8e8e8;
   border-bottom: 1px solid #e8e8e8;
}

.detailtabel table tr td {
   padding: 16px 24px;
   border-right: 1px solid #e8e8e8;
   border-bottom: 1px solid #e8e8e8;
}

.detailtabel table th {
   color: rgba(0, 0, 0, .85);
   font-weight: 400;
   font-size: 14px;
   line-height: 1.5;
}

.border-rt {
   border-right: none !important;
}

.border-bt {
   border-bottom: none !important;
}
</style>
