<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="68px">
            <el-form-item label="开始时间" prop="startTime">
                <el-date-picker v-model="queryParams.startTime" align="right" clearable size="small"
                                type="datetime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开始时间">
                </el-date-picker>
            </el-form-item>
            <el-form-item label="截止时间" prop="endTime">
                <el-date-picker v-model="queryParams.endTime" align="right" clearable size="small"
                                type="datetime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="选择开始时间">
                </el-date-picker>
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
            <!--<img :src="scope.row.imageUrl" style="object-fit: cover;" width="60" height="60"/>-->


            <el-table-column type="expand" fixed='left' label="" width="40">
                <template slot-scope="props">
                    <span v-if="props.row.messageInfo.image != null && props.row.messageInfo.image != ''">
                            <el-col :span="3" style="margin-right: 10px;"
                                    v-for="(item,index) in props.row.messageInfo.image.split(',')" :key="index">
                                <el-card :body-style="{ padding: '0px' }">
                                    <div class="img-title">
                                        <span>投诉图片{{index + 1}}</span>
                                    </div>
                                    <div style="display: flex;justify-content: center">
                                        <el-image :src="item" :preview-src-list="[item]" fit="cover"
                                                  style="border-radius: 6px;width: 100%">
                                        </el-image>
                                    </div>
                                </el-card>
                            </el-col>
                        </span>
                </template>
            </el-table-column>

           <el-table-column type="index" label="编号" fixed='left' width="60"
                            :index="(i) => this.queryParams.pageSize * this.queryParams.pageNum - (this.queryParams.pageSize - i - 1)">
           </el-table-column>

            <el-table-column prop="tousuUser.userName" label="投诉用户" width="120" show-overflow-tooltip>
                <template slot-scope="scope">
                    <span style="color: #008000;cursor: pointer;" @click="toUserDetails(scope.row.userId)">
                        {{scope.row.tousuUser.userName}}
                    </span>
                </template>
            </el-table-column>
            <el-table-column prop="byTousuUser.userName" label="被投诉用户" width="120" show-overflow-tooltip>
                <template slot-scope="scope">
                    <span style="color: #008000;cursor: pointer;" @click="toUserDetails(scope.row.byUserId)">
                        {{scope.row.byTousuUser.userName}}
                    </span>
                </template>
            </el-table-column>

            <el-table-column prop="messageInfo.content" label="投诉内容">
                <template slot-scope="scope">
                    <el-popover
                        placement="top-start"
                        width="300"
                        trigger="hover"
                        :content="scope.row.messageInfo.content">
                       <!-- <el-button slot="reference">hover 激活</el-button>-->
                        <span slot="reference"
                              style="display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 2;overflow: hidden;">
                            {{scope.row.messageInfo.content}}
                        </span>
                    </el-popover>
                </template>
            </el-table-column>

            <el-table-column prop="status" label="状态" width="80">
                <template slot-scope="scope">
                    <div v-if="scope.row.messageInfo.status==0">待处理</div>
                    <div v-else>已处理</div>
                </template>
            </el-table-column>

            <el-table-column prop="messageInfo.status" label="处理结果" width="80">
                <template slot-scope="scope">
                    <div v-if="scope.row.messageInfo.status==0">待处理</div>
                    <div v-if="scope.row.messageInfo.status==1">不处理</div>
                    <div v-if="scope.row.messageInfo.status==2">已封号</div>
                    <div v-if="scope.row.messageInfo.status==3">已删除</div>
                </template>
            </el-table-column>

            <el-table-column prop="messageInfo.auditContent" label="审核内容" width="160" show-overflow-tooltip>
            </el-table-column>

            <el-table-column prop="messageInfo.createTime" label="创建时间" width="100">
                <template slot-scope="scope">
                    <el-col>
                        <span>{{ parseTime(scope.row.messageInfo.createTime, '{h}:{i}:{s}') }}</span>
                    </el-col>
                    <el-col>
                        <span>{{ parseTime(scope.row.messageInfo.createTime, '{y}-{m}-{d}') }}</span>
                    </el-col>
                </template>
            </el-table-column>

            <el-table-column fixed='right' label="操作" width="120">
                <template slot-scope="scope">
                    <el-button size="mini" type="text" icon="el-icon-edit" :disabled="scope.row.messageInfo.status != 0"
                               @click="showEditDialog(scope.row)">处理
                    </el-button>
                    <el-button size="mini" type="text" icon="el-icon-delete"
                               @click="handleDelete(scope.row)">删除
                    </el-button>
                </template>
            </el-table-column>
        </el-table>

        <!-- 修改弹框 -->
        <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" :width="dialogWidth" center>
            <el-form :model="dialogForm">
                <el-form-item label="处理结果：" :label-width="formLabelWidth">
                    <el-radio-group v-model="dialogForm.status">
                        <el-radio :label="1">驳回</el-radio>
                        <el-radio :label="2">封号</el-radio>
                        <el-radio :label="3">下架</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="回复意见：" :label-width="formLabelWidth">
                    <el-input style="width:80%;" v-model="dialogForm.auditContent" type="textarea" :rows="4" placeholder="回复意见">
                    </el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="hideDialog">取 消</el-button>
                <el-button type="primary" @click="handleEditSubmit()">确 定</el-button>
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
        name: "UserComplain",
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
                    startTime: '',
                    endTime: '',
                },
                tableData: {
                    list: [],
                    total: 0
                },

                dialogVisible: false,
                dialogTitle: '添加分类',
                formLabelWidth: '200px',
                dialogWidth: '50%',

                dialogForm: {
                    id: '',
                    status: '',
                    auditContent: ''
                },
            }
        },
        mounted() {
            //        this.getList();
        },
        methods: {
            activated() {
                console.log("UserComplain  activated");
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
                    url: '/api/admin/message/complain/list',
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
                        url: "/api/admin/message/delete",
                        method: 'post',
                        params: {id: row.messageInfoId}
                    }).then(res => {
                        this.msgResponse(res);
                    })
                }).then(() => {
                    this.handleQuery();
                }).catch(() => {

                })
            },

            showEditDialog(rows) {
                this.dialogForm.id = rows.messageInfoId;
                this.dialogForm.status = rows.status;
                this.dialogForm.auditContent = '';

                this.dialogTitle = "投诉处理";
                this.dialogVisible = true;
            },
            handleEditSubmit() {
                this.handleSubmit('/api/admin/message/complain/audit')
            },
            handleSubmit(url) {
                if (this.validateForm()) {
                    this.request({
                        url: url,
                        method: 'post',
                        params: this.dialogForm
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
                if (this.isEmpty(this.dialogForm.status)) {
                    this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请选择处理结果' });
                    return false
                }
                if (this.isEmpty(this.dialogForm.auditContent)) {
                    this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入回复意见' });
                    return false
                }

                return true;
            },
            hideDialog() {
                this.onClose();
            },
            onClose() {
                this.dialogVisible = false;
            },

            // 详情跳转
            toUserDetails(userId) {
                this.$router.push({
                    path: '/AppUser/userCenter',
                    query: { userId }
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
