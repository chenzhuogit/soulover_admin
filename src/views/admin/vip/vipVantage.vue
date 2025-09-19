<template>
    <div class="app-container">

        <el-row :gutter="10" class="mb8 top-right-btn">
            <el-col :span="1.5">
                <el-button type="primary" icon="el-icon-plus" size="mini" @click="showCreateDialog">添加权益</el-button>
            </el-col>
        </el-row>

        <el-table v-loading="loading" :data="tableData.list"
                  @selection-change="handleSelectionChange"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">

            <el-table-column prop="id" label="编号" min-width="50">
            </el-table-column>

            <el-table-column prop="memberImg" label="图片">
                <template slot-scope="scope">
                    　　<img :src="scope.row.memberImg" width="50" height="50" />
                </template>
            </el-table-column>

            <el-table-column prop="memberName" label="特权名称">
            </el-table-column>

            <el-table-column prop="sort" label="排序">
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
               <el-form-item label="图片：" :label-width="formLabelWidth">
                  <upload-image v-model="dialogForm.memberImg" :mode="'attachment'" :boxSize="{width: '100px', height: '100px'}" :multiple="false"/>
               </el-form-item>

                <el-form-item label="名称：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.memberName" placeholder="请输入名称" style="width:65%;"></el-input>
                </el-form-item>

                <el-form-item label="排序：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.sort" placeholder="请输入排序" type="number" style="width:65%;"></el-input>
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
            :page-sizes="[5, 10, 20, 30]"
            @pagination="getList"
        />
    </div>
</template>

<script>
    export default {
        name: "VipVantage",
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
                    pageSize: 5
                },
                tableData: {
                    list: [],
                    total: 0
                },

                dialogVisible: false,
                dialogEditVisible: false,
                dialogCreateVisible: false,
                dialogTitle: '添加权益',
                formLabelWidth: '200px',

                dialogForm: {
                    id: '',
                    memberImg: '',
                    memberName:'',
                    sort: ''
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
                    url: '/api/admin/vip/vantage/list',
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
                        url: "/api/admin/vip/vantage/delete",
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
                this.dialogForm.memberImg = '';
                this.dialogForm.memberName = '';
                this.dialogForm.sort = '';

                this.dialogTitle = "添加会员权益";
                this.dialogVisible = true;
                this.dialogCreateVisible = true;
            },

            showEditDialog(rows) {
                this.dialogForm.id = rows.id;
                this.dialogForm.memberImg = rows.memberImg;
                this.dialogForm.memberName = rows.memberName;
                this.dialogForm.sort = rows.sort;

                this.dialogTitle = "编缉会员权益";
                this.dialogVisible = true;
                this.dialogEditVisible = true;
            },

            handleCreateSubmit() {
                this.handleSubmit('/api/admin/vip/vantage/insert')
            },
            handleEditSubmit() {
                this.handleSubmit('/api/admin/vip/vantage/update')
            },
            handleSubmit(url) {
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
