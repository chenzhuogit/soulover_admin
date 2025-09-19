<template>
    <div class="app-container">
        <el-table v-loading="loading" :data="tableData.list"
                  @selection-change="handleSelectionChange"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">
            <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->
            <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->

            <el-table-column prop="id" label="编号" fixed='left' width="60">
            </el-table-column>

            <el-table-column prop="userName" label="用户名" width="150" show-overflow-tooltip>
            </el-table-column>

            <el-table-column prop="phone" label="电话号码" width="120">
            </el-table-column>

            <el-table-column prop="detailsAddress" label="地址" min-width="120" show-overflow-tooltip>
                <template slot-scope="scope">
                    <span>{{scope.row.province}}{{scope.row.city}}{{scope.row.district}}{{scope.row.detailsAddress}}</span>
                </template>
            </el-table-column>

            <el-table-column prop="createTime" label="创建时间" width="160">
            </el-table-column>

            <el-table-column fixed="right" prop="isDefault" label="是否默认" width="100">
                <template slot-scope="scope">
                    <span style="color: #4f9dec;" v-if="scope.row.isDefault">是</span>
                    <span style="color: red;" v-else>否</span>
                </template>
            </el-table-column>

            <el-table-column fixed='right' label="操作" width="150">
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
        name: "UserAddress",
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

                dialogVisible: false,
                dialogEditVisible: false,
                dialogCreateVisible: false,
                dialogTitle: '添加分类',
                formLabelWidth: '200px',

                dialogForm: {
                    id: '',
                    sort: '',
                    types:'',
                },
            }
        },
        mounted() {

        },
        methods: {
            activated(userId) {
                this.queryParams.userId = userId;

                if(this.tableData.list.length == 0) {
                    this.handleQuery();
                }
            },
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
                    url: '/api/admin/user/address/list',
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
            // 修改状态
            handleStatusChange(row) {
                this.$confirm(`确定修改状态?`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.request({
                        url: '/api/admin/xxx/changeStatus',
                        method: 'post',
                        params: {
                            id: row.id,
                            status: row.status
                        }
                    }).then(res => {
                        this.msgResponse(res);
                    })
                }).catch(() => {
                    row.status = !row.status
                })
            },

            handleDelete(row) {
                this.$confirm(`确定删除此条信息?`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    return this.request({
                        url: "/api/admin/user/address/delete",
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
