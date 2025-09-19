<template>
    <div class="app-container">
        <el-tabs v-model="activeName" @tab-click="handleTabClick">
            <el-tab-pane label="全部用户" name="users1">
            </el-tab-pane>
            <el-tab-pane label="普通用户" name="users2">
            </el-tab-pane>
            <el-tab-pane label="商家用户" name="users3">
            </el-tab-pane>
        </el-tabs>

        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="80px">
            <el-form-item label="状态" prop="status" label-width="45px">
                <el-select v-model="queryParams.status" placeholder="请选择用户状态" clearable size="small"
                           @change="handleQuery">
                    <el-option label="正常" :value="1"/>
                    <el-option label="禁用" :value="0"/>
                </el-select>
            </el-form-item>

            <el-form-item label="电话号码" prop="phone">
                <el-input
                    v-model="queryParams.phone"
                    placeholder="请输入电话号码"
                    clearable
                    size="small"
                    @keyup.enter.native="handleQuery"
                />
            </el-form-item>

            <el-form-item label="用户名" prop="userName">
                <el-input
                    v-model="queryParams.userName"
                    placeholder="请输入用户名"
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
            <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->

           <el-table-column type="index" label="编号" fixed='left' width="60"
                            :index="(i) => this.queryParams.pageSize * this.queryParams.pageNum - (this.queryParams.pageSize - i - 1)" >
           </el-table-column>

            <el-table-column prop="userName" label="用户名" fixed='left' min-width="120" show-overflow-tooltip>
            </el-table-column>

           <el-table-column prop="avatar" label="头像" width="100" className="image-cell">
              <template slot-scope="scope">
                 <el-avatar :src="scope.row.avatar" shape="square" size="medium">
                    <img src="~@/assets/images/moren2.png"/>
                 </el-avatar>
              </template>
           </el-table-column>

            <el-table-column prop="status" label="是否启用" min-width="120">
                <template slot-scope="scope">
                    <el-switch
                        v-model="scope.row.status"
                        :active-value="true"
                        :inactive-value="false"
                        active-color="#13ce66"
                        inactive-color="#ff4949"
                        @click.native="handleStatusChange(scope.row)"
                    ></el-switch>
                </template>
            </el-table-column>

            <el-table-column prop="phone" label="电话号码" min-width="120">
            </el-table-column>

            <el-table-column prop="channel" label="渠道号" min-width="100">
            </el-table-column>

            <el-table-column prop="invitationCode" label="邀请码" min-width="100">
            </el-table-column>

            <el-table-column prop="inviterCode" label="邀请人码" min-width="100">
            </el-table-column>

            <el-table-column prop="lastIP" label="登录IP" min-width="120">
            </el-table-column>

            <el-table-column prop="lastTime" label="最后登录时间" min-width="100">
                <template slot-scope="scope">
                    <el-col>
                        <span>{{ parseTime(scope.row.lastTime, '{h}:{i}:{s}') }}</span>
                    </el-col>
                    <el-col>
                        <span>{{ parseTime(scope.row.lastTime, '{y}-{m}-{d}') }}</span>
                    </el-col>
                </template>
            </el-table-column>

            <el-table-column prop="createTime" label="注册时间" min-width="100">
                <template slot-scope="scope">
                    <el-col>
                        <span>{{ parseTime(scope.row.createTime, '{h}:{i}:{s}') }}</span>
                    </el-col>
                    <el-col>
                        <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d}') }}</span>
                    </el-col>
                </template>
            </el-table-column>

            <el-table-column fixed='right' label="操作" width="120">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="toUserDetails(scope.row)">详情
                    </el-button>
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
        name: "UserList",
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
                    status: '',
                    phone: '',
                    userName: '',
                    userType: 0,    //0:全部用户 1:普通用户 2:商家用户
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

                activeName: 'users1',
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
                    url: '/api/admin/user/list',
                    method: 'get',
                    params: this.queryParams
                }).then(res => {
                //    console.log(res);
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
                        url: '/api/admin/user/changeStatus',
                        method: 'post',
                        params: {
                            id: row.userId,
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
                        url: "/api/admin/user/fDelete",
                        method: 'post',
                        params: {id: row.userId}
                    }).then(res => {
                        this.msgResponse(res);
                    })
                }).then(() => {
                    this.handleQuery();
                }).catch(() => {

                })
            },

            toUserDetails(row) {
                this.$router.push({
                    path: '/AppUser/userCenter',
                    query: {userId: row.userId}
                })
            },

            handleTabClick(tab, event) {
                if (tab._props.name == 'users1') {
                    this.queryParams.userType = 0
                    this.handleQuery()
                }
                if (tab._props.name == 'users2') {
                    this.queryParams.userType = 1
                    this.handleQuery()
                }
                if (tab._props.name == 'users3') {
                    this.queryParams.userType = 2
                    this.handleQuery()
                }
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
