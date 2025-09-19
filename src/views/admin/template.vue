<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
            <el-form-item label="状态" prop="status" label-width="45px">
                <el-select v-model="queryParams.status" placeholder="请选择优惠券状态" clearable size="small"
                           @change="handleQuery">
                    <el-option label="未开启" :value="0"/>
                    <el-option label="开启" :value="1"/>
                </el-select>
            </el-form-item>

            <el-form-item label="优惠券名称" prop="name" label-width="85px">
                <el-input
                    v-model="queryParams.name"
                    placeholder="请输入优惠券名称"
                    clearable
                    size="small"
                    @keyup.enter.native="handleQuery"
                />
            </el-form-item>
            <el-form-item>
                <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
                <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
                <el-button type="primary" icon="el-icon-plus" size="mini" @click="showCreateDialog">添加分类</el-button>
            </el-form-item>
        </el-form>

        <!--<el-row :gutter="10" class="mb8">
            <el-col :span="1.5" v-if="false">
                <el-button
                    type="primary"
                    icon="el-icon-plus"
                    size="mini"
                    @click=""
                    v-hasPermi="['coupon:category:add']"
                >新增
                </el-button>
            </el-col>
            <el-col :span="1.5" v-if="false">
                <el-button
                    type="success"
                    icon="el-icon-edit"
                    size="mini"
                    :disabled="single"
                    @click=""
                    v-hasPermi="['coupon:category:edit']"
                >修改
                </el-button>
            </el-col>
            <el-col :span="1.5" v-if="false">
                <el-button
                    type="danger"
                    icon="el-icon-delete"
                    size="mini"
                    :disabled="multiple"
                    @click=""
                    v-hasPermi="['coupon:category:remove']"
                >删除
                </el-button>
            </el-col>
            <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
        </el-row>-->

        <el-table v-loading="loading" :data="tableData.list"
                  @selection-change="handleSelectionChange"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">
            <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->
            <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->

           <el-table-column type="index" label="编号" fixed='left' width="60"
                            :index="(i) => this.queryParams.pageSize * this.queryParams.pageNum - (this.queryParams.pageSize - i - 1)" >
           </el-table-column>

            <el-table-column fixed='right' label="操作" width="150">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" @click="showEditDialog(scope.row)">编辑
                    </el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除
                    </el-button>
                </template>
            </el-table-column>
        </el-table>

        <!-- 修改弹框 -->
        <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" :width="dialogWidth" center>
            <el-form :model="dialogForm">
                <el-form-item label="会员类型：" :label-width="formLabelWidth">
                    <el-radio-group v-model="dialogForm.vipNameType">
                        <el-radio :label="0">月会员</el-radio>
                        <el-radio :label="1">季会员</el-radio>
                        <el-radio :label="2">年会员</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="会员名称：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.vipName" placeholder="请输入名称" style="width:65%;"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="hideDialog">取 消</el-button>
                <el-button type="primary" @click="handleEditSubmit()" v-if="dialogEditVisible">确 定</el-button>
                <el-button type="primary" @click="handleCreateSubmit()" v-if="dialogCreateVisible">确 定</el-button>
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
                    status: undefined,
                    name: undefined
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
                    url: '/api/admin/coupon/list',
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

            showCreateDialog() {
                for (let k in this.dialogForm) {
                    this.dialogForm[k] = '';
                }

                this.dialogTitle = "添加会员类型";
                this.dialogVisible = true;
                this.dialogCreateVisible = true;
            },

            showEditDialog(rows) {
                for (let k in this.dialogForm) {
                    this.dialogForm[k] = rows[k];
                }

                this.dialogTitle = "编缉会员类型";
                this.dialogVisible = true;
                this.dialogEditVisible = true;
            },
            handleCreateSubmit() {
                this.handleSubmit('/api/admin/xxxx/insert')
            },
            handleEditSubmit() {
                this.handleSubmit('/api/admin/xxxx/update')
            },
            handleSubmit(url) {
                if (this.validateForm()) {
                    this.request({
                        url: url,
                        method: 'post',
                        data: this.dialogForm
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
                this.dialogVisible = false;
                this.dialogEditVisible = false;
                this.dialogCreateVisible = false;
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
