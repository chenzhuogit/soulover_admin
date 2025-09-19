<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" size="small" :inline="true" v-show="showSearch" label-width="68px">
         <el-form-item label="编号" prop="id">
            <el-input
               v-model="queryParams.id"
               placeholder="请输入编号"
               clearable
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>
         <el-form-item label="渠道号" prop="channel">
            <el-input
               v-model="queryParams.channel"
               placeholder="请输入渠道号"
               clearable
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>
         <el-form-item label="渠道备注" prop="remark">
            <el-input
               v-model="queryParams.remark"
               placeholder="请输入渠道备注"
               clearable
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>
         <el-form-item label="创建时间">
            <el-date-picker
               v-model="daterangeCreateTime"
               style="width: 240px"
               value-format="yyyy-MM-dd"
               type="daterange"
               range-separator="-"
               start-placeholder="开始日期"
               end-placeholder="结束日期"
            ></el-date-picker>
         </el-form-item>
         <el-form-item>
            <el-button type="primary" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
         </el-form-item>
      </el-form>

      <el-row :gutter="10" class="mb8">
         <el-col :span="1.5">
            <el-button
               type="primary"
               plain
               icon="el-icon-plus"
               size="mini"
               @click="handleAdd"
               v-hasPermi="['system:channel_info:add']"
            >新增
            </el-button>
         </el-col>
         <el-col :span="1.5">
            <el-button
               type="success"
               plain
               icon="el-icon-edit"
               size="mini"
               :disabled="single"
               @click="handleUpdate"
               v-hasPermi="['system:channel_info:edit']"
            >修改
            </el-button>
         </el-col>
         <el-col :span="1.5">
            <el-button
               type="danger"
               plain
               icon="el-icon-delete"
               size="mini"
               :disabled="multiple"
               @click="handleDelete"
               v-hasPermi="['system:channel_info:remove']"
            >删除
            </el-button>
         </el-col>
         <el-col :span="1.5">
            <el-button
               type="warning"
               plain
               icon="el-icon-download"
               size="mini"
               @click="handleExport"
               v-hasPermi="['system:channel_info:export']"
            >导出
            </el-button>
         </el-col>
         <right-toolbar :showSearch.sync="showSearch" @queryTable="getList"></right-toolbar>
      </el-row>

      <el-table v-loading="loading" :data="channel_infoList" @selection-change="handleSelectionChange">
         <el-table-column type="selection" width="55" align="center"/>
         <el-table-column label="编号" align="center" prop="id"/>
         <el-table-column label="渠道号" align="center" prop="channel"/>
         <el-table-column label="投放链接" align="center">
            <template slot-scope="scope">
               <span>{{ scope.row.dropUrl }}</span>
               <el-button
                  type="primary"
                  size="mini"
                  @click="copyToClipboard(scope.row.dropUrl)"
                  style="margin-left: 10px;"
               >复制
               </el-button>
            </template>
         </el-table-column>
         <el-table-column prop="qrScene" align="center" label="公众号推广二维码" width="150">
            <template slot-scope="scope">
               <el-button
                  v-if="scope.row.qrScene"
                  type="primary"
                  size="mini"
                  @click="generateQRCode(scope.row.qrScene)"
               >查看推广二维码
               </el-button>
            </template>
         </el-table-column>
         <el-table-column label="渠道备注" align="center" prop="remark"/>
         <el-table-column label="创建时间" align="center" prop="createTime" width="180">
            <template slot-scope="scope">
               <span>{{ parseTime(scope.row.createTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
            </template>
         </el-table-column>
         <el-table-column label="更新时间" align="center" prop="updateTime" width="180">
            <template slot-scope="scope">
               <span>{{ parseTime(scope.row.updateTime, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
            </template>
         </el-table-column>
         <el-table-column label="操作" align="center" class-name="small-padding fixed-width">
            <template slot-scope="scope">
               <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-edit"
                  @click="handleUpdate(scope.row)"
                  v-hasPermi="['system:channel_info:edit']"
               >修改
               </el-button>
               <el-button
                  size="mini"
                  type="text"
                  icon="el-icon-delete"
                  @click="handleDelete(scope.row)"
                  v-hasPermi="['system:channel_info:remove']"
               >删除
               </el-button>
            </template>
         </el-table-column>
      </el-table>

      <pagination
         v-show="total>0"
         :total="total"
         :page.sync="queryParams.pageNum"
         :limit.sync="queryParams.pageSize"
         @pagination="getList"
      />

      <!-- 添加或修改渠道管理对话框 -->
      <el-dialog :title="title" :visible.sync="open" width="500px" append-to-body>
         <el-form ref="form" :model="form" :rules="rules" label-width="80px">
            <el-form-item label="渠道号" prop="channel">
               <el-input v-model="form.channel" placeholder="请输入渠道号"/>
            </el-form-item>
            <el-form-item label="投放链接" prop="dropUrl">
               <el-input v-model="form.dropUrl" type="textarea" placeholder="投放链接将根据渠道号自动生成" disabled/>
            </el-form-item>
            <el-form-item label="生成推广码" prop="qr_scene_status">
               <el-radio-group v-model="form.qr_scene_status">
                  <el-radio
                     v-for="dict in dict.type.sys_yes_no"
                     :key="dict.value"
                     :label="dict.value"
                  >{{ dict.label }}
                  </el-radio>
               </el-radio-group>
            </el-form-item>
            <el-form-item label="渠道备注" prop="remark">
               <el-input v-model="form.remark" placeholder="请输入渠道备注"/>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button type="primary" @click="submitForm">确 定</el-button>
            <el-button @click="cancel">取 消</el-button>
         </div>
      </el-dialog>

      <!-- 弹窗 -->
      <el-dialog
         title="二维码预览"
         :visible.sync="dialogVisible"
         width="30%"
         @close="closeDialog"
      >
         <div style="text-align: center;">
            <img
               v-if="selectedQRCode"
               :src="selectedQRCode"
               alt="二维码"
               style="max-width: 100%; height: auto; border-radius: 6px;"
            />
         </div>
         <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">关闭</el-button>
      </span>
      </el-dialog>

   </div>
</template>

<script>
import {
   addChannel_info,
   delChannel_info,
   getChannel_info,
   listChannel_info,
   updateChannel_info
} from '@/api/system/channel_info'
import QRCode from 'qrcode'

export default {
   name: 'Channel_info',
   dicts: ['sys_yes_no'],
   data() {
      return {
         // 遮罩层
         loading: true,
         // 选中数组
         ids: [],
         // 非单个禁用
         single: true,
         // 非多个禁用
         multiple: true,
         // 显示搜索条件
         showSearch: true,
         // 总条数
         total: 0,
         // 渠道管理表格数据
         channel_infoList: [],
         // 弹出层标题
         title: '',
         // 是否显示弹出层
         open: false,
         // 渠道备注时间范围
         daterangeCreateTime: [],
         // 渠道备注时间范围
         daterangeUpdateTime: [],
         // 查询参数
         queryParams: {
            pageNum: 1,
            pageSize: 10,
            id: null,
            channel: null,
            remark: null,
            createTime: null
         },
         // 表单参数
         form: {},
         // 表单校验
         rules: {
            channel: [
               { required: true, message: '渠道号不能为空', trigger: 'blur' }
            ]
         },
         dialogVisible: false, // 控制弹窗显示
         selectedQRCode: null // 当前选中的二维码
      }
   },
   created() {
      this.getList()
   },
   watch: {
      'form.channel'(newVal) {
         if (newVal) {
            // 根据输入的渠道号生成投放链接，这里可以按需求定义生成逻辑
            this.form.dropUrl = `https://anmo.masadaojia.com/front?channel=${newVal}`
         } else {
            // 如果渠道号为空，则清空投放链接
            this.form.dropUrl = ''
         }
      }
   },
   methods: {
      async generateQRCode(content) {
         try {
            var qrCode = await QRCode.toDataURL(content, { width: 200, height: 200 })
            this.showQRCode(qrCode)
         } catch (error) {
            console.error('生成二维码失败:', error)
            return null
         }
      },
      showQRCode(qrCode) {
         this.selectedQRCode = qrCode // 设置选中的二维码
         this.dialogVisible = true // 打开弹窗
      },
      closeDialog() {
         this.dialogVisible = false // 关闭弹窗
         this.selectedQRCode = null // 清空选中的二维码
      },
      copyToClipboard(text) {
         if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(
               () => {
                  this.$message.success('链接已成功复制')
               },
               () => {
                  this.$message.error('复制失败')
               }
            )
         } else {
            // Fallback for browsers without clipboard API
            const textarea = document.createElement('textarea')
            textarea.value = text
            document.body.appendChild(textarea)
            textarea.select()
            try {
               document.execCommand('copy')
               this.$message.success('链接已成功复制')
            } catch (err) {
               this.$message.error('复制失败')
            }
            document.body.removeChild(textarea)
         }
      },
      /** 查询渠道管理列表 */
      getList() {
         this.loading = true
         this.queryParams.params = {}
         if (null != this.daterangeCreateTime && '' != this.daterangeCreateTime) {
            this.queryParams.params['beginCreateTime'] = this.daterangeCreateTime[0]
            this.queryParams.params['endCreateTime'] = this.daterangeCreateTime[1]
         }
         if (null != this.daterangeUpdateTime && '' != this.daterangeUpdateTime) {
            this.queryParams.params['beginUpdateTime'] = this.daterangeUpdateTime[0]
            this.queryParams.params['endUpdateTime'] = this.daterangeUpdateTime[1]
         }
         listChannel_info(this.queryParams).then(response => {
            this.channel_infoList = response.rows
            this.total = response.total
            this.loading = false
         })
      },
      // 取消按钮
      cancel() {
         this.open = false
         this.reset()
      },
      // 表单重置
      reset() {
         this.form = {
            id: null,
            channel: null,
            qr_scene_status: 'Y',
            dropUrl: null,
            remark: null,
            createTime: null,
            updateTime: null
         }
         this.resetForm('form')
      },
      /** 搜索按钮操作 */
      handleQuery() {
         this.queryParams.pageNum = 1
         this.getList()
      },
      /** 重置按钮操作 */
      resetQuery() {
         this.daterangeCreateTime = []
         this.daterangeUpdateTime = []
         this.resetForm('queryForm')
         this.handleQuery()
      },
      // 多选框选中数据
      handleSelectionChange(selection) {
         this.ids = selection.map(item => item.id)
         this.single = selection.length !== 1
         this.multiple = !selection.length
      },
      /** 新增按钮操作 */
      handleAdd() {
         this.reset()
         this.open = true
         this.title = '添加渠道管理'
      },
      /** 修改按钮操作 */
      handleUpdate(row) {
         this.reset()
         const id = row.id || this.ids
         getChannel_info(id).then(response => {
            this.form = response.data
            this.open = true
            this.title = '修改渠道管理'
         })
      },
      /** 提交按钮 */
      submitForm() {
         this.$refs['form'].validate(valid => {
            if (valid) {
               if (this.form.id != null) {
                  updateChannel_info(this.form).then(response => {
                     this.$modal.msgSuccess('修改成功')
                     this.open = false
                     this.getList()
                  })
               } else {
                  addChannel_info(this.form).then(response => {
                     this.$modal.msgSuccess('新增成功')
                     this.open = false
                     this.getList()
                  })
               }
            }
         })
      },
      /** 删除按钮操作 */
      handleDelete(row) {
         const ids = row.id || this.ids
         this.$modal.confirm('是否确认删除渠道管理编号为"' + ids + '"的数据项？').then(function() {
            return delChannel_info(ids)
         }).then(() => {
            this.getList()
            this.$modal.msgSuccess('删除成功')
         }).catch(() => {
         })
      },
      /** 导出按钮操作 */
      handleExport() {
         this.download('system/channel_info/export', {
            ...this.queryParams
         }, `channel_info_${new Date().getTime()}.xlsx`)
      }
   }
}
</script>
