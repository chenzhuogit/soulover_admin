<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="80px">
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
            <el-table-column prop="id" label="编号" fixed='left' width="80">
            </el-table-column>

            <el-table-column prop="userName" label="用户" min-width="120">
            </el-table-column>

            <el-table-column prop="vipNameType" label="会员类型" min-width="120">
                <template slot-scope="scope">
                    <div v-if="scope.row.vipNameType == 0">月卡会员</div>
                    <div v-if="scope.row.vipNameType == 1">季卡会员</div>
                    <div v-if="scope.row.vipNameType == 2">年卡会员</div>
                </template>
            </el-table-column>

            <el-table-column prop="endTime" label="到期时间" min-width="160">
            </el-table-column>

            <el-table-column prop="updateTime" label="更新时间" min-width="160">
            </el-table-column>

            <el-table-column prop="createTime" label="创建时间" min-width="160">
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
        name: "VipUsers",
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
                    userName: ''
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
                    url: '/api/admin/vip/user/listAll',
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
                        url: "/api/admin/vip/user/delete",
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
