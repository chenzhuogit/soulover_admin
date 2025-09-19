<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="70px">
         <el-form-item label="下单用户" prop="orderUserName">
            <el-input
               v-model="queryParams.orderUserName"
               placeholder="请输下单用户名称"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item label="服务人员" prop="workerUserName">
            <el-input
               v-model="queryParams.workerUserName"
               placeholder="请输服务人员"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <!--<el-form-item label="分享用户" prop="shareUserName">
             <el-input
                 v-model="queryParams.shareUserName"
                 placeholder="请输分享用户"
                 clearable
                 size="small"
                 @keyup.enter.native="handleQuery"
             />
         </el-form-item>-->

         <el-form-item label="订单状态" prop="status">
            <el-select v-model="queryParams.status" placeholder="请选择订单状态" clearable size="small"
                       @change="handleQuery"
            >
               <el-option label="待支付" :value="0"/>
               <el-option label="进行中" :value="1"/>
               <el-option label="已完成" :value="2"/>
               <el-option label="已取消" :value="3"/>
               <!--                    <el-option label="已退款" :value="4"/>-->
            </el-select>
         </el-form-item>

         <el-form-item label="订单进度" prop="progress">
            <el-select v-model="queryParams.progress" placeholder="请选择订单进度" clearable size="small"
                       @change="handleQuery"
            >
               <el-option label="已支付" :value="1"/>
               <el-option label="已受理" :value="2"/>
               <el-option label="已出发" :value="3"/>
               <el-option label="已到达" :value="4"/>
               <el-option label="服务中" :value="5"/>
               <el-option label="已完成" :value="6"/>
            </el-select>
         </el-form-item>

         <el-form-item>
            <el-button type="warning" icon="el-icon-download" size="mini" @click="handleExport">导出</el-button>
         </el-form-item>

         <el-form-item label="服务模式" prop="serviceMode">
            <el-select v-model="queryParams.serviceMode" placeholder="请选择服务模式" clearable size="small"
                       @change="handleQuery"
            >
               <el-option label="上门" :value="0"/>
               <el-option label="到店" :value="1"/>
            </el-select>
         </el-form-item>

         <el-form-item label="订单编号" prop="ordersNo">
            <el-input
               v-model="queryParams.ordersNo"
               placeholder="请输订单编号"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item label="开始时间" prop="startTime">
            <el-date-picker style="width: 190px" v-model="queryParams.startTime" align="right"
                            type="datetime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开始时间"
            >
            </el-date-picker>
         </el-form-item>
         <el-form-item label="截止时间" prop="endTime">
            <el-date-picker style="width: 190px" v-model="queryParams.endTime" align="right"
                            type="datetime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开始时间"
            >
            </el-date-picker>
         </el-form-item>

         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
         </el-form-item>
      </el-form>

      <el-table v-loading="loading" :data="tableData.list" style="width: 100%"
                @selection-change="handleSelectionChange"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}"
      >
         <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->
         <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->

         <!--<el-table-column prop="ordersId" label="编号" fixed='left' width="60">
         </el-table-column>-->
         <el-table-column type="expand" fixed="left" label="" width="40">
            <template slot-scope="props">
               <el-form label-position="left" inline class="demo-table-expand">
                  <el-form-item label="编号:">
                     <span>{{ props.row.ordersId }}</span>
                  </el-form-item>
                  <el-form-item label="订单编号:">
                     <span>{{ props.row.ordersNo }}</span>
                  </el-form-item>
                  <el-form-item label="服务项目:">
                     <span>{{ props.row.productName }}</span>
                  </el-form-item>
                  <el-form-item label="下单用户:">
                     <span>{{ props.row.orderUserName }}</span>
                  </el-form-item>

                  <el-form-item label="支付方式">
                     <span v-if="props.row.payType === 'wallet'">零钱</span>
                     <span v-if="props.row.payType === 'weixin'">微信</span>
                     <span v-if="props.row.payType === 'alipay'">支付宝</span>
                  </el-form-item>
                  <el-form-item label="支付金额">
                     <span style="color: #f56c6c;">¥ {{ props.row.payMoney.toFixed(2) }}</span>
                  </el-form-item>
                  <el-form-item label="优惠金额">
                     <span v-if="props.row.couponMoney == null">¥ 0.00</span>
                     <span v-else>¥ {{ props.row.couponMoney.toFixed(2) }}</span>
                  </el-form-item>
                  <el-form-item label="应付金额">
                     <span>¥ {{ props.row.priceMoney.toFixed(2) }}</span>
                  </el-form-item>
                  <el-form-item label="会员价格">
                     <span>¥ {{ props.row.memberPrice.toFixed(2) }}</span>
                  </el-form-item>
                  <el-form-item label="交通费用">
                     <span>¥ {{ props.row.trafficMoney.toFixed(2) }}</span>
                  </el-form-item>
                  <el-form-item label="服务人员">
                     <span>{{ props.row.workerUserName }}</span>
                  </el-form-item>
                  <el-form-item label="店铺佣金">
                     <span>{{ props.row.shopRate ? '¥ ' + props.row.shopRate : '¥ 0.00' }}</span>
                  </el-form-item>
                  <el-form-item label="技师佣金">
                     <span>{{ props.row.rate ? '¥ ' + props.row.rate : '¥ 0.00' }}</span>
                  </el-form-item>
                  <el-form-item label="一级佣金">
                     <span @click="">{{ props.row.zhiRate ? '¥ ' + props.row.zhiRate : '¥ 0.00' }}</span>
                  </el-form-item>
                  <el-form-item label="二级佣金">
                     <span @click="">{{ props.row.feiRate ? '¥ ' + props.row.feiRate : '¥ 0.00' }}</span>
                  </el-form-item>

                  <el-form-item label="分享用户">
                     <span v-if="props.row.state == 0"> - </span>
                     <span v-else style="color: #009900;cursor: pointer;" @click="">
                                {{ props.row.shareUserName ? props.row.shareUserName : ' - ' }}
                            </span>
                  </el-form-item>
                  <el-form-item label="单位">
                     <span @click="">{{ props.row.unit }}</span>
                  </el-form-item>
                  <el-form-item label="数量">
                     <span @click="">{{ props.row.orderNumber }}</span>
                  </el-form-item>

                  <el-form-item label="下单时间">
                     <span>{{ parseTime(props.row.createTime, '{y}-{m}-{d} {h}:{i}') }}</span>
                  </el-form-item>
                  <el-form-item label="上门时间">
                     <span>{{ parseTime(props.row.startTime, '{y}-{m}-{d} {h}:{i}') }}</span>
                  </el-form-item>
                  <el-form-item label="确认码">
                     <span @click="">{{ props.row.code }}</span>
                  </el-form-item>
                  <el-form-item label="订单状态">
                     <span style="color: #f56c6c;" v-if="props.row.state == 0">待支付</span>
                     <span style="color: #E87D0D;" v-if="props.row.state == 1">进行中</span>
                     <span style="color: #009900;" v-if="props.row.state == 2">已完成</span>
                     <span style="color: #999999;" v-if="props.row.state == 3">已退款</span>
                  </el-form-item>
                  <el-form-item label="订单进度">
                     <span style="color: #999999;" v-if="props.row.progress === 0">待支付</span>
                     <span style="color: #E87D0D;" v-if="props.row.progress === 1">已支付</span>
                     <span style="color: #666666;" v-if="props.row.progress === 2">已受理</span>
                     <span style="color: #666666;" v-if="props.row.progress === 3">已出发</span>
                     <span style="color: #666666;" v-if="props.row.progress === 4">已到达</span>
                     <span style="color: #009900;" v-if="props.row.progress === 5">服务中</span>
                     <span style="color: #009900;" v-if="props.row.progress === 6">已完成</span>
                  </el-form-item>
                  <el-form-item label="服务模式">
                     <span style="color: #009900;" v-if="props.row.serviceMode == 0">上门</span>
                     <span style="color: #E87D0D;" v-if="props.row.serviceMode == 1">到店</span>
                  </el-form-item>
                  <el-form-item label="订单客户">
                     <span @click="">{{ props.row.addressUserName }}</span>
                  </el-form-item>
                  <el-form-item label="客户电话">
                     <span @click="">{{ props.row.addressPhone }}</span>
                  </el-form-item>
                  <el-form-item label="退款状态">
                     <span style="color: #E87D0D;" v-if="props.row.refundStatus === '0'">未退款</span>
                     <span style="color: #666666;" v-if="props.row.refundStatus === '1'">部分退款</span>
                     <span style="color: #666666;" v-if="props.row.refundStatus === '2'">已退款</span>
                     <span style="color: #666666;" v-if="props.row.refundStatus === '3'">退款中</span>
                  </el-form-item>
                  <el-form-item label="打赏金额">
                     <span style="color: #f56c6c;" @click="">¥ {{ props.row.dsMoney.toFixed(2) }}</span>
                  </el-form-item>
               </el-form>

               <el-form label-position="left" inline class="demo-table-expand2">
                  <el-form-item label="服务地址">
                     <span>{{ props.row.address }}</span>
                  </el-form-item>
               </el-form>

               <el-form label-position="left" inline class="demo-table-expand2">
                  <el-form-item label="备注">
                     <span>{{ props.row.remarks }}</span>
                  </el-form-item>
               </el-form>
            </template>
         </el-table-column>

         <el-table-column prop="ordersNo" label="订单编号" fixed="left" min-width="160">
         </el-table-column>

         <el-table-column prop="productName" label="服务项目" width="120" show-overflow-tooltip>
         </el-table-column>

         <!--         <el-table-column prop="serviceMode" label="服务模式" width="100" show-overflow-tooltip>-->
         <!--            <template slot-scope="scope">-->
         <!--               <span style="color: #008000;cursor: pointer;" v-if="scope.row.serviceMode === 0">上门</span>-->
         <!--               <span style="color: #008000;cursor: pointer;" v-if="scope.row.serviceMode === 1">到店</span>-->
         <!--            </template>-->
         <!--         </el-table-column>-->

         <el-table-column prop="orderUserName" label="下单用户" width="120" show-overflow-tooltip>
            <template slot-scope="scope">
                    <span style="color: #008000;cursor: pointer;" @click="toUserDetails(scope.row.orderUserId)"
                          v-if="scope.row.ordersType == 1"
                    >{{ scope.row.orderUserName }}</span>
               <span style="color: #008000;cursor: pointer;" @click=""
                     v-if="scope.row.ordersType == 2"
               >{{ scope.row.orderUserName }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="address" label="服务地址" width="150" show-overflow-tooltip>
         </el-table-column>
         <el-table-column prop="addressUserName" label="订单客人" width="100" show-overflow-tooltip>
         </el-table-column>
         <el-table-column prop="addressPhone" label="客人电话" width="120" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="workerUserName" label="服务人员" width="120" show-overflow-tooltip v-if="true">
            <template slot-scope="scope">
               <span v-if="scope.row.state == 0"> - </span>
               <span v-else style="color: #009900;cursor: pointer;" @click="toUserDetails(scope.row.workerUserId)">
                        {{ scope.row.workerUserName ? scope.row.workerUserName : ' - ' }}
                    </span>
            </template>
         </el-table-column>
         <!--         <el-table-column prop="shareUserName" label="分享用户" width="120" show-overflow-tooltip v-if="true">-->
         <!--            <template slot-scope="scope">-->
         <!--               <span v-if="scope.row.state == 0"> - </span>-->
         <!--               <span v-else style="color: #009900;cursor: pointer;" @click="">-->
         <!--                        {{ scope.row.shareUserName ? scope.row.shareUserName : ' - ' }}-->
         <!--                    </span>-->
         <!--            </template>-->
         <!--         </el-table-column>-->

         <el-table-column prop="priceMoney" label="应付金额" width="100">
            <template slot-scope="{ row }">
               <span>¥ {{ row.priceMoney.toFixed(2) }}</span>
            </template>
         </el-table-column>
         <el-table-column prop="memberPrice" label="会员价格" width="100" v-if="true">
            <template slot-scope="{ row }">
               <span>¥ {{ row.memberPrice.toFixed(2) }}</span>
            </template>
         </el-table-column>
         <el-table-column prop="payType" label="支付方式" min-width="120">
            <template slot-scope="scope">
               <span v-if="scope.row.payType === 'wallet'">零钱</span>
               <span v-if="scope.row.payType === 'weixin'">微信</span>
               <span v-if="scope.row.payType === 'alipay'">支付宝</span>
            </template>
         </el-table-column>
         <el-table-column prop="payMoney" label="支付金额" width="100">
            <template slot-scope="scope">
               <span style="color: #f56c6c;">¥ {{ scope.row.payMoney.toFixed(2) }}</span>
            </template>
         </el-table-column>
         <el-table-column prop="dsMoney" label="打赏金额" width="100">
            <template slot-scope="scope">
               <span style="color: #f56c6c;">¥ {{ scope.row.dsMoney.toFixed(2) }}</span>
            </template>
         </el-table-column>
         <el-table-column prop="couponMoney" label="优惠金额">
            <template slot-scope="scope">
               <span style="color: #CCCCCC;" v-if="scope.row.couponMoney == null">¥ 0.00</span>
               <span style="color: #009900;" v-else>¥ {{ scope.row.couponMoney.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="trafficMoney" label="交通费用">
            <template slot-scope="scope">
               <span style="color: #CCCCCC;" v-if="scope.row.trafficMoney == null || scope.row.trafficMoney === 0">¥ 0.00</span>
               <span style="color: #009900;" v-else>¥ {{ scope.row.trafficMoney.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="shopRate" label="店铺佣金">
            <template slot-scope="scope">
               <span style="color: #CCCCCC;" v-if="scope.row.shopRate == null || scope.row.shopRate === 0">¥ 0.00</span>
               <span style="color: #009900;" v-else>¥ {{ scope.row.shopRate.toFixed(2) }}</span>
            </template>
         </el-table-column>
         <el-table-column prop="rate" label="技师佣金">
            <template slot-scope="scope">
               <span style="color: #CCCCCC;" v-if="scope.row.rate == null || scope.row.rate === 0">¥ 0.00</span>
               <span style="color: #009900;" v-else>¥ {{ scope.row.rate.toFixed(2) }}</span>
            </template>
         </el-table-column>
         <!--         <el-table-column prop="zhiRate" label="一级佣金">-->
         <!--            <template slot-scope="scope">-->
         <!--               <span style="color: #CCCCCC;" v-if="scope.row.zhiRate == null || scope.row.zhiRate === 0">¥ 0.00</span>-->
         <!--               <span style="color: #009900;" v-else>¥ {{ scope.row.zhiRate.toFixed(2) }}</span>-->
         <!--            </template>-->
         <!--         </el-table-column>-->
         <!--         <el-table-column prop="feiRate" label="二级佣金">-->
         <!--            <template slot-scope="scope">-->
         <!--               <span style="color: #CCCCCC;" v-if="scope.row.feiRate == null || scope.row.feiRate === 0">¥ 0.00</span>-->
         <!--               <span style="color: #009900;" v-else>¥ {{ scope.row.feiRate.toFixed(2) }}</span>-->
         <!--            </template>-->
         <!--         </el-table-column>-->

         <el-table-column prop="unit" label="单位" width="100">
         </el-table-column>
         <el-table-column prop="orderNumber" label="数量">
         </el-table-column>
         <el-table-column prop="code" label="确认码" v-if="true">
         </el-table-column>
         <el-table-column prop="startTime" label="上门时间" width="140" v-if="true">
            <template slot-scope="scope">
               <span>{{ parseTime(scope.row.startTime, '{y}-{m}-{d} {h}:{i}') }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="createTime" label="下单时间" width="140">
            <template slot-scope="scope">
               <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{i}') }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="remarks" label="备注" width="120" show-overflow-tooltip v-if="true">
         </el-table-column>

         <el-table-column prop="state" fixed="right" label="订单进度" width="100">
            <template slot-scope="props">
               <span style="color: #999999;" v-if="props.row.progress === 0">待支付</span>
               <span style="color: #E87D0D;" v-if="props.row.progress === 1">已支付</span>
               <span style="color: #666666;" v-if="props.row.progress === 2">已受理</span>
               <span style="color: #666666;" v-if="props.row.progress === 3">已出发</span>
               <span style="color: #666666;" v-if="props.row.progress === 4">已到达</span>
               <span style="color: #009900;" v-if="props.row.progress === 5">服务中</span>
               <span style="color: #009900;" v-if="props.row.progress === 6">已完成</span>
            </template>
         </el-table-column>

         <el-table-column prop="state" fixed="right" label="订单状态" width="100">
            <template slot-scope="scope">
               <span style="color: #f56c6c;" v-if="scope.row.state === 0">待支付</span>
               <span style="color: #E87D0D;" v-if="scope.row.state === 1">进行中</span>
               <span style="color: #009900;" v-if="scope.row.state === 2">已完成</span>
               <span style="color: #999999;" v-if="scope.row.state === 3">已取消</span>
            </template>
         </el-table-column>

         <el-table-column prop="refundStatus" label="退款状态">
            <template slot-scope="scope">
               <span style="color: #E87D0D;" v-if="scope.row.refundStatus === '0'">未退款</span>
               <span style="color: #666666;" v-if="scope.row.refundStatus === '1'">部分退款</span>
               <span style="color: #666666;" v-if="scope.row.refundStatus === '2'">已退款</span>
               <span style="color: #666666;" v-if="scope.row.refundStatus === '3'">退款中</span>
            </template>
         </el-table-column>

         <el-table-column fixed="right" label="操作" width="120">
            <template slot-scope="scope">
               <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-check"
                  @click="accomplishOrder(scope.row)"
                  v-if="scope.row.state === 1"
               >完成
               </el-button>
               <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-edit"
                  @click="cancelOrder(scope.row)"
                  v-if="scope.row.state === 0"
               >取消
               </el-button>
               <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-close"
                  @click="refundOrder(scope.row)"
                  v-if="scope.row.state === 1"
               >拒绝
               </el-button>
               <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-delete"
                  @click="handleDelete(scope.row)"
                  v-if="scope.row.state >= 2"
               >删除
               </el-button>
               <el-button
                  size="mini"
                  type="text"
                  @click="handleRefund(scope.row)"
                  v-if="scope.row.state > 0 && (scope.row.refundStatus === '0' || scope.row.refundStatus === '1')"
               >退款
               </el-button>
            </template>
         </el-table-column>
      </el-table>

      <pagination
         v-show="tableData.total"
         :total="tableData.total"
         :page.sync="queryParams.pageNum"
         :limit.sync="queryParams.pageSize"
         @pagination="getList"
      />

      <el-dialog
         title="退款操作"
         :visible.sync="dialogVisibleRefund"
         width="30%"
         v-loading="loading"
      >
         <el-radio-group v-model="refundType">
            <el-radio label="1" :disabled="refundData.refundStatus === '1'">全额退款</el-radio>
            <el-radio label="2">部分退款</el-radio>
            <el-radio label="3">仅退服务金额(不退车费)</el-radio>
            <el-radio label="4">仅退车费</el-radio>
         </el-radio-group>
         <el-input v-model="refundMoney"
                   type="number"
                   v-if="refundType === '2'"
                   @input="formatRefundMoney"
                   placeholder="请输入退款金额"
                   style="margin-top: 10px;"
                   clearable
         ></el-input>
         <el-input v-model="refundDesc" type="textarea" placeholder="请输入退款说明"
                   rows="4"
                   maxlength="500"
                   show-word-limit
                   style="margin-top: 10px;"
         ></el-input>
         <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRefund = false">取消</el-button>
        <el-button type="primary" @click="handleRefundSubmit">确定</el-button>
      </span>
      </el-dialog>

   </div>
</template>

<script>
export default {
   name: 'OrdersProduct',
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
         dialogVisibleRefund: false,
         refundData: {},
         refundType: '1', // 默认选择全额退款
         refundMoney: 0,
         refundDesc: '',
         queryParams: {
            pageNum: 1,
            pageSize: 10,
            status: '',
            progress: '',
            serviceMode: '',
            orderUserName: '',
            shareUserName: '',
            workerUserName: '',
            ordersNo: '',
            startTime: '',
            endTime: ''
         },
         tableData: {
            list: [],
            total: 0
         }
      }
   },
   mounted() {
      this.getList()
   },
   methods: {
      /** 搜索按钮操作 */
      handleQuery() {
         this.queryParams.pageNum = 1
         this.getList()
      },
      /** 重置按钮操作 */
      resetQuery() {
         this.resetForm('queryForm')
         this.handleQuery()
      },
      // 多选框选中数据
      handleSelectionChange(selection) {
         this.ids = selection.map(item => item.id)
         this.multiple = !selection.length
         this.single = selection.length != 1
      },
      getList() {
         this.loading = true
         this.request({
            url: '/api/admin/orders/listAll',
            method: 'get',
            params: this.queryParams
         }).then(res => {
            this.loading = false
            //   console.log(res);
            if (res.code === 200) {
               this.tableData.list = res.rows
               this.tableData.total = res.total
            }
         }).catch(() => {
            this.loading = false
         })
      },
      handleDelete(row) {
         this.$confirm(`确定删除此条信息?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            return this.request({
               url: '/api/admin/orders/delete',
               method: 'post',
               params: { ordersId: row.ordersId }
            }).then(res => {
               this.msgResponse(res)
            })
         }).then(() => {
            this.handleQuery()
         }).catch(() => {

         })
      },
      // 退款
      handleRefund(row) {
         this.refundData = row
         this.refundType = row.refundStatus === '1' ? '2' : '1'
         this.dialogVisibleRefund = true
      },
      formatRefundMoney(value) {
         // 使用正则表达式限制输入最多两位小数
         const formattedValue = value.replace(/^(\d+)\.(\d{0,2}).*$/, '$1.$2')
         this.refundMoney = formattedValue
      },
      handleRefundSubmit() {
         var params = {
            'ordersId': this.refundData.ordersId,
            'refundType': this.refundType,
            'refundReason': this.refundDesc
         }
         if (this.refundType === '2') {
            // if (!this.refundAmount || this.refundAmount <= 0) {
            //    this.$notify({ title: '提示', duration: 1800, message: '退款金额必须大于0元', type: 'warning' })
            //    return
            // }
            params['refundAmount'] = this.refundMoney
         }
         this.loading = true
         this.request({
            url: '/api/admin/orders/refund',
            method: 'post',
            params: params
         }).then(res => {
            this.loading = false
            this.msgResponse(res)
            if (res.code === 200) {
               this.dialogVisibleRefund = false
               this.handleQuery()
            }
         }).catch(() => {
            this.loading = false
         })
      },

      /** 导出按钮操作 */
      handleExport() {
         const queryParams = this.queryParams
         this.$confirm('是否确认导出所有订单数据项?', '警告', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            return this.request({
               url: '/api/admin/orders/export',
               method: 'get',
               params: this.queryParams
            })
         }).then(response => {
            this.download(response.msg)
         }).catch(function() {
         })
      },
      cancelOrder(rows) {
         this.$confirm(`确认要取消订单?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            this.request({
               url: '/api/admin/orders/finish',
               method: 'get',
               params: {
                  ordersId: rows.ordersId,
                  status: 3
               }
            }).then(res => {
               this.msgResponse(res)
            }).then(() => {
               this.handleQuery()
            }).catch(() => {
            })
         })
      },
      refundOrder(rows) {
         this.$confirm(`拒绝订单将原路返还已支付金额，确定要拒绝该订单?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            this.request({
               url: '/api/admin/orders/finish',
               method: 'get',
               params: {
                  ordersId: rows.ordersId,
                  status: 3
               }
            }).then(res => {
               this.msgResponse(res)
            }).then(() => {
               this.handleQuery()
            }).catch(() => {
            })
         })
      },

      accomplishOrder(rows) {
         this.$confirm(`确认要完成订单?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
         }).then(() => {
            this.request({
               url: '/api/admin/orders/finish',
               method: 'get',
               params: {
                  ordersId: rows.ordersId,
                  status: 2
               }
            }).then(res => {
               this.msgResponse(res)
            }).then(() => {
               this.handleQuery()
            }).catch(() => {
            })
         })
      },

      toUserDetails(userId) {
         this.$router.push({
            path: '/AppUser/userCenter',
            query: { userId: userId }
         })
      }
   }

}
</script>

<style>
.el-dialog__wrapper {
   display: flex;
   justify-content: center;
   align-items: center;
}

</style>
