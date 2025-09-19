<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="80px">
            <el-form-item label="状态" prop="state" label-width="45px">
                <el-select v-model="queryParams.state" placeholder="请选择充值状态" clearable size="small"
                           @change="handleQuery">
                    <el-option label="全部" value=""/>
                    <el-option label="待支付" :value="0"/>
                    <el-option label="支付成功" :value="1"/>
                    <el-option label="支付失败" :value="2"/>
                </el-select>
            </el-form-item>

            <el-form-item label="开始时间" prop="startTime">
                <el-date-picker v-model="queryParams.startTime" align="right" clearable size="small"
                                type="datetime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开始时间">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="截止时间" prop="endTime">
                <el-date-picker v-model="queryParams.endTime" align="right" clearable size="small"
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

            <el-table-column prop="id" label="编号" fixed='left' width="80">
            </el-table-column>

            <el-table-column prop="userName" label="用户名称" show-overflow-tooltip>
            </el-table-column>

            <el-table-column prop="ordersNo" label="支付订单号" width="220">
            </el-table-column>

            <el-table-column prop="money" label="支付金额" width="100">
                <template slot-scope="{ row }">
                    <span>¥ {{ row.money.toFixed(2) }}</span>
                </template>
            </el-table-column>

            <el-table-column label="分类" width="120">
                <template slot-scope="scope">
                    <span v-if="scope.row.classify === 0">钱包余额</span>
                    <span v-else-if="scope.row.classify === 1">app微信</span>
                    <span v-else-if="scope.row.classify === 2">微信公众号</span>
                    <span v-else-if="scope.row.classify === 3">微信小程序</span>
                    <span v-else-if="scope.row.classify === 4">支付宝</span>
                    <span v-else>暂无</span>
                </template>
            </el-table-column>

            <el-table-column label="状态" width="120">
                <template slot-scope="scope">
                    <span v-if="scope.row.state === 0">待支付</span>
                    <span v-if="scope.row.state === 1">支付成功</span>
                    <span v-if="scope.row.state === 2">支付失败</span>
                </template>
            </el-table-column>

            <el-table-column prop="createTime" label="创建时间" width="160">
            </el-table-column>

            <el-table-column prop="payTime" label="支付时间" width="160">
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
        name: "couponCategory",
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
                    startTime: '',
                    endTime: '',
                },
                tableData: {
                    list: [],
                    total: 0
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
                    url: '/api/admin/cash/rechargeList',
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
                        url: "/api/admin/xxx/delete",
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
