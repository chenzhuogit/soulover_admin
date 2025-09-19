<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="75px">
         <el-form-item label="在岗状态" prop="enableWork">
            <el-select v-model="queryParams.enableWork" placeholder="请选择状态" clearable size="small"
                       @change="handleQuery" style="width: 180px">
               <el-option label="上岗" :value="1"/>
               <el-option label="禁岗" :value="0"/>
            </el-select>
         </el-form-item>

         <el-form-item label="在线状态" prop="openWork">
            <el-select v-model="queryParams.openWork" placeholder="请选择在线状态" clearable size="small"
                       @change="handleQuery" style="width: 180px">
               <el-option label="在线" :value="1"/>
               <el-option label="离线" :value="0"/>
            </el-select>
         </el-form-item>

         <el-form-item label="技师名称" prop="workerName">
            <el-input
               style="width: 180px"
               v-model="queryParams.workerName"
               placeholder="请输入技师名称"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>
         <el-form-item label="城市" prop="city" label-width="55px">
            <el-input
               style="width: 180px"
               v-model="queryParams.city"
               placeholder="请输入城市"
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
                     <el-form-item label="用户名:">
                        <span>{{ props.row.userName }}</span>
                     </el-form-item>
                     <el-form-item label="真实姓名:">
                        <span>{{ props.row.realName }}</span>
                     </el-form-item>
                     <el-form-item label="技师用名:">
                        <span>{{ props.row.nickName }}</span>
                     </el-form-item>
                     <el-form-item label="所属店铺:">
                        <span>{{ props.row.businessShortName }}</span>
                     </el-form-item>
                     <el-form-item label="手机号:">
                        <span>{{ props.row.phone }}</span>
                     </el-form-item>
                     <el-form-item label="性别:">
                        <span v-if="props.row.sex == 1">男</span>
                        <span v-if="props.row.sex == 2">女</span>
                     </el-form-item>
                     <el-form-item label="服务单量:">
                        <span>{{ props.row.serviceCount }}</span>
                     </el-form-item>
                     <el-form-item label="入驻类型:">
                        <span v-if="props.row.sex == 1">个人</span>
                        <span v-if="props.row.sex == 2">商家</span>
                     </el-form-item>
                     <el-form-item label="城市:">
                        <span>{{ props.row.city }}</span>
                     </el-form-item>
                     <el-form-item label="经度:">
                        <span>{{ props.row.longitude }}</span>
                     </el-form-item>
                     <el-form-item label="纬度:">
                        <span>{{ props.row.latitude }}</span>
                     </el-form-item>
                     <el-form-item label="商家名称:">
                        <span>{{ props.row.businessName }}</span>
                     </el-form-item>
                     <el-form-item label="商家简称:">
                        <span>{{ props.row.businessShortName }}</span>
                     </el-form-item>
                     <el-form-item label="是否启用:">
                        <span v-if="props.row.enableWork == 0">否</span>
                        <span v-if="props.row.enableWork == 1">是</span>
                     </el-form-item>
                     <el-form-item label="在线状态:">
                        <span v-if="props.row.openWork == 0">下线</span>
                        <span v-if="props.row.openWork == 1">上线</span>
                     </el-form-item>
                     <el-form-item label="服务时间:">
                        <span>{{ props.row.startTime }} 至 {{ props.row.endTime }}</span>
                     </el-form-item>
                     <el-form-item label="创建时间">
                        <span>{{ parseTime(props.row.createTime, '{y}-{m}-{d} {h}:{i}') }}</span>
                     </el-form-item>
                     <el-form-item label="身份证号码:">
                        <span>{{ props.row.idCardNumber }}</span>
                     </el-form-item>
                  </el-form>
                  <el-form label-position="left" inline class="demo-table-expand2">
                     <el-form-item label="技师介绍">
                        <span>{{ props.row.introduce }}</span>
                     </el-form-item>
                  </el-form>
                  <el-form label-position="left" inline class="demo-table-expand2">
                     <el-form-item label="地址">
                        <span>{{ props.row.address }}</span>
                     </el-form-item>
                  </el-form>
               </el-row>


               <span v-if="props.row.otherImage != null && props.row.otherImage != ''">
                  <el-row style="margin-top: 10px; padding-left: 50px">
                     <el-col :span="elColSpan" style="margin-right: 10px;"
                             v-for="(item,index) in props.row.otherImage.split(',')" :key="index">
                         <el-card :body-style="{ padding: '0px' }">
                             <div class="img-title">
                                 <span>技师图片{{index + 1}}</span>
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
               <el-row style="margin-top: 10px">
                  <el-col :span="elColSpan" style="margin-right: 10px; margin-left: 50px"
                          v-if="props.row.headImage != null && props.row.headImage != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>头像</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.headImage" :preview-src-list="[props.row.headImage]"
                                     fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
                  <el-col :span="elColSpan" style="margin-right: 10px; margin-left: 50px"
                          v-if="props.row.idCardFront != null && props.row.idCardFront != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>身份证正面</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.idCardFront" :preview-src-list="[props.row.idCardFront]"
                                     fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.idCardBack != null && props.row.idCardBack != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>身份证反面</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.idCardBack" :preview-src-list="[props.row.idCardBack]" fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>

                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.certificateImage != null && props.row.certificateImage != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>职业资格证</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.certificateImage" :preview-src-list="[props.row.certificateImage]"
                                     fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.healthImage != null && props.row.healthImage != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>健康证</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.healthImage" :preview-src-list="[props.row.healthImage]"
                                     fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
                  <el-col :span="elColSpan" style="margin-right: 10px;"
                          v-if="props.row.businessLicenceImage != null && props.row.businessLicenceImage != ''">
                     <el-card :body-style="{ padding: '0px' }">
                        <div class="img-title">
                           <span>营业执照</span>
                        </div>
                        <div style="display: flex;justify-content: center">
                           <el-image :src="props.row.businessLicenceImage" :preview-src-list="[props.row.businessLicenceImage]"
                                     fit="cover"
                                     style="border-radius: 6px;max-width: 200px;max-height: 200px">
                           </el-image>
                        </div>
                     </el-card>
                  </el-col>
               </el-row>
            </template>
         </el-table-column>

         <!--<el-table-column prop="id" label="编号" fixed='left' width="60">
         </el-table-column>-->

         <el-table-column prop="headImage" label="头像" fixed='left' width="80">
            <template slot-scope="scope">
<!--               <el-avatar :src="scope.row.headImage" shape="square" size="medium"></el-avatar>-->
               <el-image :src="scope.row.headImage" :preview-src-list="[scope.row.headImage]"
                         fit="cover"
                         style="border-radius: 6px; width: 60px; height: 60px">
               </el-image>
            </template>
         </el-table-column>

         <el-table-column prop="userName" label="用户名" min-width="100" show-overflow-tooltip>
            <template slot-scope="scope">
               <span style="color: #008000;cursor: pointer;" @click="toUserDetails(scope.row)">
                  {{ scope.row.userName }}
               </span>
            </template>
         </el-table-column>

         <el-table-column prop="realName" label="真实姓名" min-width="80" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="nickName" label="技师用名" min-width="80" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="businessShortName" label="所属店铺" min-width="100" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="phone" label="手机号" width="110">
            <template slot-scope="scope">
               <span style="color: #4f9dec;">
                  {{ scope.row.phone ? scope.row.phone : '未绑定' }}
               </span>
            </template>
         </el-table-column>

         <el-table-column prop="sex" label="性别" width="60">
            <template slot-scope="scope">
               <span v-if="scope.row.sex==1">男</span>
               <span v-else-if="scope.row.sex==2">女</span>
               <span v-else>未设置</span>
            </template>
         </el-table-column>

         <el-table-column prop="city" label="城市" min-width="80">
         </el-table-column>

         <el-table-column prop="startTime" label="服务时间" min-width="120">
            <template slot-scope="scope">
               {{ scope.row.startTime }} 至 {{ scope.row.endTime }}
            </template>
         </el-table-column>

         <el-table-column prop="enableWork" label="是否启用" width="80">
            <template slot-scope="scope">
               <el-switch v-model="scope.row.enableWork"
                          @change="enableWorkChange(scope.row)"
                          :active-value="1" :inactive-value="0"
                          active-color="#13ce66" inactive-color="#ff4949">
               </el-switch>
            </template>
         </el-table-column>

         <el-table-column prop="enableWork" label="在线状态" width="80">
            <template slot-scope="scope">
               <span v-if=" scope.row.openWork==1" style="color:#00CD00">在线</span>
               <span v-else style="color:red">下线</span>
            </template>
         </el-table-column>

         <el-table-column fixed='right' label="操作" width="170">
            <template slot-scope="scope">
               <el-button size="mini" type="text" icon="el-icon-edit" @click="showEditDialog(scope.row)">编辑
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-edit-outline" @click="showDrawer(scope.row)">服务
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
               <el-form-item label="头像：" :label-width="formLabelWidth">
                  <upload-image v-model="dialogForm.headImage" :mode="'attachment'" :boxSize="{width: '100px', height: '100px'}" :multiple="false"/>
               </el-form-item>

               <el-form-item label="技师照片：" :label-width="formLabelWidth">
                  <upload-image v-model="otherImageList" :mode="'attachment'" :boxSize="{width: '100px', height: '100px'}" :multiple="true"/>
               </el-form-item>
            </el-row>

            <el-row type="flex" justify="start">
               <el-form-item label="身份证正面：" label-width="25px" class="special-label" style="margin-left: 50px">
                  <upload-image v-model="dialogForm.idCardFront" :mode="'attachment'" :boxSize="{width: '150px', height: '100px'}" :multiple="false"/>
               </el-form-item>

               <el-form-item label="身份证反面：" label-width="25px" class="special-label" style="margin-left: 50px">
                  <upload-image v-model="dialogForm.idCardBack" :mode="'attachment'" :boxSize="{width: '150px', height: '100px'}" :multiple="false"/>
               </el-form-item>

               <el-form-item label="技能证：" label-width="25px" class="special-label" style="margin-left: 50px">
                  <upload-image v-model="dialogForm.certificateImage" :mode="'attachment'" :boxSize="{width: '150px', height: '100px'}" :multiple="false"/>
               </el-form-item>
               <el-form-item label="健康证：" label-width="25px" class="special-label" style="margin-left: 50px">
                  <upload-image v-model="dialogForm.healthImage" :mode="'attachment'" :boxSize="{width: '150px', height: '100px'}" :multiple="false"/>
               </el-form-item>
               <el-form-item label="营业执照：" label-width="25px" class="special-label" style="margin-left: 50px">
                  <upload-image v-model="dialogForm.businessLicenceImage" :mode="'attachment'" :boxSize="{width: '150px', height: '100px'}" :multiple="false"/>
               </el-form-item>
            </el-row>

            <el-row type="flex" justify="start">
               <el-form-item label="技师用名：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.nickName" placeholder="请输入技师用名"
                            style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="手机号：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.phone" placeholder="请输入手机号" style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="性别：" :label-width="formLabelWidth">
                  <el-radio-group v-model="dialogForm.sex">
                     <el-radio :label="1">男</el-radio>
                     <el-radio :label="2">女</el-radio>
                  </el-radio-group>
               </el-form-item>
            </el-row>

            <el-row type="flex" justify="start">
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
               <el-form-item label="入驻类型：" :label-width="formLabelWidth">
                  <el-radio-group v-model="dialogForm.classify">
                     <el-radio :label="1">个人</el-radio>
                     <el-radio :label="2">商家</el-radio>
                  </el-radio-group>
               </el-form-item>
            </el-row>
            <el-row type="flex" justify="start">
               <el-form-item label="身份证号：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.idCardNumber" placeholder="请输入身份证号" style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="所在城市：" :label-width="formLabelWidth">
                  <el-select v-model="dialogForm.city" placeholder="请选择状态" clearable size="small">
                     <el-option v-for="(item,index) in productCityList" :key="index" :label="item.city" :value="item.city"/>
                  </el-select>
               </el-form-item>
            </el-row>
         </el-form>
         <el-form :model="dialogForm">
            <el-row>
               <el-form-item label="技师介绍：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.introduce" type="textarea" :rows="2" placeholder="请输入内容"
                            style="width:85%;">
                  </el-input>
               </el-form-item>
            </el-row>
            <div style="margin-bottom: 0px;">
               <el-form>
                  <el-form-item label="服务项目：" :label-width="formLabelWidth">
                     <el-checkbox-group v-model="dialogForm.workerProductIds" @change="onChkChanged">
                        <el-checkbox v-for="(item,index) in productList"
                                     :key="index" :label="item.id" style="width: 180px;">
                           {{ item.productName }}
                        </el-checkbox>
                     </el-checkbox-group>
                  </el-form-item>
               </el-form>

            </div>
         </el-form>

         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleEditSubmit()" v-if="dialogEditVisible">确 定</el-button>
            <el-button type="primary" @click="handleCreateSubmit()" v-if="dialogCreateVisible">确 定</el-button>
         </div>
      </el-dialog>

      <el-drawer
         title="技师的服务项目"
         :visible.sync="drawerVisible"
         direction="rtl"
         @close="onDrawerClose"
         size="30%">

         <el-scrollbar>
            <div style="max-height: 600px;margin-bottom:20px;">
               <el-form>
                  <el-form-item label="" label-width="30px">
                     <el-checkbox-group v-model="dialogForm.workerProductIds" @change="onChkChanged">
                        <div v-for="(item,index) in productList" :key="index">
                     <span style="margin-right: 10px">
                        <el-button @click="showPriceDrawer(item)" type="primary" icon="el-icon-money" circle size="mini"></el-button>
                     </span>
                           <el-checkbox :label="item.id" style="width: 180px;">
                              {{ item.productName }}
                           </el-checkbox>
                        </div>
                     </el-checkbox-group>
                  </el-form-item>
               </el-form>
            </div>
         </el-scrollbar>

         <div class="dialog-footer" style="display: flex;justify-content: flex-start;margin-left: 30px">
            <el-button @click="hideDrawer">取 消</el-button>
            <el-button type="primary" @click="saveWorkerProduct()" >确 定</el-button>
         </div>

         <el-drawer
            title="设置技师服务价格"
            size="20%"
            :append-to-body="true"
            @close="onPriceDialogClose"
            :visible.sync="drawerPriceVisible">
            <el-form>
               <el-form-item label="服务名称：" :label-width="formLabelWidth">
                  {{productName}}
               </el-form-item>
               <el-form-item label="当前价格：" :label-width="formLabelWidth">
                  <el-input v-model="nowPrice" type="text" placeholder="请输入当前价格" style="width:90%;"></el-input>
               </el-form-item>
               <el-form-item label="原来价格：" :label-width="formLabelWidth">
                  <el-input v-model="oldPrice" type="text" placeholder="请输入原来价格" style="width:90%;"></el-input>
               </el-form-item>
               <el-form-item label="会员价格：" :label-width="formLabelWidth">
                  <el-input v-model="memberPrice" type="text" placeholder="请输入会员价格" style="width:90%;"></el-input>
               </el-form-item>
            </el-form>
            <div class="dialog-footer" style="display: flex;justify-content: center;">
               <el-button @click="hidePriceDrawer">取 消</el-button>
               <el-button type="primary" @click="saveWorkerPrice()" >确 定</el-button>
            </div>
         </el-drawer>
      </el-drawer>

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
      name: 'WorkerList',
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
               workerName: '',
               enableWork: '',
               openWork: '',
               city: ''
            },
            tableData: {
               list: [],
               total: 0
            },

            drawerVisible: false,
            drawerPriceVisible: false,

            dialogVisible: false,
            dialogEditVisible: false,
            dialogCreateVisible: false,
            dialogTitle: '添加分类',
            formLabelWidth: '100px',
            dialogWidth: '85%',
            uploadPath: process.env.VUE_APP_BASE_API + '/common/alioss/upload',

            dialogForm: {
               id: '',
               headImage: '',
               otherImage: '',
               idCardFront: '',
               idCardBack: '',
               idCardNumber: '',
               certificateImage: '',
               healthImage: '',
               businessLicenceImage: '',
               nickName: '',
               phone: '',
               sex: '',
               city: '',
               classify: '',
               startTime: '',
               endTime: '',
               introduce: '',
               workerProductIds: [] //分配到技师的服务id
            },
            elColSpan: 3,

            otherImageList: [],   //技师照片
            productList: [],
            productCityList: [],

            curWorkerId: '',

            nowPrice: 0,
            oldPrice: 0,
            memberPrice: 0,
            productName: '',
            workerProductId: '',
            simpleProduct: '',
         }
      },
      mounted() {
         this.getList();
         this.getProductList();
         this.getProductCityList();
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
               url: '/api/admin/worker/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false;
               if (res.code === 200) {
                  this.tableData.list = res.rows
                  this.tableData.total = res.total
               }
            }).catch(() => {
               this.loading = false
            })
         },
         // 修改状态
         handleStatusChange(row) {
            this.$confirm(`确定修改状态?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               this.request({
                  url: '/api/admin/xxx/changeStatus',
                  method: 'post',
                  params: {
                     id: row.id,
                     status: row.status
                  }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).catch(() => {
               row.status = !row.status
            })
         },

         handleDelete(row) {
            this.$confirm(`确定删除此条信息?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: '/api/admin/worker/delete',
                  method: 'post',
                  params: { workerId: row.id }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).then(() => {
               this.handleQuery()
            }).catch(() => {

            })
         },

         showEditDialog(rows) {
            for (let k in this.dialogForm) {
               this.dialogForm[k] = rows[k]
            }
            this.dialogForm.workerProductIds = []

            this.dialogTitle = '编缉技师信息'
            this.dialogVisible = true
            this.dialogEditVisible = true

            if (this.dialogForm.otherImage != '' && this.dialogForm.otherImage != null) {
               this.otherImageList = this.dialogForm.otherImage.split(',')
            }

            this.setWorkerProduct(rows)
         },
         handleCreateSubmit() {
            this.handleSubmit('/api/admin/xxxx/insert')
         },
         handleEditSubmit() {
            this.handleSubmit('/api/admin/worker/update')
         },
         handleSubmit(url) {
            this.dialogForm.otherImage = this.otherImageList.toString();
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
            if (this.isEmpty(this.dialogForm.headImage)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请上传技师头像图片' })
               return false
            }
            // if (this.isEmpty(this.dialogForm.otherImage)) {
            //    this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '至少上传一张技师形象图片' })
            //    return false
            // }
            if (this.isEmpty(this.dialogForm.nickName)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入技师昵称' })
               return false
            }
            if (this.isEmpty(this.dialogForm.phone)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入电话号码' })
               return false
            }
            if (this.isEmpty(this.dialogForm.city)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请选择所属城市' })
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
            if (this.isEmpty(this.dialogForm.introduce)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入技师介绍' })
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

         getProductList() {
            this.request({
               url: '/api/admin/product/simpleList',
               method: 'get',
               params: { status: 0 }
            }).then(res => {
               if (res.code === 200) {
                  this.productList = res.rows
               }
            }).catch(() => {
            })
         },

         getProductCityList() {
            this.request({
               url: '/api/admin/productCity/list',
               method: 'get',
               params: { status: 1 }
            }).then(res => {
               if (res.code === 200) {
                  this.productCityList = res.rows;
               }
            }).catch(() => {
            })
         },

         setWorkerProduct(rows) {
            this.request({
               url: '/api/admin/worker/product/list',
               method: 'get',
               params: { workerId: rows.id }
            }).then(res => {
               if (res.code === 200) {
                  this.dialogForm.workerProductIds = [];
                  for(let k in res.rows) {
                     this.dialogForm.workerProductIds.push(res.rows[k].productId);
                  }
               }
            })
         },

         // 获取分类id
         onChkChanged(e) {
            this.dialogForm.workerProductIds = e;
         },

         enableWorkChange(row) {
            this.$confirm(`确定修改技师上岗状态?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               this.request({
                  url: '/api/admin/worker/updateEnableWork',
                  method: 'get',
                  params: {
                     workerId: row.id
                  }
               }).then(res => {
                  this.msgResponse(res)
                  if (res.code === 200) {
                     this.getList()
                  }
               })
            }).catch(() => {
               row.enableWork = row.enableWork == 0 ? 1 : 0
            })
         },
         toUserDetails(row) {
            this.$router.push({
               path: '/AppUser/userCenter',
               query: { userId: row.workerUserId }
            })
         },
         // 删除
         delImage(index) {
            this.otherImageList.splice(index, 1)
         },
         showDrawer(row) {
            this.drawerVisible = true;
            this.dialogForm.workerProductIds = [];
            this.curWorkerId = row.id;
            /*this.request({
               url: '/api/admin/worker/product/list',
               method: 'get',
               params: { workerId: row.id }
            }).then(res => {
               if (res.code === 200) {
                  this.dialogForm.workerProductIds = [];
                  for(let k in res.rows) {
                     this.dialogForm.workerProductIds.push(res.rows[k].productId);
                  }
               }
            })*/
            this.setWorkerProduct(row);
         },
         hideDrawer() {
            this.onDrawerClose()
         },
         onDrawerClose() {
            this.drawerVisible = false;
         },
         showPriceDrawer(item) {
            this.simpleProduct = null;
            this.request({
               url: '/api/admin/worker/product/simple',
               method: 'get',
               params: {
                  workerId: this.curWorkerId,
                  productId: item.id
               }
            }).then(res => {
               if (res.code === 200) {
                  if(res.data) {
                     this.simpleProduct = res.data;
                     this.nowPrice = res.data.now_price;
                     this.oldPrice = res.data.old_price;
                     this.memberPrice = res.data.member_price;
                     this.productName = res.data.name;
                     this.workerProductId = res.data.id;

                     this.drawerPriceVisible = true;
                  }
               }
            })
         },
         hidePriceDrawer() {
            this.onPriceDialogClose()
         },
         onPriceDialogClose() {
            this.drawerPriceVisible = false;
         },
         saveWorkerPrice() {
            let that = this;
            this.request({
               url: '/api/admin/worker/product/updatePrice',
               method: 'post',
               params: {
                  workerId: that.curWorkerId,
                  productId: that.simpleProduct.product_id,
                  nowPrice: that.nowPrice,
                  oldPrice: that.oldPrice,
                  memberPrice: that.memberPrice,
               }
            }).then(res => {
               this.msgResponse(res)
               if (res.code === 200) {
                  setTimeout(() => {
                     that.hidePriceDrawer();
                  },500)
               }
            })
         },
         saveWorkerProduct() {
            let that = this;

            this.request({
               url: '/api/admin/worker/product/update',
               method: 'post',
               data: {
                  workerId: that.curWorkerId,
                  workerProductIds: that.dialogForm.workerProductIds
               }
            }).then(res => {
               this.msgResponse(res)
               if (res.code === 200) {
                  setTimeout(() => {
                     that.hideDrawer();
                  },500)
               }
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

   .special-label .el-form-item__label {
      line-height: 20px;
   }
</style>
