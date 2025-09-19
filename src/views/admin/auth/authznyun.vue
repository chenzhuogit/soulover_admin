<template>
    <div class="app-container">
        <div class="box-card" v-if="showState == 1">
            <div class="page_title">授权申请</div>
            <div class="page_desc">您的支持是我们不断进步的动力，商业授权更多是一个保障和附加的增值服务，让您优先享受新版本的强大功能和安全保障</div>
            <el-form ref="form" :model="form" label-width="120px" :rules="rules">
                <el-form-item label="企业名称" prop="cusComp">
                    <el-input v-model="form.cusComp" placeholder="请填写您的企业名称"></el-input>
                </el-form-item>
                <el-form-item label="授权域名" prop="apiDomain">
                    <el-input v-model="form.apiDomain" placeholder="请输入API服务域名，格式：api.taobao.com"></el-input>
                </el-form-item>
                <el-form-item label="授权码" prop="authCode">
                    <el-input v-model="form.authCode" placeholder="请输入您购买产品时获取的授权码"></el-input>
                </el-form-item>
                <el-form-item label="手机号" prop="phone">
                    <el-input v-model="form.phone" placeholder="联系人电话"></el-input>
                </el-form-item>
                <el-form-item label="授权产品">
                    <el-input value="同城预约上门" disabled></el-input>
                </el-form-item>
                <!--<el-form-item label="验证码" prop="captcha">
                    <div class="captcha">
                        <el-input
                            ref="username"
                            v-model="form.captcha"
                            style="width: 218px;"
                            prefix-icon="el-icon-message"
                            placeholder="验证码"
                            name="username"
                            type="text"
                            tabindex="3"
                            autocomplete="on"
                        />
                        <div class="imgs" @click="getCaptcha()">
                            <img class="img_captchs" :src="captchs">
                        </div>
                    </div>
                </el-form-item>-->
                <el-form-item>
                    <el-button type="primary" icon="el-icon-plus" @click="submitForm('form')">提交</el-button>
                    <el-button type="default" icon="el-icon-refresh" @click="resetForm('form')">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="box-card" v-else-if="showState == 2">
            <div style="display: flex;flex-direction: column; margin-top: 20px">
                <div class="page_item success">
                    <span>授权状态：授权审核通过</span>
                </div>
                <div class="page_item success">
                    <span>授权域名：{{authInfo.apiDomain}}</span>
                </div>
                <div class="page_item success">
                    <span>企业名称：{{authInfo.cusComp}}</span>
                </div>
                <div class="page_item success">
                    <span>授权期限：永久</span>
                </div>
                <div class="page_item success">
                    授权码：<span>{{authInfo.authCode}}</span>
                </div>
            </div>
        </div>
        <div class="box-card" v-else-if="showState == 3">
            <div style="display: flex;flex-direction: column; margin-top: 20px;">
                <div class="page_item success"
                     style="font-size: 30px;color: #cccccc; margin-top: 100px; margin-bottom: 100px;">
                    <span>
                        <el-link style="font-size: 30px;color: #cccccc;"
                                 icon="el-icon-warning" @click="toAuthForm">当前产品尚未授权，点击申请授权</el-link>
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    import {Debounce} from '@/utils/validate'

    export default {
        name: "Authznyun",
        data() {
            return {
                loading: false,// 显示搜索条件

                authInfo: {
                    authCode: '',
                    cusComp: '',
                    apiDomain: '',
                },
                form: {
                    cusComp: '',
                    apiDomain: '',
                    authCode: '',
                    phone: '',
                    captcha: '',
                },
                rules: {
                    cusComp: [
                        {required: true, message: '请填写您的企业名称', trigger: 'blur'}
                    ],
                    apiDomain: [
                        {required: true, message: '请输入域名，格式：api.taobao.com', trigger: 'blur'}
                    ],
                    authCode: [
                        {required: true, message: '请输入您购买的产品授权码', trigger: 'blur'}
                    ],
                    phone: [
                        {required: true, message: '请输入联系人电话', trigger: 'blur'}
                    ],
                    /*captcha: [
                        {required: true, message: '请输入验证码', trigger: 'blur'}
                    ]*/
                },
                captchs: '',
                showState: 0,
                loading: false,
            }
        },
        computed: {
            documentClientHeight: {
                get () { return this.$store.state.app.documentClientHeight }
            },
            siteContentViewHeight () {
                var height = this.documentClientHeight - 50 - 30 - 2 - 35;
                return { minHeight: height + 'px' }
            }
        },
        mounted() {
            this.getCaptcha();

            this.$nextTick(() => { // 以服务的方式调用的 Loading 需要异步关闭
                this.loading = this.$loading({
                    target: '.app-container',
                    lock: true,
                    text: '授权状态获取中...',
                    spinner: 'el-icon-loading',
                    background: 'rgba(0, 0, 0, 0)'
                });
            });
            this.getAuthInfo();
        },
        methods: {
            getCaptcha() {
                this.captchs = this.captchs + Date.parse(new Date());
            },
            getAuthInfo() {
                this.request({
                    url: '/api/auth/apply/info',
                    method: 'get',
                    params: this.queryParams
                }).then(res => {
                    if (res.code === 200) {
                        if(this.loading) {
                            this.loading.close()
                        }
                        if(res.data) {
                            this.authInfo = res.data;
                            this.request({
                                url: '/api/auth/apply/validate',
                                method: 'get'
                            }).then(res2 => {
                                if (res2.code === 200) {
                                    this.showState = 2;
                                } else {
                                    this.showState = 3;
                                }
                            }).catch(() => {
                                this.showState = 3;

                                if(this.loading) {
                                    this.loading.close()
                                }
                            })
                        } else {
                            this.showState = 1;
                        }
                    }
                }).catch(() => {
                    if(this.loading) {
                        this.loading.close()
                    }
                })
            },
            submitForm: Debounce(function (formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        this.request({
                            url: '/api/auth/apply/insert',
                            method: 'post',
                            data: this.form
                        }).then(res => {
                            this.msgResponse(res);
                            if(res.code === 200) {
                                setTimeout(() => {
                                    this.getAuthInfo();
                                }, 600)
                            }
                        }).catch(() => {

                        })
                    } else {
                        return false;
                    }
                });
            }),
            toAuthForm() {
                this.showState = 1;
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

    .page_title{
        text-align: center;
        font-size: 30px;
        padding:20px 0 20px;
    }

    .page_item {
        text-align: left;
        font-size: 20px;
        padding: 0 0 20px;
        width:45%;
        align-self: center;
    }

    .page_desc {
        font-size: 18px;
        text-align: center;
        margin-bottom: 40px;
    }

    .captcha {
        display: flex;
        align-items: flex-start;
    }

    .imgs {
        margin-left: 20px;
    }

    .img_captchs {
        height: 36px;
    }

    .success {
        color: #11A983;
    }
</style>
