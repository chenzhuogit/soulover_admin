<template>
    <div class="app-container">
        <el-tabs v-model="activeName" @tab-click="handleTabClick">
            <el-tab-pane label="用户反馈" name="tab0">
                <UserFeedback ref="UserFeedback"/>
            </el-tab-pane>
            <el-tab-pane label="投诉消息" name="tab1">
                <UserComplain ref="UserComplain"/>
            </el-tab-pane>
        </el-tabs>
    </div>
</template>

<script>
    import UserFeedback from '@/views/admin/msg/UserFeedback';
    import UserComplain from '@/views/admin/msg/UserComplain';

    export default {
        components: {
            UserFeedback,        //用户反馈
            UserComplain,        //投诉消息
        },
        name: "UserMessage",
        data() {
            return {
                userId: '',
                activeName: 'tab0',
            }
        },
        mounted() {
            this.userId = this.$route.query && this.$route.query.userId;
            this.setTabActivate(this.activeName)
        },
        methods: {
            handleTabClick(tab, event) {
                this.activeName = tab._props.name;
                this.setTabActivate(this.activeName);
            },
            setTabActivate(tabName) {
                if (tabName == 'tab0') {
                    this.$refs.UserFeedback.activated();
                } else if (tabName == 'tab1') {
                    this.$refs.UserComplain.activated();
                }
            }
        },
    }
</script>

<style>

</style>
