<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="70px">
            <el-form-item label="文章分类" prop="classifyId">
                <el-select v-model="queryParams.classifyId" placeholder="请选择类型" clearable size="small"
                           @change="handleQuery">
                    <el-option v-for="(item,index) in classifyList" :key="index"
                               :label="item.helpClassifyName" :value="item.id">
                    </el-option>
                </el-select>
            </el-form-item>

            <el-form-item label="文章名称" prop="title" label-width="85px">
                <el-input
                    v-model="queryParams.title"
                    placeholder="请输入文章名称"
                    clearable
                    size="small"
                    @keyup.enter.native="handleQuery"
                />
            </el-form-item>
            <el-form-item>
                <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
                <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
                <el-button type="primary" icon="el-icon-plus" size="mini" @click="showCreateDialog">添加文章</el-button>
            </el-form-item>
        </el-form>

        <el-table v-loading="loading" :data="tableData.list"
                  @selection-change="handleSelectionChange"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">
            <!--<el-table-column type="selection" width="55" align="center"></el-table-column>-->

            <el-table-column prop="id" label="编号" width="80">
            </el-table-column>

            <el-table-column prop="title" label="标题">
                <template slot-scope="scope">
                    <el-popover placement="top-start" title="" trigger="hover">
                        <div style="display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 3;overflow: hidden;max-height:80px;" slot="reference">
                            {{scope.row.title}}</div>
                        <div style="width: 300px;">{{scope.row.title}}</div>
                    </el-popover>
                </template>
            </el-table-column>
            <el-table-column prop="content" label="内容">
                <template slot-scope="scope">
                    <el-popover placement="top-start" title="" trigger="hover">
                        <div style="display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 3;overflow: hidden;max-height:80px;" slot="reference">
                            {{scope.row.content}}</div>
                        <div style="width: 300px;">{{scope.row.content}}</div>
                    </el-popover>
                </template>
            </el-table-column>
            <el-table-column prop="sort" label="排序" width="100">
            </el-table-column>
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
        <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" center width="70%">
            <el-form :model="dialogForm">
                <el-row type="flex" justify="start" align="top">
                    <el-form-item label="文章分类：" :label-width="formLabelWidth">
                        <el-select v-model="dialogForm.classifyId" placeholder="请选择类型" style="width: 120%;">
                            <el-option v-for="(item,index) in classifyList" :key="item.index"
                                       :label="item.helpClassifyName" :value="item.id">
                            </el-option>
                        </el-select>
                    </el-form-item>
                    <el-form-item label="文章标题：" :label-width="formLabelWidth" style="margin-left: 50px">
                        <el-input style="width: 120%;" v-model="dialogForm.title" placeholder="请输入文章标题"></el-input>
                    </el-form-item>
                    <el-form-item label="排序：" :label-width="formLabelWidth" style="margin-left: 50px">
                        <el-input-number size="medium" v-model="dialogForm.sort"></el-input-number>
                    </el-form-item>
                </el-row>

                <el-form-item label="文章内容：" label-width="100px">
                   <Editor v-model="dialogForm.content" :mode="'attachment'" :minHeight="300"/>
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
            @pagination="getWordsList"
        />
    </div>
</template>

<script>
    export default {
        name: "HelpWords",
        components: { },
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
                    classifyId: undefined,
                    title: undefined,

                },
                tableData: {
                    list: [],
                    total: 0
                },

                dialogVisible: false,
                dialogEditVisible: false,
                dialogCreateVisible: false,
                dialogTitle: '添加文章',
                formLabelWidth: '100px',

                dialogForm: {
                    id: '',
                    title: '',
                    classifyId:'',
                    content:'',
                    sort: '',
                    createTime:'',
                },
                classifyList: [],
            }
        },
        mounted() {
            this.getClassifiyList();
            this.getWordsList();
        },
        methods: {
            /** 搜索按钮操作 */
            handleQuery() {
                this.queryParams.pageNum = 1;
                this.getWordsList();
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
            getWordsList() {
                this.loading = true;
                this.request({
                    url: '/api/admin/help/helpWord/list',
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
            getClassifiyList() {
                this.request({
                    url: '/api/admin/help/helpClassify/list',
                    method: 'get'
                }).then(res => {
                    this.loading = false
                    if (res.code === 200) {
                        this.classifyList = res.rows;
                        /*if(this.classifyList.length > 0) {
                            this.queryParams.classifyId = this.classifyList[0].id;
                        }*/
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
                        url: "/api/admin/help/helpWord/delete",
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
                this.dialogForm.title = '';
                this.dialogForm.classifyId = '';
                this.dialogForm.content = '';
                this.dialogForm.sort = '';
                this.dialogForm.createTime = '';

                this.dialogTitle = "添加文章";
                this.dialogVisible = true;
                this.dialogCreateVisible = true;
            },
            showEditDialog(rows) {
                this.dialogForm.id = rows.id;
                this.dialogForm.title = rows.title;
                this.dialogForm.classifyId = rows.classifyId;
                this.dialogForm.content = rows.content;
                this.dialogForm.sort = rows.sort;
                this.dialogForm.createTime = rows.createTime;

                this.dialogTitle = "编缉文章";
                this.dialogVisible = true;
                this.dialogEditVisible = true;
            },

            handleCreateSubmit() {
                this.handleSubmit('/api/admin/help/helpWord/insert')
            },
            handleEditSubmit() {
                this.handleSubmit('/api/admin/help/helpWord/update')
            },
            handleSubmit(url) {
                if (!this.dialogForm.classifyId) {
                    this.$notify({title: '提示', duration: 1800, message: '请选择文章分类', type: 'warning'})
                    return
                }
                if (!this.dialogForm.title) {
                    this.$notify({title: '提示', duration: 1800, message: '请输入文章标题', type: 'warning'})
                    return
                }
                if (!this.dialogForm.content) {
                    this.$notify({title: '提示', duration: 1800, message: '请输入文章内容', type: 'warning'})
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
