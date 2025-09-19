<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="70px">
            <el-form-item label="提现帐号" prop="account">
                <el-input
                    v-model="queryParams.account"
                    placeholder="请输入提现帐号"
                    clearable
                    size="small"
                    @keyup.enter.native="handleQuery"
                />
            </el-form-item>

            <el-form-item label="帐号名称" prop="name">
                <el-input
                    v-model="queryParams.name"
                    placeholder="请输入帐号名称"
                    clearable
                    size="small"
                    @keyup.enter.native="handleQuery"
                />
            </el-form-item>

            <el-form-item label="状态" prop="state">
                <el-select v-model="queryParams.state" placeholder="请选择提现状态"
                           clearable size="small" @change="handleQuery">
                    <el-option label="全部" value=""/>
                    <el-option label="待转账" :value="0"/>
                    <el-option label="已转账" :value="1"/>
                    <el-option label="已拒绝" :value="-1"/>
                </el-select>
            </el-form-item>

            <el-form-item label="提现方式" prop="classify">
                <el-select v-model="queryParams.classify" placeholder="请选择提现方式"
                           clearable size="small" @change="handleQuery">
                    <el-option label="全部" value=""/>
                    <el-option label="支付宝" :value="1"/>
                    <el-option label="微信" :value="2"/>
                </el-select>
            </el-form-item>

            <el-form-item label="开始时间" prop="startTime">
                <el-date-picker style="width: 190px" v-model="queryParams.startTime" align="right" clearable
                                size="small"
                                type="datetime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开始时间">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="截止时间" prop="endTime">
                <el-date-picker style="width: 190px" v-model="queryParams.endTime" align="right" clearable size="small"
                                type="datetime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开始时间">
                </el-date-picker>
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
            <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->

            <el-table-column prop="id" label="编号" fixed='left' width="60">
            </el-table-column>

            <el-table-column prop="wxAccount" label="提现帐号" width="150" show-overflow-tooltip>
                <template slot-scope="scope">
						<span v-if="scope.row.classify == 1">
                            {{scope.row.alipayAccount ? scope.row.alipayAccount : '-'}}
                        </span>
                    <span v-else>
                            {{scope.row.wxAccount ? scope.row.wxAccount : '-'}}
                        </span>
                </template>
            </el-table-column>
            <el-table-column prop="wxName" label="提现帐号名称" width="120">
                <template slot-scope="scope">
                        <span v-if="scope.row.classify == 1">
                            {{scope.row.alipayName ? scope.row.alipayName : '-'}}
                        </span>
                    <span v-else>
                            {{scope.row.wxName ? scope.row.wxName : '-'}}
                        </span>
                </template>
            </el-table-column>
            <el-table-column prop="wxImg" label="收款二维码" width="120">
                <template slot-scope="scope">
                    <div v-if="scope.row.classify == 1">
                        <span v-if="scope.row.alipayImg == null || scope.row.alipayImg == ''">暂无图片</span>
                        <span v-if="scope.row.alipayImg">
                                <el-image :src="scope.row.alipayImg" :preview-src-list="[scope.row.alipayImg]"
                                          fit="cover" style="width: 40px;height: 40px">
                                </el-image>
                            </span>
                    </div>
                    <div v-else>
                        <span v-if="scope.row.wxImg == null || scope.row.wxImg == ''">暂无图片</span>
                        <span v-if="scope.row.wxImg">
                                <el-image :src="scope.row.wxImg" :preview-src-list="[scope.row.wxImg]"
                                          fit="cover" style="width: 40px;height: 40px">
                                </el-image>
                            </span>
                    </div>
                </template>
            </el-table-column>

            <el-table-column prop="classify" label="提现方式" width="100">
                <template slot-scope="scope">
                    <span v-if="scope.row.classify == 1">支付宝</span>
                    <span v-else-if="scope.row.classify == 2">微信小程序</span>
                    <span v-else-if="scope.row.classify == 3">微信公众号</span>
                    <span v-else>暂无</span>
                </template>
            </el-table-column>

            <el-table-column prop="money" label="提现金额" width="100">
                <template slot-scope="{ row }">
                    <span>¥ {{ row.money.toFixed(2) }}</span>
                </template>
            </el-table-column>

            <el-table-column prop="state" label="状态" width="100">
                <template slot-scope="scope">
                    <span v-if="scope.row.state == 0" style="color: #4f9dec;">待转账</span>
                    <span v-if="scope.row.state == 1">已转账</span>
                    <span v-if="scope.row.state == -1">已拒绝</span>
                </template>
            </el-table-column>

            <el-table-column prop="createTime" label="申请时间" width="160">
            </el-table-column>
            <el-table-column prop="outTime" label="转账/拒绝时间" width="160">
            </el-table-column>
            <el-table-column prop="ordersNo" label="转账订单号" width="160">
            </el-table-column>
            <el-table-column prop="reason" label="拒绝原因" width="160" show-overflow-tooltip>
            </el-table-column>

            <el-table-column fixed='right' label="操作" width="120">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-success" :disabled="scope.row.state != 0"
                               @click="handleCashSubmit(scope.row)">转帐
                    </el-button>
                    <el-button size="mini" type="text" icon="el-icon-error" :disabled="scope.row.state != 0"
                               @click="showRefuseDialog(scope.row)">拒绝
                    </el-button>
                </template>
            </el-table-column>
        </el-table>

        <!-- 修改弹框 -->
        <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogRefuseVisible" center>
            <el-form :model="dialogForm">
                <el-form-item label="拒绝原因：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.reason" type="textarea" rows="4" placeholder="请输入拒绝原因"
                              style="width:65%;"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="hideDialog">取 消</el-button>
                <el-button type="primary" @click="handleRefuseSubmit()">确 定</el-button>
            </div>
        </el-dialog>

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
        name: "cashoutList",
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
                    state: '',
                    classify: '',
                    startTime: '',
                    endTime: '',
                    account: '',
                    name: ''
                },
                tableData: {
                    list: [],
                    total: 0
                },

                dialogRefuseVisible: false,
                dialogTitle: '拒绝提现申请',
                formLabelWidth: '200px',

                dialogForm: {
                    cashId: '',
                    reason: '',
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
                    url: '/api/admin/cash/cashOutList',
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

            handleCashSubmit(row) {
                this.$confirm(`确定提交提现转帐?`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    return this.request({
                        url: "/api/admin/cash/cashPay",
                        method: 'post',
                        params: {cashId: row.id}
                    }).then(res => {
                        this.msgResponse(res);
                    })
                }).then(() => {
                    this.handleQuery();
                }).catch(() => {
                })
            },

            showRefuseDialog(rows) {
                this.dialogForm.cashId = rows.id;
                this.dialogForm.reason = '';

                this.dialogTitle = "拒绝提现申请";
                this.dialogRefuseVisible = true;
            },
            handleRefuseSubmit() {
                if (this.validateForm()) {
                    this.request({
                        url: 'api/admin/cash/refuse',
                        method: 'get',
                        params: this.dialogForm
                    }).then(res => {
                        this.msgResponse(res);
                        setTimeout(() => {
                            this.hideDialog();
                        }, 500);
                    }).then(() => {
                        this.handleQuery();
                    }).catch(() => {
                    })
                }
            },
            validateForm() {
                return true;
            },
            hideDialog() {
                this.onClose();
            },
            onClose() {
                this.dialogRefuseVisible = false;
            }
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
