<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="80px">
            <el-form-item label="状态" prop="status">
                <el-select v-model="queryParams.status" placeholder="请选择订单状态" clearable size="small"
                           @change="handleQuery">
                    <el-option label="待支付" :value="0"/>
                    <el-option label="进行中" :value="1"/>
                    <el-option label="已完成" :value="2"/>
                    <el-option label="已取消" :value="3"/>
                    <el-option label="已退款" :value="4"/>
                </el-select>
            </el-form-item>

            <el-form-item label="会员类型" prop="vipNameType">
                <el-select v-model="queryParams.vipNameType" placeholder="请选择会员类型" clearable size="small"
                           @change="handleQuery">
                    <el-option label="月卡会员" :value="0"/>
                    <el-option label="季卡会员" :value="1"/>
                    <el-option label="年卡会员" :value="2"/>
                </el-select>
            </el-form-item>

            <el-form-item label="用户名称" prop="userName">
                <el-input
                    v-model="queryParams.userName"
                    placeholder="请输入用户名称"
                    clearable
                    size="small"
                    @keyup.enter.native="handleQuery"
                />
            </el-form-item>

            <el-form-item>
                <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
                <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>

        <el-table v-loading="loading" :data="tableData.list"
                  @selection-change="handleSelectionChange"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">

            <el-table-column prop="ordersNo" label="订单编号" fixed='left' min-width="160">
            </el-table-column>

            <el-table-column prop="orderUserName" label="下单用户" min-width="120" show-overflow-tooltip>
                <template slot-scope="scope">
                    <span style="color: #008000;cursor: pointer;" @click="toUserDetails(scope.row)">{{ scope.row.orderUserName }}</span>
                </template>
            </el-table-column>

            <el-table-column prop="vipNameType" label="会员类型" min-width="120">
                <template slot-scope="scope">
                    <span v-if="scope.row.vipType == 0">月卡会员</span>
                    <span v-if="scope.row.vipType == 1">季卡会员</span>
                    <span v-if="scope.row.vipType == 2">年卡会员</span>
                </template>
            </el-table-column>

            <el-table-column prop="priceMoney" label="支付金额" min-width="100">
                <template slot-scope="{ row }">
                    <span>¥ {{ row.payMoney.toFixed(2) }}</span>
                </template>
            </el-table-column>

            <el-table-column prop="payType" label="支付方式" min-width="120">
                <template slot-scope="scope">
                   <span v-if="scope.row.payType === 'wallet'">零钱</span>
                   <span v-if="scope.row.payType === 'weixin'">微信</span>
                   <span v-if="scope.row.payType === 'alipay'">支付宝</span>
                </template>
            </el-table-column>

            <el-table-column prop="state" label="订单状态" min-width="100">
                <template slot-scope="scope">
                    <span style="color: #f56c6c;" v-if="scope.row.state === 0">待支付</span>
                    <span style="color: #E87D0D;" v-if="scope.row.state === 1">进行中</span>
                    <span style="color: #009900;" v-if="scope.row.state === 2">已完成</span>
                    <span style="color: #999999;" v-if="scope.row.state === 3">已取消</span>
                    <span style="color: #999999;" v-if="scope.row.state === 4">已退款</span>
                </template>
            </el-table-column>

            <el-table-column prop="createTime" label="下单时间" width="140">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{i}') }}</span>
                </template>
            </el-table-column>

            <el-table-column fixed='right' label="操作" width="120">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除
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
        name: "OrdersVip",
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
                    vipNameType: '',
                    userName: '',
                    status: ''
                },
                tableData: {
                    list: [],
                    total: 0
                },

                dialogVisible: false,
                dialogEditVisible: false,
                dialogCreateVisible: false,
                dialogTitle: '添加分类',
                formLabelWidth: '200px',
                dialogWidth: '50%',

                dialogForm: {
                    id: '',
                    sort: '',
                    types: '',
                    helpClassifyName: '',
                    createTime: '',
                },
            }
        },
        mounted() {
            this.getList();
        },
        methods: {
            /** 搜索按钮操作 */
            handleQuery() {
                this.queryParams.pageNum = 1;
                this.getList();
            },
            /** 重置按钮操作 */
            resetQuery() {
                this.resetForm("queryForm");
                this.handleQuery();
            },
            // 多选框选中数据
            handleSelectionChange(selection) {
                this.ids = selection.map(item => item.id)
                this.multiple = !selection.length
                this.single = selection.length != 1
            },
            getList() {
                this.loading = true;
                this.request({
                    url: '/api/admin/vip/orders/list',
                    method: 'get',
                    params: this.queryParams
                }).then(res => {
                    this.loading = false;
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
                        url: "/api/admin/vip/orders/fDelete",
                        method: 'post',
                        params: {id: row.id}
                    }).then(res => {
                        this.msgResponse(res);
                    })
                }).then(() => {
                    this.handleQuery();
                }).catch(() => {

                })
            },

            toUserDetails(row) {
                console.log(row);
                this.$router.push({
                    path: '/AppUser/userCenter',
                    query: {userId: row.orderUserId}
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
