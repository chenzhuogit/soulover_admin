<template>
   <div class="app-container">
      <el-form :model="queryParams" ref="queryForm" :inline="true" v-show="showSearch" label-width="70px">
         <el-form-item label="状态" prop="status" label-width="45px">
            <el-select v-model="queryParams.status" placeholder="请选择" clearable size="small"
                       @change="handleQuery">
               <el-option label="进行中" :value="0"/>
               <el-option label="待审核" :value="1"/>
               <el-option label="已取消" :value="2"/>
               <el-option label="已拒绝" :value="3"/>
            </el-select>
         </el-form-item>

         <el-form-item label="店铺名称" prop="shopName">
            <el-input
               v-model="queryParams.shopName"
               placeholder="请输入店铺名称"
               clearable
               size="small"
               @keyup.enter.native="handleQuery"
            />
         </el-form-item>

         <el-form-item>
            <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleQuery">搜索</el-button>
            <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetQuery">重置</el-button>
            <el-button type="primary" icon="el-icon-plus" size="mini" @click="showCreateDialog">添加服务</el-button>
         </el-form-item>
      </el-form>
      <!-- 服务列表 -->
      <el-table v-loading="loading" :data="tableData.list"
                @selection-change="handleSelectionChange"
                :header-cell-style="{'text-align':'center'}"
                :cell-style="{'text-align':'center'}">

         <el-table-column type="expand" fixed='left' label="" width="40">
            <template slot-scope="props">
               <el-col :span="elColSpan" style="margin-right: 10px; margin-left: 50px"
                       v-if="props.row.image != null && props.row.image != ''">
                  <el-card :body-style="{ padding: '0px' }">
                     <div class="img-title">
                        <span>封面图</span>
                     </div>
                     <div style="display: flex;justify-content: center">
                        <el-image :src="props.row.image" :preview-src-list="[props.row.image]" fit="cover"
                                  style="border-radius: 6px;max-width: 200px;max-height: 200px">
                        </el-image>
                     </div>
                  </el-card>
               </el-col>
               <el-col :span="elColSpan" style="margin-right: 10px; margin-left: 50px"
                       v-if="props.row.sliderImage != null && props.row.sliderImage != ''">
                  <el-card :body-style="{ padding: '0px' }">
                     <div class="img-title">
                        <span>轮播图</span>
                     </div>
                     <div style="display: flex;justify-content: center">
                        <el-image :src="props.row.sliderImage" :preview-src-list="[props.row.sliderImage]" fit="cover"
                                  style="border-radius: 6px;max-width: 200px;max-height: 200px">
                        </el-image>
                     </div>
                  </el-card>
               </el-col>

               <span v-if="props.row.detailsImage != null && props.row.detailsImage != ''">
                        <el-col :span="elColSpan" style="margin-right: 10px;"
                                v-for="(item,index) in props.row.detailsImage.split(',')" :key="index">
                            <el-card :body-style="{ padding: '0px' }">
                                <div class="img-title">
                                    <span>详情图{{index + 1}}</span>
                                </div>
                                <div style="display: flex;justify-content: center">
                                    <el-image :src="item" :preview-src-list="[item]" fit="cover"
                                              style="border-radius: 6px;max-width: 200px;max-height: 125px">
                                    </el-image>
                                </div>
                            </el-card>
                        </el-col>
                    </span>
            </template>
         </el-table-column>

         <el-table-column prop="id" label="编号" fixed='left' width="60">
         </el-table-column>

         <el-table-column prop="name" label="服务名称" fixed='left' width="150" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="status" label="首页推荐" width="80">
            <template slot-scope="scope">
               <el-switch
                  v-model="scope.row.isRecommend"
                  :active-value="true"
                  :inactive-value="false"
                  active-color="#13ce66"
                  inactive-color="#ff4949"
                  @click.native="handleChangeRecommend(scope.row)"
               ></el-switch>
            </template>
         </el-table-column>

         <el-table-column prop="status" label="状态" width="100">
            <template slot-scope="scope">
                    <span style="color: #4f9dec;" v-if="scope.row.status === 1">
                        <el-button size="mini" type="text" icon="el-icon-edit-outline"
                                   @click="showAuditDialog(scope.row)">待审核
                        </el-button>
                    </span>
               <span style="color: #4f9dec;" v-if="scope.row.status === 3">驳回</span>
               <el-switch v-if="scope.row.status == statusValue_on || scope.row.status == statusValue_off"
                          v-model="scope.row.status"
                          @change="handleStatusChange(scope.row)"
                          :active-value="statusValue_on"
                          :inactive-value="statusValue_off"
                          active-color="#13ce66"
                          inactive-color="#ff4949">
               </el-switch>
            </template>
         </el-table-column>

         <el-table-column prop="describes" label="服务描述" width="150" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="serviceMode" label="模式" width="100" show-overflow-tooltip>
         </el-table-column>

         <el-table-column prop="shopShortName" label="所属店铺" width="100" show-overflow-tooltip>
         </el-table-column>

         <!--<el-table-column prop="userName" label="发布人" width="100" show-overflow-tooltip>
         </el-table-column>-->

         <el-table-column prop="oldPrice" label="原价" width="80">
            <template slot-scope="{ row }">
               <span>¥ {{ row.oldPrice.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="price" label="优惠价" width="80">
            <template slot-scope="{ row }">
               <span>¥ {{ row.price.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="memberPrice" label="会员价" width="80">
            <template slot-scope="{ row }">
               <span>¥ {{ row.memberPrice.toFixed(2) }}</span>
            </template>
         </el-table-column>

         <el-table-column prop="unit" label="单位" width="80">
            <template slot-scope="{ row }">
               <span>{{ row.unitNum + row.unit}}</span>
            </template>
         </el-table-column>

         <el-table-column prop="minNum" label="最低时间" width="80">
         </el-table-column>

         <el-table-column prop="sort" label="排序" min-width="80">
         </el-table-column>

         <el-table-column prop="salesNum" label="销量" width="80">
         </el-table-column>

         <el-table-column prop="createTime" label="创建时间" width="160">
         </el-table-column>

         <el-table-column fixed='right' label="操作" width="120">
            <template slot-scope="scope">
               <el-button size="mini" type="text" icon="el-icon-edit" @click="showEditDialog(scope.row)">编辑
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-delete" @click="handleDelete(scope.row)">删除
               </el-button>
               <el-button size="mini" type="text" icon="el-icon-edit-outline" @click="showAddCommentFake(scope.row)">添加评论
               </el-button>
            </template>
         </el-table-column>
      </el-table>
      <!-- 编辑弹框 -->
      <el-dialog :title="dialogTitle" @close="onClose" :visible.sync="dialogVisible" center customClass="customWidth">
         <el-form :model="dialogForm">
            <el-row type="flex" justify="start">
               <el-form-item label="主页图：" :label-width="formLabelWidth">
                  <upload-image v-model="dialogForm.image" :mode="'attachment'" :boxSize="{width: '100px', height: '100px'}" :multiple="false"/>
               </el-form-item>
               <el-form-item label="轮播图：" :label-width="formLabelWidth">
                  <upload-image v-model="dialogForm.sliderImage" :mode="'attachment'" :boxSize="{width: '100px', height: '100px'}" :multiple="false"/>
               </el-form-item>
               <el-form-item label="详情图：" :label-width="formLabelWidth">
                  <upload-image v-model="detailsImageList" :mode="'attachment'" :boxSize="{width: '100px', height: '100px'}" :multiple="true"/>
               </el-form-item>
            </el-row>

            <el-row type="flex" justify="start">
               <el-form-item label="服务模式：" :label-width="formLabelWidth">
                  <el-checkbox-group v-model="serviceModeList" @change="onChangeServiceModeCbx"
                                     style="display: inline;">
                     <el-checkbox v-for="(item,index) in serviceModes" :key="index" :label="item"
                                  style="width: 78px">
                        {{item}}
                     </el-checkbox>
                  </el-checkbox-group>
               </el-form-item>

               <el-form-item label="排序：" :label-width="formLabelWidth">
                  <el-input-number v-model="dialogForm.sort" @change="" :min="1" :max="999"></el-input-number>
               </el-form-item>
            </el-row>

            <el-row type="flex" justify="start">
               <el-form-item label="发布人：" :label-width="formLabelWidth">
                  <el-input v-model="userName" placeholder="请选择发布人" @focus="showUsersDialog"
                            style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="服务名称：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.name" placeholder="请输入服务名称" style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="服务描述：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.describes" placeholder="请输入服务描述" style="width:100%;"></el-input>
               </el-form-item>
            </el-row>

            <el-row type="flex" justify="start">
               <el-form-item label="发布价格：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.oldPrice" placeholder="输入发布价格" type="number"
                            style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="接单价格：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.price" placeholder="输入接单价格" type="number"
                            style="width:100%;"></el-input>
               </el-form-item>
               <el-form-item label="会员价格：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.memberPrice" placeholder="输入发布价格" type="number"
                            style="width:100%;"></el-input>
               </el-form-item>
            </el-row>

            <!--onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')"-->

            <el-row type="flex" justify="start">
               <el-form-item label="最低单位：" :label-width="formLabelWidth">
                  <el-input v-model="dialogForm.minNum" placeholder="请输入最低单位" type="number" style="width:100%;"
                            min="1" onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')">
                  </el-input>
               </el-form-item>
               <el-form-item label="单位：" :label-width="formLabelWidth">
                  <el-radio-group v-model="dialogForm.unit">
                     <el-radio label="小时">小时</el-radio>
                     <el-radio label="分钟">分钟</el-radio>
                  </el-radio-group>
               </el-form-item>
               <el-form-item label="单位数量：" :label-width="formLabelWidth" style="margin-left: 55px">
                  <el-input v-model="dialogForm.unitNum" placeholder="请输入单位数量" type="number" style="width:100%;"
                            min="10" onkeyup="value=value.replace(/^\D*(\d*(?:\.\d{0,2})?).*$/g, '$1')">
                  </el-input>
                  <!--<el-input-number v-model="dialogForm.unitNum" @change="" :min="10" :max="120"></el-input-number>-->
               </el-form-item>

               <!--<el-form-item label="状态：" :label-width="formLabelWidth" style="margin-left: 70px">
                   <el-radio-group v-model="dialogForm.status">
                       <el-radio :label="0">上架</el-radio>
                       <el-radio :label="2">下架</el-radio>
                   </el-radio-group>
               </el-form-item>-->
            </el-row>

            <el-row type="flex" justify="start">
               <!--<el-form-item label="经度：" :label-width="formLabelWidth">
                   <el-input v-model="dialogForm.longitude" placeholder="请输入经度" disabled></el-input>
               </el-form-item>
               <el-form-item label="纬度：" :label-width="formLabelWidth">
                   <el-input v-model="dialogForm.latitude" placeholder="请输入纬度" disabled></el-input>
               </el-form-item>-->
               <el-form-item label="服务地区：" :label-width="formLabelWidth" style="width:40%">
                  <el-cascader style="width:100%" size="large" :options="regionData"
                               v-model="storeAddress" :placeholder="storeAddre" @change="handleAddressChange"
                               :value="storeAddre">
                  </el-cascader>
               </el-form-item>
               <el-form-item label="详细地址：" :label-width="formLabelWidth" style="width: 50%">
                  <el-input v-model="dialogForm.detailsAddress" placeholder="请输入详细地址"
                            @keydown.enter.native="setLocation" clearable></el-input>
               </el-form-item>
               <el-form-item label="" label-width="10px">
                  <svg-icon icon-class="icon-dangdifill" style="font-size: 30px"/>
               </el-form-item>
            </el-row>

            <!--<el-row type="flex" justify="start">
                <el-form-item label="详细地址：" :label-width="formLabelWidth" style="width: 75%">
                    <el-input v-model="dialogForm.detailsAddress" placeholder="请输入详细地址"
                              @keydown.enter.native="setLocation" clearable></el-input>
                </el-form-item>
                <el-form-item label="" label-width="10px">
                    <svg-icon icon-class="icon-dangdifill" style="font-size: 30px"/>
                </el-form-item>
            </el-row>-->
            <el-row type="flex" justify="start">
               <el-form-item label="优惠券：" :label-width="formLabelWidth">
                  <div class="">
                     <el-tag
                        v-for="(tag, index) in dialogForm.coupons"
                        :key="index"
                        class="mr10 mb10"
                        :closable="true"
                        @close="handleCloseCoupon(tag)"
                     >{{ tag.name }}
                     </el-tag>
                     <span v-if="dialogForm.coupons == null || dialogForm.coupons.length === 0">暂无优惠券</span>
                     <el-button v-if="true" type="primary" size="mini" class="ml0" @click="addCoupon">选择优惠券</el-button>
                  </div>
               </el-form-item>
            </el-row>
         </el-form>

         <div style="width: 100%">
            <div v-if="mapVisible" id="mapContainer"
                 style="width:90%;height:500px;border: 1px dashed #cccccc;margin: 0 auto;text-align: center;"></div>
         </div>

         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleEditSubmit()" v-if="dialogEditVisible">确 定</el-button>
            <el-button type="primary" @click="handleCreateSubmit()" v-if="dialogCreateVisible">确 定</el-button>
         </div>
      </el-dialog>
      <!-- 服务审核弹框 -->
      <el-dialog title="服务审核" :visible.sync="dialogAuditVisible" center style="margin-top: 200px">
         <el-form :model="auditForm">
            <el-form-item label="审核类型：" :label-width="formLabelWidth2">
               <el-radio-group v-model="auditForm.status" style="width:65%;">
                  <el-radio :label="0">通过</el-radio>
                  <el-radio :label="3">驳回</el-radio>
               </el-radio-group>
            </el-form-item>
            <el-form-item label="审核理由：" :label-width="formLabelWidth2">
               <el-input v-model="auditForm.auditContent" type="text" placeholder="请输入审核理由"
                         style="width:65%;"></el-input>
            </el-form-item>
         </el-form>

         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleAuditSubmit()">确 定</el-button>
         </div>
      </el-dialog>
      <!-- 用户列表 -->
      <el-dialog title="用户列表" :visible.sync="dialogUsersVisible" center>
         <!--<el-form :model="userParams" ref="usersForm" :inline="true">
             <el-form-item label="手机号" prop="phone">
                 <el-input
                     v-model="userParams.phone"
                     placeholder="请输入用户名称"
                     clearable
                     size="small"
                     @keyup.enter.native="handleUsersQuery"
                 />
             </el-form-item>
             <el-form-item label="用户名称" prop="userName">
                 <el-input
                     v-model="userParams.userName"
                     placeholder="请输入用户名称"
                     clearable
                     size="small"
                     @keyup.enter.native="handleUsersQuery"
                 />
             </el-form-item>

             <el-form-item>
                 <el-button type="cyan" icon="el-icon-search" size="mini" @click="handleUsersQuery">搜索</el-button>
                 <el-button type="default" icon="el-icon-refresh" size="mini" @click="resetUsersQuery">重置</el-button>
             </el-form-item>
         </el-form>-->

         <el-table v-loading="loading" :data="userData.list"
                   @selection-change="handleSelectionChange"
                   :header-cell-style="{'text-align':'center'}"
                   :cell-style="{'text-align':'center'}">

            <el-table-column prop="avatar" label="头像" width="100">
               <template slot-scope="scope">
                  <!--<img v-if="scope.row.avatar != ''" :src="scope.row.avatar" style="object-fit: cover;" width="40" height="40"/>
                  <img v-else src="@/assets/image/avatar_default.png" style="object-fit: cover;" width="40" height="40"/>-->
                  <el-avatar :src="scope.row.avatar" shape="square" size="medium"></el-avatar>
               </template>
            </el-table-column>

            <el-table-column prop="shopShortName" label="店铺名称" show-overflow-tooltip>
            </el-table-column>

            <el-table-column prop="userName" label="用户名" show-overflow-tooltip>
            </el-table-column>

            <el-table-column prop="phone" label="手机号">
            </el-table-column>

            <el-table-column fixed='right' label="操作" width="100">
               <template slot-scope="scope">
                  <el-button size="mini" type="text" icon="el-icon-user" @click="handleUserSelect(scope.row)">选择
                  </el-button>
               </template>
            </el-table-column>
         </el-table>

         <pagination
            v-show="userData.total"
            :total="userData.total"
            :page.sync="userParams.pageNum"
            :limit.sync="userParams.pageSize"
            :page-sizes="[5, 10, 20, 30, 40]"
            @pagination="getUserList"
         />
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
   import { regionData, CodeToText } from 'element-china-area-data'
   import { jsonp } from 'vue-jsonp'
   import commentFakeForm from '@/views/admin/comment/commentFakeForm'

   let geocoder, map, markersArray = []
   export default {
      name: 'ProductCenter',
      components: { commentFakeForm },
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
               serviceMode: '',
               status: '',
               shopName: ''
            },
            tableData: {
               list: [],
               total: 0
            },

            statusValue_on: 0,
            statusValue_off: 2,

            dialogVisible: false,
            dialogEditVisible: false,
            dialogCreateVisible: false,
            dialogTitle: '添加分类',
            formLabelWidth: '100px',

            dialogForm: {
               id: '',
               serviceMode: '',
               shopId: '',
               name: '',
               price: '',
               memberPrice: '',
               oldPrice: '',
               image: '',
               sliderImage: '',
               detailsImage: '',
               // status: '',
               // isRecommend: '',
               userId: '',
               longitude: '',
               latitude: '',
               unit: '分钟',
               unitNum: '10',
               minNum: '',
               province: '',
               city: '',
               district: '',
               detailsAddress: '',
               describes: '',
               sort: '',
               couponIds: [],
               coupons: []
            },
            userName: '',
            longitude: '',
            latitude: '',

            mapVisible: false,
            storeAddress: [],
            storeAddre: '请选择城市',
            regionData: regionData,
            detailsImageList: [],   //详情图

            serviceModes: ['上门', '到店'],
            serviceModeList: [],

            /** ========= 审核 ======== */
            formLabelWidth2: '200px',
            dialogAuditVisible: false,
            auditForm: {
               id: '',
               status: '',
               auditContent: ''
            },

            /** ========= 用户列表弹框 ======== */
            userData: {
               list: [],
               total: 0
            },
            userParams: {
               pageNum: 1,
               pageSize: 5,
               phone: '',
               userName: ''
            },
            dialogUsersVisible: false,
            elColSpan: 3,

            keyNum: 0,
         }
      },
      mounted() {
         this.getList()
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
               url: '/api/admin/product/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               this.loading = false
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
                  url: '/api/admin/product/changeStatus',
                  method: 'post',
                  params: {
                     id: row.id,
                     status: row.status
                  }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).catch(() => {
               row.status = row.status == this.statusValue_on ? this.statusValue_off : this.statusValue_on
            })
         },
         // 修改首页推荐状态
         handleChangeRecommend(row) {
            this.$confirm(`确定修改首页推荐状态?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               this.request({
                  url: '/api/admin/product/changeRecommend',
                  method: 'post',
                  params: {
                     id: row.id,
                     isRecommend: row.isRecommend
                  }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).catch(() => {
               row.isRecommend = !row.isRecommend
            })
         },

         handleDelete(row) {
            this.$confirm(`确定删除此条信息?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: '/api/admin/product/fDelete',
                  method: 'post',
                  params: { id: row.id }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).then(() => {
               this.handleQuery()
            }).catch(() => {

            })
         },

         showCreateDialog() {
            for (let k in this.dialogForm) {
               this.dialogForm[k] = '';
            }
            this.userName = '';
            this.dialogForm.unit = '分钟';
            this.dialogForm.unitNum = '10';
            this.dialogForm.coupons = [];
            this.dialogForm.couponIds = [];

            this.detailsImageList = [];
            this.storeAddress = [];
            this.storeAddre = '请选择城市';

            this.serviceModeList = ['上门'];
            this.dialogForm.serviceMode = '上门';

            this.dialogTitle = '添加服务';
            this.dialogVisible = true;
            this.dialogCreateVisible = true;

            if (this.mapVisible) {
               this.getMyLocation();
            }
         },

         showEditDialog(rows) {
            for (let k in this.dialogForm) {
               this.dialogForm[k] = rows[k]
            }
            this.userName = rows.userName

            if (this.dialogForm.detailsImage != '' && this.dialogForm.detailsImage != null) {
               this.detailsImageList = this.dialogForm.detailsImage.split(',')
            }
            this.serviceModeList = this.dialogForm.serviceMode.split(',')
            this.storeAddress = []
            this.storeAddre = ''
            if (!this.isEmpty(this.dialogForm.province)) {
               this.storeAddre += this.dialogForm.province
               this.storeAddre += '/'
            }
            if (!this.isEmpty(this.dialogForm.city)) {
               this.storeAddre += this.dialogForm.city
               this.storeAddre += '/'
            }
            if (!this.isEmpty(this.dialogForm.district)) {
               this.storeAddre += this.dialogForm.district
            }

            this.dialogTitle = '编辑服务'
            this.dialogVisible = true
            this.dialogEditVisible = true

            if (this.mapVisible) {
               this.getMyLocation()
            }

            this.getCouponProducts(rows.id);
         },
         handleCreateSubmit() {
            this.handleSubmit('/api/admin/product/insert')
         },
         handleEditSubmit() {
            this.handleSubmit('/api/admin/product/update')
         },
         handleSubmit(url) {
            if (this.validateForm()) {
               this.dialogForm.detailsImage = this.detailsImageList.toString()
               return this.request({
                  url: url,
                  method: 'post',
                  data: this.dialogForm
               }).then(res => {
                  this.msgResponse(res)
                  setTimeout(() => {

                     this.hideDialog()
                  }, 500)
               }).then(() => {
                  this.handleQuery()
               }).catch(() => {
               })
            }
         },

         validateForm() {
            if (this.isEmpty(this.dialogForm.serviceMode)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请选择服务模式' })
               return false
            }
            if (this.isEmpty(this.dialogForm.image)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请上传服务封面图' })
               return false
            }
            if (this.isEmpty(this.dialogForm.userId)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请选择发布人' })
               return false
            }
            if (this.isEmpty(this.dialogForm.name)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入服务名称' })
               return false
            }
            if (this.isEmpty(this.dialogForm.oldPrice)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入发布价格' })
               return false
            }
            if (this.isEmpty(this.dialogForm.price)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入接单价格' })
               return false
            }
            if (this.isEmpty(this.dialogForm.memberPrice)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入会员价格' })
               return false
            }
            if (this.isEmpty(this.dialogForm.minNum)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入最低服务时间' })
               return false
            }
            if (this.isEmpty(this.dialogForm.unitNum)) {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入单位数量' })
               return false
            }
            if (this.isEmpty(this.dialogForm.city)) {
               // this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请选择服务地区' });
               // return false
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

            this.dialogAuditVisible = false
         },
         // 删除
         delImage(index) {
            this.detailsImageList.splice(index, 1)
         },

         onChangeServiceModeCbx(e) {
            // console.log(e)
            // console.log(e.toString());
            this.serviceModeList = e
            this.dialogForm.serviceMode = e.toString()
         },

         // 获取省市区
         handleAddressChange(arr) {
            //      console.log(arr);
            //       console.log(CodeToText[arr[0]]);
            //       console.log(CodeToText[arr[1]]);
            //       console.log(CodeToText[arr[2]]);

            this.dialogForm.province = CodeToText[arr[0]]
            this.dialogForm.city = CodeToText[arr[1]]
            this.dialogForm.district = CodeToText[arr[2]]

            if (this.dialogForm.city == '市辖区') {
               this.dialogForm.city = this.dialogForm.province
               this.dialogForm.province = ''
            }

            if (this.mapVisible) {
               this.dialogForm.detailsAddress = ''
               this.setLocation()
            } else {
               this.dialogForm.detailsAddress = this.dialogForm.province + this.dialogForm.city + this.dialogForm.district
            }
         },

         //定位获得当前位置信息
         getMyLocation() {
            // let geolocation = new qq.maps.Geolocation('SCKBZ-KKHCD-UWB44-PBBCW-7KO4F-WLFZ4', '智能云同城上门服务')
            let geolocation = new qq.maps.Geolocation('SCKBZ-KKHCD-UWB44-PBBCW-7KO4F-WLFZ4', '玛萨生活管理系统')
            geolocation.getIpLocation(this.showPosition, this.showErr)
            // geolocation.getLocation(this.showPosition, this.showErr);//或者用getLocation精确度比较高
         },
         showPosition(position) {
            console.log(position)

            this.latitude = position.lat
            this.longitude = position.lng

            this.setMap()
         },
         showErr(e) {
            console.log('定位失败', e)
            this.getMyLocation() //定位失败再请求定位，测试使用
         },

         //位置信息在地图上展示
         setMap() {
            //步骤：定义map变量 调用 qq.maps.Map() 构造函数   获取地图显示容器
            //设置地图中心点
            var myLatlng = new qq.maps.LatLng(this.dialogForm.latitude, this.dialogForm.longitude)
            //定义工厂模式函数
            var myOptions = {
               zoom: 13, //设置地图缩放级别
               center: myLatlng, //设置中心点样式
               mapTypeId: qq.maps.MapTypeId.ROADMAP //设置地图样式详情参见MapType
            }
            // //获取dom元素添加地图信息
            var map = new qq.maps.Map(document.getElementById('mapContainer'), myOptions)
            //给地图添加点击事件

            //给定位的位置添加图片标注
            var marker = new qq.maps.Marker({
               position: myLatlng,
               map: map
            })
            // `````````````
            var that = this
            if (!that.dialogForm.longitude) {
               var center = new qq.maps.LatLng(that.latitude, that.longitude)
            } else {
               var center = new qq.maps.LatLng(that.dialogForm.latitude, that.dialogForm.longitude)
            }

            var map = new qq.maps.Map(document.getElementById('mapContainer'), {
               center: center,
               zoom: 13
            })
            var marker = new qq.maps.Marker({
               position: center,
               map: map
            })
            var latlngBounds = new qq.maps.LatLngBounds()
            qq.maps.event.addListener(map, 'click', function(event) {
               console.log(event, qq.maps)
               that.dialogForm.longitude = event.latLng.getLng() // 经度
               that.dialogForm.latitude = event.latLng.getLat() // 纬度

               jsonp('https://apis.map.qq.com/ws/geocoder/v1/?location=' + event.latLng.getLat() + ',' + event
                  .latLng.getLng() + '&key=SCKBZ-KKHCD-UWB44-PBBCW-7KO4F-WLFZ4&get_poi=1&output=jsonp', {
                  myCustomUrlParam: 'veryNice'
               }).then(response => {
                  console.log('response', response, response.result.address_component.city)
                  that.dialogForm.detailsAddress = response.result.address
                  that.dialogForm.city = response.result.address_component.city
               }).catch(error => {
                  // handle error
               }).then(() => {
                  // always executed
               })
               if (markersArray) {
                  for (let i in markersArray) {
                     markersArray[i].setMap(null)
                  }
               }
               if (!marker) {
                  marker = new qq.maps.Marker({
                     map: map,
                     position: event.latLng
                  })
               } else {
                  marker.setPosition(event.latLng)
               }

               // markersArray.push(marker);

            })
            geocoder = new qq.maps.Geocoder({
               complete: function(result) {
                  console.log(result)
                  that.dialogForm.longitude = result.detail.location.lng
                  that.dialogForm.latitude = result.detail.location.lat
                  map.setCenter(result.detail.location)
                  var marker = new qq.maps.Marker({
                     map: map,
                     position: result.detail.location
                  })
                  markersArray.push(marker)
               }
            })
         },

         // 地图定位
         setLocation() {
            if (!this.mapVisible) return

            var add = this.dialogForm.province + this.dialogForm.city + this.dialogForm.district + this.dialogForm.detailsAddress
            let that = this
            jsonp('https://apis.map.qq.com/ws/geocoder/v1/?address==' + add +
               '&key=SCKBZ-KKHCD-UWB44-PBBCW-7KO4F-WLFZ4&get_poi=1&output=jsonp', {
               myCustomUrlParam: 'veryNice'
            }).then(response => {
               // handle success
               if (response.message == '查询无结果') {
                  this.$notify({
                     title: '提示',
                     duration: 1800,
                     message: '详细地址输入有误，请重新输入',
                     type: 'warning'
                  })
                  return
               }
               //             console.log('response', response)
               that.dialogForm.longitude = response.result.location.lng // 经度
               that.dialogForm.latitude = response.result.location.lat // 纬度
               that.dialogForm.city = response.result.address_components.city
               that.dialogForm.detailsAddress = response.result.address_components.province + response.result.address_components.city + response.result.address_components.district + response.result.title
               that.setMap()
            }).catch(error => {
               // handle error
            }).then(() => {
               // always executed
            })

         },

         /******* 审核 ***** */
         showAuditDialog(rows) {
            this.auditForm.id = rows.id
            this.auditForm.status = 0
            this.auditForm.auditContent = ''
            this.dialogAuditVisible = true
         },
         handleAuditSubmit() {
            if (this.auditForm.status == 3 && this.auditForm.auditContent == '') {
               this.$notify({ title: '提示', duration: 1800, type: 'warning', message: '请输入驳回理由' })
               return
            }
            this.request({
               url: '/api/admin/product/audit',
               method: 'get',
               params: this.auditForm
            }).then(res => {
               this.msgResponse(res)
               setTimeout(() => {
                  this.hideDialog()
               }, 500)
            }).then(() => {
               this.handleQuery()
            }).catch(() => {

            })
         },

         /******* 选择发布人 ***** */
         showUsersDialog() {
            this.handleUsersQuery()
            this.dialogUsersVisible = true
         },
         handleUserSelect(rows) {
            this.userName = rows.userName
            this.dialogForm.userId = rows.userId
            this.dialogUsersVisible = false
         },
         getUserList() {
            this.loading = true
            this.request({
               url: '/api/admin/shop/userShop/listSimple',
               method: 'get',
               params: this.userParams
            }).then(res => {
               this.loading = false
               if (res.code === 200) {
                  this.userData.list = res.rows
                  this.userData.total = res.total

                  console.log(res.rows)
               }
            }).catch(() => {
               this.loading = false
            })
         },
         handleUsersQuery() {
            this.userParams.pageNum = 1
            this.getUserList()
         },
         resetUsersQuery() {
            this.resetForm('usersForm')
            this.handleUsersQuery()
         },
         getCouponProducts(productId) {
            this.dialogForm.coupons = [];
            this.dialogForm.couponIds = [];
            this.request({
               url: '/api/admin/coupon/product/list',
               method: 'get',
               params: { productId: productId }
            }).then(res => {
               if (res.code === 200) {
                  this.dialogForm.coupons = res.rows.map(item => {
                     this.dialogForm.couponIds.push(item.id);
                     return {
                        id: item.id,
                        name: item.name
                     }
                  });
               }
            }).catch(() => { })
         },
         handleCloseCoupon(tag) {
            this.dialogForm.coupons.splice(this.dialogForm.coupons.indexOf(tag), 1);
            this.dialogForm.couponIds.splice(this.dialogForm.couponIds.indexOf(tag.id), 1);
         },
         addCoupon() {
            let that = this;
            this.$modalCouponList(
               (couponItems) => {
                  that.dialogForm.coupons = [];
                  that.dialogForm.couponIds = [];
                  that.dialogForm.coupons = couponItems.map(item => {
                     that.dialogForm.couponIds.push(item.id);
                     return {
                        id: item.id,
                        name: item.name
                     }
                  });
               },
               true,
               that.dialogForm.coupons
            )
         },
         //添加虚拟评论
         showAddCommentFake(val) {
            const _this = this
            const h = this.$createElement
            this.$msgbox({
               title: '添加虚拟评论',
               customClass: 'comment-form-size',
               closeOnClickModal: false,
               center: true,
               showClose: true,
               message: h('div', { class: '' }, [
                  h('commentFakeForm', {
                     props: {
                        currentRow: val,
                        keyNum: ++_this.keyNum
                     },
                     on: {
                        getList() {

                        },
                     }
                  })
               ]),
               showCancelButton: false,
               showConfirmButton: false
            }).then(() => {
               //这里禁掉了showConfirmButton，所以不会执行
            }).catch(() => { })
         },
      }

   }
</script>

<style>
   .customWidth {
      width: 70% !important;
   }

   .comment-form-size {
      min-width: 50%;
      min-height: 520px;
   }
</style>
