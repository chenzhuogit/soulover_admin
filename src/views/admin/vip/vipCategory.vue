<template>
    <div class="app-container">

        <el-row :gutter="10" class="mb8 top-right-btn">
            <el-col :span="1.5">
                <el-button type="primary" icon="el-icon-plus" size="mini" @click="showCreateDialog">添加分类</el-button>
            </el-col>
        </el-row>

        <el-table v-loading="loading" :data="tableData.list"
                  @selection-change="handleSelectionChange"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">

            <el-table-column prop="id" label="编号" width="80">
            </el-table-column>

            <el-table-column prop="vipName" label="会员名称">
            </el-table-column>

            <el-table-column prop="money" label="会员价格">
               <template slot-scope="{ row }">
                  <span>¥ {{ row.money.toFixed(2) }}</span>
               </template>
            </el-table-column>

            <el-table-column prop="award" label="邀请赏金">
            </el-table-column>

            <el-table-column prop="vipNameType" label="会员等级" width="150">
                <template slot-scope="scope">
                    <span style="color: #4f9dec;cursor: pointer;" v-if="scope.row.vipNameType == 0">月</span>
                    <span style="color: #4f9dec;cursor: pointer;" v-if="scope.row.vipNameType == 1">季</span>
                    <span style="color: #4f9dec;cursor: pointer;" v-if="scope.row.vipNameType == 2">年</span>
                </template>
            </el-table-column>

           <el-table-column prop="extraDay" label="赠送天数" width="150">
           </el-table-column>

            <el-table-column fixed='right' label="操作" width="120">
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
                <el-form-item label="会员类型：" :label-width="formLabelWidth">
                    <el-radio-group v-model="dialogForm.vipNameType">
                        <el-radio :label="0">月会员</el-radio>
                        <el-radio :label="1">季会员</el-radio>
                        <el-radio :label="2">年会员</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item label="会员名称：" :label-width="formLabelWidth">
                    <el-input v-model="dialogForm.vipName" style="width:65%;"></el-input>

                </el-form-item>
                <el-form-item label="会员价格：" :label-width="formLabelWidth">
                    <el-input placeholder="请输入会员价格" v-model="dialogForm.money" type="number" min="0"
                              style="width:50%;"
                              onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')">
                    </el-input>
                </el-form-item>

                <el-form-item label="邀请赏金：" :label-width="formLabelWidth">
                    <el-input placeholder="请输入会员价格" v-model="dialogForm.award" type="number" min="0"
                              style="width:50%;"
                              onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')">
                    </el-input>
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
        name: "VipCategory",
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
                    vipNameType: '',
                    money:'',
                    vipName: '',
                    award:'',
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
                    url: '/api/admin/vip/category/list',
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
                        url: "/api/admin/vip/category/delete",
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
                this.dialogForm.vipNameType = '';
                this.dialogForm.money = '';
                this.dialogForm.vipName = '';
                this.dialogForm.award = '';

                this.dialogTitle = "添加会员类型";
                this.dialogVisible = true;
                this.dialogCreateVisible = true;
            },
            showEditDialog(rows) {
                this.dialogForm.id = rows.id;
                this.dialogForm.vipNameType = rows.vipNameType;
                this.dialogForm.money = rows.money;
                this.dialogForm.vipName = rows.vipName;
                this.dialogForm.award = rows.award;

                this.dialogTitle = "编缉会员类型";
                this.dialogVisible = true;
                this.dialogEditVisible = true;
            },

            handleCreateSubmit() {
                this.handleSubmit('/api/admin/vip/category/insert')
            },
            handleEditSubmit() {
                this.handleSubmit('/api/admin/vip/category/update')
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
