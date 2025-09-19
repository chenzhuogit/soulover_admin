<template>
    <div class="app-container">
        <el-row :gutter="10" class="mb8 top-right-btn">
            <el-col :span="1.5">
                <el-button type="primary" icon="el-icon-plus" size="mini" @click="showCreateDialog">添加背景图</el-button>
            </el-col>
        </el-row>

        <el-table v-loading="loading" :data="tableData.list"
                  @selection-change="handleSelectionChange"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">

            <el-table-column prop="id" label="编号" width="80">
            </el-table-column>

            <el-table-column prop="imageUrl" label="图片" width="120" className="image-cell">
                <template slot-scope="scope">
                    <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->
                    <el-image :src="scope.row.imageUrl" :preview-src-list="[scope.row.imageUrl]" fit="cover"
                              style="width: 60px;height: 60px;"></el-image>
                </template>
            </el-table-column>

            <el-table-column prop="name" label="背景图名称">
            </el-table-column>

            <el-table-column prop="describes" label="活动描述">
            </el-table-column>

            <el-table-column prop="url" label="链接" min-width="100">
            </el-table-column>

            <!--<el-table-column prop="status" label="状态" width="120">
                <template slot-scope="scope">
                    <span v-if="scope.row.status">显示</span>
                    <span v-if="!scope.row.status" style="color: #f56c6c;">隐藏</span>
                </template>
            </el-table-column>-->

            <!--<el-table-column prop="status" label="是否启用" width="100">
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
            </el-table-column>-->

            <!--<el-table-column prop="sort" label="排序" width="100">
            </el-table-column>-->

            <el-table-column prop="createTime" label="创建时间" width="160">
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
        <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" center>
            <el-form :model="dialogForm">
               <el-form-item label="图片：" :label-width="formLabelWidth">
                  <upload-image v-model="dialogForm.imageUrl" :mode="'attachment'" :boxSize="{width: '110px', height: '110px'}" :multiple="false"/>
               </el-form-item>

                <el-form-item label="链接：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.url" placeholder="请输入链接" style="width:80%;"></el-input>
                </el-form-item>

                <el-form-item label="名称：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.name" placeholder="请输入名称" style="width:65%;"></el-input>
                </el-form-item>

                <el-form-item label="备注描述：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.describes" placeholder="请输入备注描述" style="width:65%;"></el-input>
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
            :page-sizes="[5, 10, 20, 30, 40]"
            @pagination="getList"
        />
    </div>
</template>

<script>
    export default {
        name: "BgImage",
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
                    pageSize: 5,
                    classify: 5
                },
                tableData: {
                    list: [],
                    total: 0
                },

                dialogVisible: false,
                dialogEditVisible: false,
                dialogCreateVisible: false,
                dialogTitle: '添加',
                formLabelWidth: '200px',

                dialogForm: {
                    id: '',
                    name: '',
                    imageUrl: '',
                    classify: '',
                    url: '',
                    describes: '',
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
                    url: '/api/admin/pageLayout/list',
                    method: 'get',
                    params: this.queryParams
                }).then(res => {
                    this.loading = false
                    if (res.code === 200) {
                        this.tableData.list = res.rows;
                        this.tableData.total = res.total;

                        console.log(res);

                        // this.tableData.list.push(res.rows[0]);
                        // this.tableData.list.push(res.rows[1]);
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
                        url: '/api/admin/pageLayout/changeStatus',
                        method: 'post',
                        params: {
                            id: row.id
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
                        url: "/api/admin/pageLayout/delete",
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
                this.dialogForm.name = '';
                this.dialogForm.imageUrl = '';
                this.dialogForm.classify = 5;
                this.dialogForm.url = '';
                this.dialogForm.describes = '';

                this.dialogTitle = "添加";
                this.dialogVisible = true;
                this.dialogCreateVisible = true;
            },

            showEditDialog(rows) {
                this.dialogForm.id = rows.id;
                this.dialogForm.name = rows.name;
                this.dialogForm.imageUrl = rows.imageUrl;
                this.dialogForm.classify = rows.classify;
                this.dialogForm.url = rows.url;
                this.dialogForm.describes = rows.describes;

                this.dialogTitle = "编缉";
                this.dialogVisible = true;
                this.dialogEditVisible = true;
            },
            handleCreateSubmit() {
                this.handleSubmit('/api/admin/pageLayout/insert')
            },
            handleEditSubmit() {
                this.handleSubmit('/api/admin/pageLayout/update')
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
