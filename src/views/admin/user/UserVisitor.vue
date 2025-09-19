<template>
    <div class="app-container">
        <el-table v-loading="loading" :data="tableData.list"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">
            <el-table-column prop="userId" label="编号" width="80"></el-table-column>
            <el-table-column prop="userName" label="用户名">
                <template slot-scope="scope">
                    <span>{{ scope.row.visitorUser.userName }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="avatar" label="用户头像">
                <template slot-scope="scope">
                    <img v-if="scope.row.visitorUser.avatar==null" src="~@/assets/images/avatar_default.png" alt="" width="40"
                         height="40">
                    <img v-else :src="scope.row.visitorUser.avatar" alt="" width="40" height="40">
                </template>
            </el-table-column>

            <el-table-column prop="userName" label="电话号码" min-width="120">
                <template slot-scope="scope">
                    <span>{{ scope.row.visitorUser.phone }}</span>
                </template>
            </el-table-column>

            <el-table-column prop="invitationCode" label="邀请码" min-width="100">
                <template slot-scope="scope">
                    <span>{{ scope.row.visitorUser.invitationCode }}</span>
                </template>
            </el-table-column>

            <el-table-column prop="inviterCode" label="邀请人码" min-width="100">
                <template slot-scope="scope">
                    <span>{{ scope.row.visitorUser.inviterCode }}</span>
                </template>
            </el-table-column>

            <el-table-column prop="lastIP" label="登录IP" min-width="120">
                <template slot-scope="scope">
                    <span>{{ scope.row.visitorUser.lastIP }}</span>
                </template>
            </el-table-column>

            <el-table-column prop="lastTime" label="最后登录时间" min-width="100">
                <template slot-scope="scope">
                    <el-col>
                        <span>{{ parseTime(scope.row.visitorUser.lastTime, '{h}:{i}:{s}') }}</span>
                    </el-col>
                    <el-col>
                        <span>{{ parseTime(scope.row.visitorUser.lastTime, '{y}-{m}-{d}') }}</span>
                    </el-col>
                </template>
            </el-table-column>

            <el-table-column prop="createTime" label="注册时间" min-width="100">
                <template slot-scope="scope">
                    <el-col>
                        <span>{{ parseTime(scope.row.visitorUser.createTime, '{h}:{i}:{s}') }}</span>
                    </el-col>
                    <el-col>
                        <span>{{ parseTime(scope.row.visitorUser.createTime, '{y}-{m}-{d}') }}</span>
                    </el-col>
                </template>
            </el-table-column>

            <el-table-column prop="updateTime" label="访问时间" width="160">
            </el-table-column>
            <el-table-column fixed="right" prop="status" label="操作" width="100">
                <template slot-scope="scope">
                    <el-button
                        size="mini"
                        type="text"
                        icon="el-icon-delete"
                        @click="handleDelete(scope.row)">删除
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
        name: "UserVisitor",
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
                    url: '/api/admin/worker/visitor/visitMe/list',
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
            //删除足迹
            handleDelete(row) {
                let delid = row.id
                this.$confirm(`确定删除此条信息?`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    return this.request({
                        url: '/api/admin/worker/visitor/deleteVisitor/' + delid,
                        method: 'post',
                    }).then(res => {
                        this.msgResponse(res);
                    }).catch(() => {

                    })
                }).then(() => {
                    this.getList();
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
