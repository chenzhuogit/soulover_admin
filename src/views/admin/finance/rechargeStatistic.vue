<template>
    <div class="app-container">
        <el-form :model="queryParams" ref="queryForm" :inline="true" label-width="70px">
            <el-form-item label="时间范围" prop="range">
                <el-select v-model="queryParams.range" clearable size="small" @change="handleQuery">
                    <el-option label="全部" value=""/>
                    <el-option label="按天查询" :value="1"/>
                    <el-option label="按月查询" :value="2"/>
                    <el-option label="按年查询" :value="3"/>
                </el-select>
            </el-form-item>

            <el-form-item label="开始时间" prop="time">
                <el-date-picker v-model="queryParams.time" align="right" clearable size="small" @change="handleQuery"
                                type="datetime" format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss"
                                placeholder="选择开始时间">
                </el-date-picker>
            </el-form-item>

            <el-form-item>
                <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">查询</el-button>
                <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            </el-form-item>
        </el-form>

       <el-row>
          <el-col :span="6" class="">
             <div class="box">
                <div class="box_num">
                   <div class="box_color">支付总金额</div>
                   <div class="text_color">
                      <span>{{tableData.sumRechargeMoney}}</span>元
                   </div>
                </div>
             </div>
          </el-col>
          <el-col :span="6" class="">
             <div class="box">
                <div class="box_num">
                   <div class="box_color">钱包余额支付金额</div>
                   <div class="text_color">
                      <span>{{tableData.walletRechargeMoney}}</span>元
                   </div>
                </div>
             </div>
          </el-col>
          <el-col :span="6" class="">
             <div class="box">
                <div class="box_num">
                   <div class="box_color">APP微信支付金额</div>
                   <div class="text_color">
                      <span>{{tableData.wxAppRechargeMoney}}</span>元
                   </div>
                </div>
             </div>
          </el-col>
          <el-col :span="6" class="">
             <div class="box">
                <div class="box_num">
                   <div class="box_color">公众号支付金额</div>
                   <div class="text_color">
                      <span>{{tableData.publicRechargeMoney}}</span>元
                   </div>
                </div>
             </div>
          </el-col>
          <el-col :span="6" class="">
             <div class="box">
                <div class="box_num">
                   <div class="box_color">小程序支付金额</div>
                   <div class="text_color">
                      <span>{{tableData.miniRechargeMoney}}</span>元
                   </div>
                </div>
             </div>
          </el-col>
          <el-col :span="6" class="">
             <div class="box">
                <div class="box_num">
                   <div class="box_color">支付宝支付金额</div>
                   <div class="text_color">
                      <span>{{tableData.alipayRechargeMoney}}</span>元
                   </div>
                </div>
             </div>
          </el-col>
       </el-row>
    </div>
</template>

<script>
    import {parseTime} from "@/utils/ruoyi";

    export default {
        name: "rechargeStatistic",
        data() {
            return {
                queryParams: {
                    range: '',
                    time: parseTime(new Date())
                },
                tableData: {
                    sumRechargeMoney: 0,
                    publicRechargeMoney: 0,
                    miniRechargeMoney: 0,
                },
            }
        },
        mounted() {
            this.queryDatas();
        },
        methods: {
            /** 搜索按钮操作 */
            handleQuery() {
                this.queryParams.pageNum = 1;
                this.queryDatas();
            },
            /** 重置按钮操作 */
            resetQuery() {
                this.resetForm("queryForm");
                this.handleQuery();
            },
            queryDatas() {
                this.loading = true;
                this.request({
                    url: '/api/admin/cash/statistics/recharge',
                    method: 'get',
                    params: this.queryParams
                }).then(res => {
                    this.loading = false;
                    if (res.code === 200) {
                        this.tableData = res.data;
                    } else {
                        this.msgResponse(res);
                    }
                }).catch(() => {
                    this.loading = false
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

    .box {
        padding: 44px;
        border: 1px solid #eee;
        margin: 5px 10px 15px;
    }

    .box_num {
        font-size: 14px;
        color: #66b1ff;
    }

    .box_num .box_color {
        color: #333;
        font-size: 14px;
        margin-bottom: 15px;
    }

    .box_num div span {
        font-size: 20px;
        margin-left: 5px;
    }

    .text_color {
        color: #4f9dec;
    }

    .text_color span {
        margin-right: 5px;
    }
</style>
