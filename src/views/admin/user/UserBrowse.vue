<template>
    <div class="app-container">
        <el-table v-loading="loading" :data="tableData.list" style="width: 100%"
                  :header-cell-style="{'text-align':'center'}"
                  :cell-style="{'text-align':'center'}">
            <el-table-column type="expand" fixed='left' label="" width="40">
                <template slot-scope="props">
                    <el-form label-position="left" inline class="demo-table-expand">
                        <el-form-item label="编号:">
                            <span>{{ props.row.id }}</span>
                        </el-form-item>
                        <el-form-item label="服务项目:">
                            <span v-if="props.row.product">{{ props.row.product.name }}</span>
                        </el-form-item>
                        <el-form-item label="浏览时间:">
                            <span>{{ props.row.updateTime }}</span>
                        </el-form-item>
                    </el-form>
                </template>
            </el-table-column>
            <el-table-column prop="name" label="浏览服务" width="160">
                <template slot-scope="scope">
                    <span v-if="scope.row.product">{{scope.row.product.name}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="image" label="服务图片" width="100">
                <template slot-scope="scope">
                    <img v-if="scope.row.product" :src="scope.row.product.image" alt="" width="40"
                         height="40">
                </template>
            </el-table-column>
            <el-table-column prop="userName" label="服务发布人" width="120">
                <template slot-scope="scope">
							<span style="color: #f56c6c;cursor:pointer"
                                  @click="updates(scope.row.userId)">{{ scope.row.browseUser.userName }}</span>
                </template>
            </el-table-column>
            <el-table-column prop="avatar" label="发布人头像" width="120">
                <template slot-scope="scope">
                    <img v-if="scope.row.browseUser.avatar==null" src="~@/assets/images/avatar_default.png" alt="" width="40"
                         height="40">
                    <img v-else :src="scope.row.browseUser.avatar" alt="" width="40" height="40">
                </template>
            </el-table-column>
            <el-table-column prop="deliveryTime" label="价格" width="100">
                <template slot-scope="scope">
                    <span v-if="scope.row.product">{{scope.row.product.price}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="score" label="评分" width="100">
                <template slot-scope="scope">
                    <span v-if="scope.row.product">{{scope.row.product.score}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="count" label="服务人数" width="100">
                <template slot-scope="scope">
                    <span v-if="scope.row.product">{{scope.row.product.count}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="detailsAddress" label="详细地址" width="200">
                <template slot-scope="scope">
                    <span>{{scope.row.product.detailsAddress?scope.row.product.detailsAddress:'暂无地址'}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="longitude" label="经度" width="140">
                <template slot-scope="scope">
                    <span>{{scope.row.product.longitude?scope.row.product.longitude:'暂无'}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="latitude" label="纬度" width="140">
                <template slot-scope="scope">
                    <span>{{scope.row.product.latitude?scope.row.product.latitude:'暂无'}}</span>
                </template>
            </el-table-column>
            <el-table-column prop="updateTime" label="浏览时间" width="160">
                <template slot-scope="scope">
                    <span v-if="scope.row.updateTime">{{scope.row.updateTime}}</span>
                </template>
            </el-table-column>
            <el-table-column fixed="right" prop="status" label="操作" width="100">
                <template slot-scope="scope">
                    <el-button
                        size="mini"
                        type="text"
                        icon="el-icon-delete"
                        @click="handleDelete(scope.row)">删除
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
        name: "UserBrowse",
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
            }
        },
        mounted() {

        },
        methods: {
            activated(userId) {
                this.queryParams.userId = userId;
                this.getList();
            },
            getList() {
                this.loading = true;
                this.request({
                    url: '/api/admin/user/browse/list',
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
            //删除足迹
            handleDelete(row) {
                let delid = row.id
                this.$confirm(`确定删除此条信息?`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    return this.request({
                        url: '/api/admin/user/browse/deleteBrowse/' + delid,
                        method: 'post',
                    }).then(res => {
                        this.msgResponse(res);
                    }).catch(() => {

                    })
                }).then(() => {
                    this.getList();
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
