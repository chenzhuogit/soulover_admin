<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="70px">
            <el-form-item label="类型" prop="types" label-width="45px">
                <el-select v-model="queryParams.types" placeholder="请选择类型" clearable size="small" @change="handleQuery">
                    <el-option label="全部" value=""/>
                    <el-option label="用户端" value="1"/>
                    <el-option label="商家端" value="2"/>
                </el-select>
            </el-form-item>
            <el-form-item label="分类名称" prop="helpClassifyName">
                <el-input
                    v-model="queryParams.helpClassifyName"
                    placeholder="请输入分类名称"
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

        <el-table v-loading="loading" :data="tableData.list"
                  @selection-change="handleSelectionChange"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">

            <el-table-column prop="id" label="编号" width="80">
            </el-table-column>

            <el-table-column prop="types" label="类型">
                <template slot-scope="scope">
                    <div v-if="scope.row.types==1">用户端</div>
                    <div v-if="scope.row.types==2">商家端</div>
                </template>
            </el-table-column>

            <el-table-column prop="helpClassifyName" label="分类名称">
            </el-table-column>

            <el-table-column prop="sort" label="排序">
            </el-table-column>

            <el-table-column prop="createTime" label="创建时间">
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
        <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" center >
            <el-form :model="dialogForm">
                <el-form-item label="类型：" :label-width="formLabelWidth">
                    <el-select v-model="dialogForm.types" placeholder="请选择类型" style="width:65%;">
                        <el-option label="用户端" value="1"/>
                        <el-option label="商家端" value="2"/>
                    </el-select>
                </el-form-item>
                <el-form-item label="分类名称：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.helpClassifyName" style="width:65%;"></el-input>

                </el-form-item>
                <el-form-item label="排序：" :label-width="formLabelWidth">
                    <el-input-number size="medium" v-model="dialogForm.sort" ></el-input-number>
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
        name: "HelpClassify",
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
                    types: undefined,
                    helpClassifyName: undefined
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
                    helpClassifyName: '',
                    createTime:'',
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
                    url: '/api/admin/help/helpClassify/list',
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
                        url: "/api/admin/help/helpClassify/delete",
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
                this.dialogForm.id = '';
                this.dialogForm.sort = '';
                this.dialogForm.helpClassifyName = '';
                this.dialogForm.types = '';
                this.dialogForm.createTime = '';

                this.dialogTitle = "添加分类";
                this.dialogVisible = true;
                this.dialogCreateVisible = true;
            },
            showEditDialog(rows) {
                this.dialogForm.id = rows.id;
                this.dialogForm.sort = rows.sort;
                this.dialogForm.helpClassifyName = rows.helpClassifyName;
                this.dialogForm.types = rows.types.toString();
                this.dialogForm.createTime = rows.createTime;

                this.dialogTitle = "修改分类";
                this.dialogVisible = true;
                this.dialogEditVisible = true;
            },

            handleCreateSubmit() {
                this.handleSubmit('/api/admin/help/helpClassify/insert')
            },
            handleEditSubmit() {
                this.handleSubmit('/api/admin/help/helpClassify/update')
            },
            handleSubmit(url) {
                if (this.dialogForm.types == '') {
                    this.$notify({title: '提示', duration: 1800, message: '请选择类型', type: 'warning'})
                    return
                }
                if (this.dialogForm.helpClassifyName == '') {
                    this.$notify({title: '提示', duration: 1800, message: '请选择分类名称', type: 'warning'})
                    return
                }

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
