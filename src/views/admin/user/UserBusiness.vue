<template>
    <div class="">

        <div class="detailtabel">
            <div class="table_main">
                <table>
                    <tbody>
                        <tr>
                            <th>本月接单数量</th>
                            <td>{{ tableData.takeOrdersCount ? `${tableData.takeOrdersCount}笔` : '0笔' }}</td>
                            <th>本月充值金额</th>
                            <td>{{ tableData.consume ? `${tableData.consume}元` : '0元' }}</td>
                            <th>本月邀请数量</th>
                            <td class="border-rt">{{ tableData.count ? `${tableData.count}人` : '0人' }}
                            </td>
                        </tr>
                        <tr>
                            <th>本月订单数量</th>
                            <td>{{ tableData.myOrdersCount ? `${tableData.myOrdersCount}笔` : '0笔' }}</td>
                            <th>本月提现金额</th>
                            <td>{{ tableData.income ? `${tableData.income}元` : '0元' }}</td>
                            <th>店铺佣金比例</th>
                           <td>{{ tableData.shopRate ? `${tableData.shopRate}` : '0' }}
                              <el-button size="mini" style="color: #4f9dec;background: #fff;border: none;"
                                         @click="showRateChangeDialog(tableData,'shopRate')">修改</el-button>
                           </td>
                        </tr>
                        <tr>
                            <th>商家佣金比例</th>
                            <td>{{ tableData.rate ? `${tableData.rate}` : '0' }}
                                <el-button size="mini" style="color: #4f9dec;background: #fff;border: none;"
                                           @click="showRateChangeDialog(tableData,'rate')">修改</el-button>
                            </td>
                            <th>一级佣金比例</th>
                            <td>{{ tableData.zhiRate ? `${tableData.zhiRate}` : '0' }}
                                <el-button size="mini" style="color: #4f9dec;background: #fff;border: none;"
                                           @click="showRateChangeDialog(tableData,'zhiRate')">修改</el-button>
                            </td>
                            <th>二级佣金比例</th>
                            <td class="border-rt">{{ tableData.feiRate ? tableData.feiRate : '0' }}
                                <el-button size="mini" style="color: #4f9dec;background: #fff;border: none;"
                                           @click="showRateChangeDialog(tableData,'feiRate')">修改</el-button>
                            </td>
                        </tr>

                        <tr>
                            <th>商铺名称</th>
                            <td style="max-width: 200px;padding-right: 10px; white-space: nowrap; overflow: hidden;text-overflow: ellipsis;">
                               {{ tableData.shopName ? tableData.shopName : '未入驻' }}
                            </td>
                            <th>营业开始时间</th>
                            <td>{{ tableData.startTime ? tableData.startTime : '未入驻' }}</td>
                            <th>营业结束时间</th>
                            <td class=" border-rt">
                                {{ tableData.endTime ? tableData.endTime : '未入驻' }}
                            </td>
                        </tr>
                        <tr>
                            <th>商铺电话</th>
                            <td>{{ tableData.shopPhone ? tableData.shopPhone : '未入驻' }}</td>
                            <th>商铺类型</th>
                            <td>{{ tableData.shopType ? tableData.shopType : '未入驻'}}</td>
                            <th>商铺主页图</th>
                            <td class="border-rt">
                                <el-popover v-if="!this.isEmpty(tableData.shopImg)" placement="top-start" title="" trigger="hover">
                                    <img style="width: 50px; height: 50px" :src="tableData.shopImg" alt=""
                                         slot="reference">
                                    <el-image :src="tableData.shopImg"></el-image>
                                </el-popover>
                                <span v-else>未入驻</span>
                            </td>
                        </tr>
                        <tr>
                            <th>微信名称</th>
                            <td>{{ tableData.wxName ? tableData.wxName : '未绑定' }}</td>
                            <th>微信帐号</th>
                            <td>{{ tableData.wxAccount ? tableData.wxAccount : '未绑定' }}</td>
                            <th>微信二维码</th>
                            <td class="border-rt">
                                <el-popover v-if="!this.isEmpty(tableData.wxImg)" placement="top-start" title="" trigger="hover">
                                    <img style="width: 50px; height: 50px" :src="tableData.wxImg" alt=""
                                         slot="reference">
                                    <el-image :src="tableData.wxImg"></el-image>
                                </el-popover>
                                <span v-else>未绑定</span>
                            </td>
                        </tr>
                        <tr>
                            <th class="border-bt">支付宝名称</th>
                            <td class="border-bt">{{ tableData.alipayName ? tableData.alipayName : '未绑定' }}</td>
                            <th class="border-bt">支付宝帐号</th>
                            <td class="border-bt">{{ tableData.alipayAccount ? tableData.alipayAccount : '未绑定' }}</td>
                            <th class="border-bt">支付宝二维码</th>
                            <td class="border-bt border-rt">
                                <el-popover v-if="!this.isEmpty(tableData.alipayImg)" placement="top-start" title="" trigger="hover">
                                    <img style="width: 50px; height: 50px" :src="tableData.alipayImg" alt=""
                                         slot="reference">
                                    <el-image :src="tableData.alipayImg"></el-image>
                                </el-popover>
                                <span v-else>未绑定</span>
                            </td>
                        </tr>
                    </tbody>

                </table>

            </div>

        </div>

        <!-- 修改佣金比例 -->
        <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" :width="dialogWidth" center>
            <el-form :model="dialogForm">
                <el-form-item label="佣金比例：" :label-width="formLabelWidth">
                    <el-input v-if="editRateType === 'rate'" v-model="dialogForm.rate" type="number" placeholder="请输入" style="width:65%;"></el-input>
                    <el-input v-if="editRateType === 'zhiRate'" v-model="dialogForm.zhiRate" type="number" placeholder="请输入" style="width:65%;"></el-input>
                    <el-input v-if="editRateType === 'feiRate'" v-model="dialogForm.feiRate" type="number" placeholder="请输入" style="width:65%;"></el-input>
                    <el-input v-if="editRateType === 'shopRate'" v-model="dialogForm.shopRate" type="number" placeholder="请输入" style="width:65%;"></el-input>
                </el-form-item>

            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="hideDialog">取 消</el-button>
                <el-button type="primary" @click="handleRateChange()">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
    export default {
        name: "UserBusiness",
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
                    id: undefined
                },
                tableData: {},

                dialogVisible: false,
                dialogTitle: '添加分类',
                formLabelWidth: '200px',
                dialogWidth: '50%',

                dialogForm: {
                    id: '',
                    age: '',
                    rate: '',
                    zhiRate: '',
                    feiRate: '',
                    shopRate: '',
                    money: 10,
                },
                editRateType: '',
                editMoneyType: 1,
            }
        },
        mounted() {

        },
        methods: {
            activated(userId) {
                this.queryParams.id = userId;

                if(this.tableData == null || Object.keys(this.tableData).length == 0) {
                    this.getUserDetails();
                }
            },
            getUserDetails() {
                this.loading = true;
                this.request({
                    url: '/api/admin/user/details',
                    method: 'get',
                    params: this.queryParams
                }).then(res => {
                    this.loading = false
                    if (res.code === 200) {
                        this.tableData = res.data;
                //        console.log(res.data);
                    }
                }).catch(() => {
                    this.loading = false
                })
            },

            /************** 修改佣金比例 ***************/
            showRateChangeDialog(rows,text){
                this.dialogForm.id = rows.userId;

                this.dialogWidth = '40%';
                this.formLabelWidth = '180px';
                this.dialogVisible = true;
                this.editRateType = text;

                this.dialogForm.rate = rows.rate;
                this.dialogForm.zhiRate = rows.zhiRate;
                this.dialogForm.feiRate = rows.feiRate;
                this.dialogForm.shopRate = rows.shopRate;

                if(text === 'rate'){
                    this.dialogTitle = "商家佣金比例";
                }
                if(text === 'zhiRate'){
                    this.dialogTitle = "一级佣金比例";
                }
                if(text === 'feiRate'){
                    this.dialogTitle = "二级佣金比例";
                }
               if(text === 'shopRate'){
                  this.dialogTitle = "店铺佣金比例";
               }
            },

            handleRateChange() {
                this.request({
                    url: '/api/admin/user/edit',
                    method: 'post',
                    data: {
                        id: this.dialogForm.id,
                        rate: this.dialogForm.rate,
                        zhiRate: this.dialogForm.zhiRate,
                        feiRate: this.dialogForm.feiRate,
                        shopRate: this.dialogForm.shopRate
                    }
                }).then(res => {
                    this.msgResponse(res);
                    this.hideDialog();
                    if (res.code === 200) {
                        setTimeout(() => {
                            this.getUserDetails();
                        }, 600);
                    }
                }).catch(() => {

                })
            },

            hideDialog() {
                this.onClose();
            },
            onClose() {
                this.dialogVisible = false;
            }
        },

    }
</script>

<style>
    .detailtabel h2 {
        margin-top: 0;
    }

    .detailtabel .table_main table {
        width: 100%;
    }

    .detailtabel .table_main {
        border: 1px solid #e8e8e8;
    }

    .detailtabel table tr {
        border-bottom: 1px solid #e8e8e8;
    }

    .detailtabel table tr th {
        background-color: #fafafa;
        padding: 16px 24px;
        border-right: 1px solid #e8e8e8;
        border-bottom: 1px solid #e8e8e8;
    }

    .detailtabel table tr td {
        padding: 16px 24px;
        border-right: 1px solid #e8e8e8;
        border-bottom: 1px solid #e8e8e8;
    }

    .detailtabel table th {
        color: rgba(0, 0, 0, .85);
        font-weight: 400;
        font-size: 14px;
        line-height: 1.5;
    }

    .border-rt {
        border-right: none !important;
    }

    .border-bt {
        border-bottom: none !important;
    }
</style>
