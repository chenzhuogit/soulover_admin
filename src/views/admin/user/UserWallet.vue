<template>
    <div class="app-container">
        <el-table v-loading="loading" :data="tableData.list"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">
            <el-table-column prop="id" label="编号" width="100"></el-table-column>
            <el-table-column prop="title" label="标题"></el-table-column>
            <el-table-column prop="content" label="内容"></el-table-column>
            <el-table-column prop="money" label="金额" width="120">
                <template slot-scope="scope">
                   <span style="color: #f56c6c;" v-if="scope.row.type >= 2 ">- ¥ {{ scope.row.money.toFixed(2) }}</span>
                   <span style="color: #006600;" v-if="scope.row.type === 1">+ ¥ {{ scope.row.money.toFixed(2) }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="createTime" label="创建时间" width="180"></el-table-column>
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
        name: "UserWallet",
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
                    userId: undefined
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
                this.queryParams.userId = userId;
                this.getList();
            },
            getList() {
                this.loading = true;
                this.request({
                    url: '/api/admin/wallet/userMoneyDetails',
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
