<template>
    <div class="app-container">
        <el-table v-loading="loading" :data="tableData.list" style="width: 100%"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">
            <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->
            <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->

            <!--<el-table-column prop="ordersId" label="编号" fixed='left' width="60">
            </el-table-column>-->
            <el-table-column type="expand" fixed='left' label="" width="40">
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


                        <el-form-item label="支付金额">
                            <span style="color: #f56c6c;">¥ {{props.row.payMoney.toFixed(2)}}</span>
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

                        <el-form-item label="服务人员">
                            <span>{{ props.row.workerUserName }}</span>
                        </el-form-item>
                       <el-form-item label="交通费用">
                          <span>{{ props.row.trafficMoney ? '¥ ' + props.row.trafficMoney : '¥ 0.00' }}</span>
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
                                {{ props.row.shareUserName ? props.row.shareUserName: ' - ' }}
                            </span>
                        </el-form-item>
                        <el-form-item label="单位">
                            <span @click="">{{ props.row.unit }}</span>
                        </el-form-item>
                        <el-form-item label="数量">
                            <span @click="">{{ props.row.orderNumber }}</span>
                        </el-form-item>
                        <el-form-item label="备注">
                            <span @click="">{{ props.row.remarks }}</span>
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

                        <!--<el-form-item label="一级用户">
                            <span @click="">{{ props.row.zhiUserName }}</span>
                        </el-form-item>
                        <el-form-item label="二级用户">
                            <span @click="">{{ props.row.feiUserName }}</span>
                        </el-form-item>-->
                    </el-form>
                </template>
            </el-table-column>

            <el-table-column prop="ordersNo" label="订单编号" fixed='left' width="160">
            </el-table-column>

            <el-table-column prop="productName" label="服务项目" fixed='left' width="120" show-overflow-tooltip>
            </el-table-column>

            <el-table-column prop="orderUserName" label="下单用户" width="120" show-overflow-tooltip>
                <template slot-scope="scope">
                    <span style="color: #008000;cursor: pointer;" @click=""
                          v-if="scope.row.ordersType == 1">{{ scope.row.orderUserName }}</span>
                    <span style="color: #008000;cursor: pointer;" @click=""
                          v-if="scope.row.ordersType == 2">{{ scope.row.orderUserName }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="workerUserName" label="服务人员" width="120" show-overflow-tooltip v-if="true">
                <template slot-scope="scope">
                    <span v-if="scope.row.state == 0"> - </span>
                    <span v-else style="color: #009900;cursor: pointer;" @click="">
                        {{ scope.row.workerUserName ? scope.row.workerUserName :' - ' }}
                    </span>
                </template>
            </el-table-column>
            <el-table-column prop="shareUserName" label="分享用户" width="120" show-overflow-tooltip v-if="true">
                <template slot-scope="scope">
                    <span v-if="scope.row.state == 0"> - </span>
                    <span v-else style="color: #009900;cursor: pointer;" @click="">
                        {{ scope.row.shareUserName ? scope.row.shareUserName: ' - ' }}
                    </span>
                </template>
            </el-table-column>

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
            <el-table-column prop="payMoney" label="支付金额" width="100">
                <template slot-scope="scope">
                    <span style="color: #f56c6c;">¥ {{scope.row.payMoney.toFixed(2)}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="couponMoney" label="优惠金额">
                <template slot-scope="scope">
                    <span style="color: #CCCCCC;" v-if="scope.row.couponMoney == null">¥ 0.00</span>
                    <span style="color: #009900;" v-else>¥ {{scope.row.couponMoney.toFixed(2)}}</span>
                </template>
            </el-table-column>

           <el-table-column prop="trafficMoney" label="交通费用">
              <template slot-scope="scope">
                 <span style="color: #CCCCCC;" v-if="scope.row.trafficMoney == null || scope.row.trafficMoney === 0">¥ 0.00</span>
                 <span style="color: #009900;" v-else>¥ {{scope.row.trafficMoney.toFixed(2)}}</span>
              </template>
           </el-table-column>
           <el-table-column prop="shopRate" label="店铺佣金">
              <template slot-scope="scope">
                 <span style="color: #CCCCCC;" v-if="scope.row.shopRate == null || scope.row.shopRate === 0">¥ 0.00</span>
                 <span style="color: #009900;" v-else>¥ {{scope.row.shopRate.toFixed(2)}}</span>
              </template>
           </el-table-column>
           <el-table-column prop="rate" label="技师佣金">
              <template slot-scope="scope">
                 <span style="color: #CCCCCC;" v-if="scope.row.rate == null || scope.row.rate === 0">¥ 0.00</span>
                 <span style="color: #009900;" v-else>¥ {{scope.row.rate.toFixed(2)}}</span>
              </template>
           </el-table-column>
           <el-table-column prop="zhiRate" label="一级佣金">
              <template slot-scope="scope">
                 <span style="color: #CCCCCC;" v-if="scope.row.zhiRate == null || scope.row.zhiRate === 0">¥ 0.00</span>
                 <span style="color: #009900;" v-else>¥ {{scope.row.zhiRate.toFixed(2)}}</span>
              </template>
           </el-table-column>
           <el-table-column prop="feiRate" label="二级佣金">
              <template slot-scope="scope">
                 <span style="color: #CCCCCC;" v-if="scope.row.feiRate == null || scope.row.feiRate === 0">¥ 0.00</span>
                 <span style="color: #009900;" v-else>¥ {{scope.row.feiRate.toFixed(2)}}</span>
              </template>
           </el-table-column>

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

            <el-table-column prop="state" fixed="right" label="订单状态" width="100">
                <template slot-scope="scope">
                    <span style="color: #f56c6c;" v-if="scope.row.state == 0">待支付</span>
                    <span style="color: #E87D0D;" v-if="scope.row.state == 1">进行中</span>
                    <span style="color: #009900;" v-if="scope.row.state == 2">已完成</span>
                    <span style="color: #999999;" v-if="scope.row.state == 3">已取消</span>
                </template>
            </el-table-column>
            <el-table-column fixed='right' label="操作" width="120">
                <template slot-scope="scope">
                    <el-button
                        size="mini"
                        type="text"
                        icon="el-icon-edit"
                        @click="accomplishOrder(scope.row)"
                        v-if="scope.row.state === 1"
                    >完成
                    </el-button>
                    <el-button
                        size="mini"
                        type="text"
                        icon="el-icon-edit"
                        @click="refundOrder(scope.row)"
                        v-if="scope.row.state === 0 || scope.row.state === 1"
                    >取消
                    </el-button>
                    <el-button
                        size="mini"
                        type="text"
                        icon="el-icon-delete"
                        @click="handleDelete(scope.row)"
                        v-if="scope.row.state === 2 ||　scope.row.state === 3"
                    >删除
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
    </div>
</template>

<script>
    export default {
        name: "UserTakeOrders",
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
                   workerUserId: undefined
                },
                tableData: {
                    list: [],
                    total: 0
                },
            }
        },
        mounted() {

        },
        methods: {
            activated(userId) {
                this.queryParams.workerUserId = userId;
                this.getList();
            },
            getList() {
                this.loading = true;
                this.request({
                    url: '/api/admin/orders/listAll',
                    method: 'get',
                    params: this.queryParams
                }).then(res => {
                    this.loading = false
                    if (res.code === 200) {
                        this.tableData.list = res.rows;
                        this.tableData.total = res.total;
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
                        url: "/api/admin/orders/delete",
                        method: 'post',
                        params: {ordersId: row.ordersId}
                    }).then(res => {
                        this.msgResponse(res);
                    })
                }).then(() => {
                    this.handleQuery();
                }).catch(() => {

                })
            },

            refundOrder(rows) {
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
                        this.msgResponse(res);
                    }).then(() => {
                        this.handleQuery();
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
                        this.msgResponse(res);
                    }).then(() => {
                        this.handleQuery();
                    }).catch(() => {
                    })
                })
            },
        },
    }
</script>

<style>
    .el-dialog__wrapper {
        display: flex;
        justify-content: center;
        align-items: center;
    }
</style>
