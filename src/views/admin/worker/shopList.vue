 <template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="75px">
         <el-form-item label="关键字" prop="keyword">
            <el-input
               style="width: 220px"
               v-model="queryParams.keyword"
               placeholder="请输入店铺名称或店铺码"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>
         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
         </el-form-item>
      </el-form>

      <!-- 列表 -->
      <el-table v-loading="loading" :data="tableData.list"
                @selection-change="handleSelectionChange"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">

         <el-table-column type="expand" fixed='left' label="" width="40">
            <template slot-scope="props">
               <el-row>
                  <el-form label-position="left" inline class="demo-table-expand">
                     <el-form-item label="编号:">
                        <span>{{ props.row.id }}</span>
                     </el-form-item>
                     <el-form-item label="店铺名称:">
                        <span>{{ props.row.businessName }}</span>
                     </el-form-item>
                     <el-form-item label="店铺简称:">
                        <span>{{ props.row.businessShortName }}</span>
                     </el-form-item>
                     <el-form-item label="店铺类型:">
                        <span>{{ props.row.shopType }}</span>
                     </el-form-item>
                     <el-form-item label="店主:">
                        <span>{{ props.row.shopKeeper }}</span>
                     </el-form-item>
                     <el-form-item label="店铺电话:">
                        <span>{{ props.row.phone }}</span>
                     </el-form-item>
                     <el-form-item label="经度:">
                        <span>{{ props.row.longitude }}</span>
                     </el-form-item>
                     <el-form-item label="纬度:">
                        <span>{{ props.row.latitude }}</span>
                     </el-form-item>
                     <el-form-item label="服务时间:">
                        <span>{{ props.row.startTime }} 至 {{ props.row.endTime }}</span>
                     </el-form-item>
                     <el-form-item label="店铺编码:">
                        <span>{{ props.row.shopCode }}</span>
                     </el-form-item>
                     <el-form-item label="创建时间">
                        <span>{{ parseTime(props.row.createTime, '{y}-{m}-{d} {h}:{i}') }}</span>
                     </el-form-item>
                  </el-form>
                  <el-form label-position="left" inline class="demo-table-expand2">
                     <el-form-item label="地址">
                        <span>{{ props.row.address }}</span>
                     </el-form-item>
                  </el-form>
               </el-row>

               <el-col :span="elColSpan" style="margin-right: 10px; margin-left: 50px"
                       v-if="props.row.businessLicenceImage != null && props.row.businessLicenceImage != ''">
                  <el-card :body-style="{ padding: '0px' }">
                     <div class="img-title">
                        <span>营业执照</span>
                     </div>
                     <div style="display: flex;justify-content: center">
                        <el-image :src="props.row.businessLicenceImage"
                                  :preview-src-list="[props.row.businessLicenceImage]" fit="cover"
                                  style="border-radius: 6px;max-width: 200px;max-height: 200px">
                        </el-image>
                     </div>
                  </el-card>
               </el-col>

               <el-col :span="elColSpan" style="margin-right: 10px;"
                       v-if="props.row.shopImg != null && props.row.shopImg != ''">
                  <el-card :body-style="{ padding: '0px' }">
                     <div class="img-title">
                        <span>店铺封面</span>
                     </div>
                     <div style="display: flex;justify-content: center">
                        <el-image :src="props.row.shopImg"
                                  :preview-src-list="[props.row.shopImg]" fit="cover"
                                  style="border-radius: 6px;max-width: 200px;max-height: 200px">
                        </el-image>
                     </div>
                  </el-card>
               </el-col>

               <span v-if="props.row.detailsImg != null && props.row.detailsImg != ''">
                  <el-row style="margin-top: 10px">
                     <el-col :span="elColSpan" style="margin-right: 10px;"
                             v-for="(item,index) in props.row.detailsImg.split(',')" :key="index">
                         <el-card :body-style="{ padding: '0px' }">
                             <div class="img-title">
                                 <span>详情图{{index + 1}}</span>
                             </div>
                             <div style="display: flex;justify-content: center">
                                 <el-image :src="item" :preview-src-list="[item]" fit="cover"
                                           style="border-radius: 6px;max-width: 200px;max-height: 200px">
                                 </el-image>
                             </div>
                         </el-card>
                     </el-col>
                  </el-row>
               </span>
            </template>
         </el-table-column>

         <!--<el-table-column prop="id" label="编号" fixed='left' width="60">
         </el-table-column>-->

         <el-table-column prop="businessName" label="店铺名称" min-width="120" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="businessShortName" label="店铺简称" min-width="80" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="shopKeeper" label="店主" min-width="80">
         </el-table-column>

         <el-table-column prop="phone" label="店铺电话" width="120">
            <template slot-scope="scope">
               <span style="color: #4f9dec;">
                  {{ scope.row.phone ? scope.row.phone : '未绑定' }}
               </span>
            </template>
         </el-table-column>

         <el-table-column prop="shopCode" label="店铺码" min-width="100">
         </el-table-column>

         <el-table-column prop="address" label="地址" min-width="200" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="startTime" label="服务时间" min-width="100">
            <template slot-scope="scope">
               {{ scope.row.startTime }} 至 {{ scope.row.endTime }}
            </template>
         </el-table-column>

         <el-table-column prop="createTime" label="入驻时间" min-width="140">
         </el-table-column>

         <el-table-column fixed='right' label="操作" width="200">
            <template slot-scope="scope">
               <el-button size="mini" type="text" icon="el-icon-edit" @click="showSystemDialog(scope.row)">系统配置
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-edit" @click="showEditDialog(scope.row)">编辑
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除
               </el-button>
            </template>
         </el-table-column>
      </el-table>

      <!-- 修改弹框 -->
      <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" :width="dialogWidth" center>
         <el-form :model="dialogForm">
            <el-row type="flex" justify="start">
               <el-form-item label="店铺封面：" :label-width="formLabelWidth">
                  <upload-image v-model="dialogForm.shopImg" :mode="'attachment'" :boxSize="{width: '100px', height: '100px'}" :multiple="false"/>
               </el-form-item>
            </el-row>
            <el-row>
               <el-form-item label="店铺详情图：" :label-width="formLabelWidth">
                  <upload-image v-model="otherImageList" :mode="'attachment'" :boxSize="{width: '100px', height: '100px'}" :multiple="true"/>
               </el-form-item>
            </el-row>

            <el-row type="flex" justify="start">
               <el-form-item label="店铺名称：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.businessName" placeholder="请输入店铺名称"
                            style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="店铺简称：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.businessShortName" placeholder="请输入店铺简称"
                            style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="店铺电话：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.phone" placeholder="请输入店铺电话" style="width:100%;"></el-input>
               </el-form-item>
            </el-row>
            <el-row type="flex" justify="start">
               <el-form-item label="店铺类型：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.shopType" placeholder="请输入店铺类型" style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="起始时间：" :label-width="formLabelWidth">
                  <el-time-select v-model="dialogForm.startTime" placeholder="选择起始时间" style="width: 190px"
                                  :picker-options="{
                         start: '08:30', step: '00:30', end: '13:00'
                       }">
                  </el-time-select>
               </el-form-item>
               <el-form-item label="结束时间：" :label-width="formLabelWidth">
                  <el-time-select v-model="dialogForm.endTime" placeholder="选择结束时间" style="width: 190px"
                                  :picker-options="{
                         start: '14:00', step: '00:30', end: '22:00'
                       }">
                  </el-time-select>
               </el-form-item>
            </el-row>
         </el-form>
         <el-form :model="dialogForm">
            <el-row>
               <el-form-item label="店铺地址：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.address" type="textarea" :rows="2" placeholder="请输入内容"
                            style="width:85%;">
                  </el-input>
               </el-form-item>
            </el-row>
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
      name: 'ShopList',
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
               keyword: '',
            },
            tableData: {
               list: [],
               total: 0
            },

            dialogVisible: false,
            dialogEditVisible: false,
            dialogCreateVisible: false,
            dialogTitle: '添加分类',
            formLabelWidth: '100px',
            dialogWidth: '70%',

            dialogForm: {
               id: '',
               shopImg: '',
               detailsImg: '',
               phone: '',
               businessName: '',
               businessShortName: '',
               startTime: '',
               endTime: '',
               address: '',
               shopType: '',
               shopId: '',
            },
            elColSpan: 3,

            otherImageList: [],   //技师照片

         }
      },
      mounted() {
         this.getList();
      },
      methods: {
         /** 搜索按钮操作 */
         handleQuery() {
            this.queryParams.pageNum = 1
            this.getList()
         },
         /** 重置按钮操作 */
         resetQuery() {
            this.resetForm('queryForm')
            this.handleQuery()
         },
         // 多选框选中数据
         handleSelectionChange(selection) {
            this.ids = selection.map(item => item.id)
            this.multiple = !selection.length
            this.single = selection.length != 1
         },
         getList() {
            this.loading = true
            this.request({
               url: '/api/admin/shop/userShop/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false
               if (res.code === 200) {
                  console.log(res.rows);
                  this.tableData.list = res.rows
                  this.tableData.total = res.total
               }
            }).catch(() => {
               this.loading = false
            })
         },

         handleDelete(row) {
            this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '安全起见，删除接口已屏敝' })
            /*this.$confirm(`确定删除此条信息?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: '/api/admin/xxxx/delete',
                  method: 'post',
                  params: { id: row.id }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).then(() => {
               this.handleQuery()
            }).catch(() => {

            })*/
         },

         showSystemDialog(rows) {
            console.log(rows)
            this.$router.push({
               path: '/operation/allocation',
               query: {shopId: rows.id}
            })
         },

         showEditDialog(rows) {
            for (let k in this.dialogForm) {
               this.dialogForm[k] = rows[k]
            }
            this.dialogForm.shopId = this.dialogForm.id;

            this.dialogTitle = '编缉店铺信息'
            this.dialogVisible = true
            this.dialogEditVisible = true

            if (this.dialogForm.detailsImg != '' && this.dialogForm.detailsImg != null) {
               this.otherImageList = this.dialogForm.detailsImg.split(',')
            }

         },
         handleCreateSubmit() {
            this.handleSubmit('/api/admin/xxxx/insert')
         },
         handleEditSubmit() {
            this.handleSubmit('/api/admin/shop/userShop/update')
         },
         handleSubmit(url) {
            this.dialogForm.detailsImg = this.otherImageList.toString();
            if (this.validateForm()) {
               this.request({
                  url: url,
                  method: 'post',
                  data: this.dialogForm
               }).then(res => {
                  this.msgResponse(res)
                  setTimeout(() => {
                     this.hideDialog()
                  }, 500)
               }).then(() => {
                  this.getList()
               }).catch(() => {
               })
            }
         },
         validateForm() {
            if (this.isEmpty(this.dialogForm.shopImg)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请上传店铺封面图片' })
               return false
            }
            if (this.isEmpty(this.dialogForm.detailsImg)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '至少上传一张店铺详情图' })
               return false
            }
            if (this.isEmpty(this.dialogForm.businessName)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入店铺名称' })
               return false
            }
            if (this.isEmpty(this.dialogForm.businessShortName)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入店铺简称' })
               return false
            }
            if (this.isEmpty(this.dialogForm.phone)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入店铺电话' })
               return false
            }
            if (this.isEmpty(this.dialogForm.shopType)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入店铺类型' })
               return false
            }
            if (this.isEmpty(this.dialogForm.startTime)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请选择服务开始时间' })
               return false
            }
            if (this.isEmpty(this.dialogForm.endTime)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请选择服务结束时间' })
               return false
            }
            return true
         },
         hideDialog() {
            this.onClose()
         },
         onClose() {
            this.dialogVisible = false
            this.dialogEditVisible = false
            this.dialogCreateVisible = false
         },
         // 删除
         delImage(index) {
            this.otherImageList.splice(index, 1)
         }
      }

   }
</script>

<style>
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }

   .special-label .el-form-item__label {
      line-height: 20px;
   }
</style>
