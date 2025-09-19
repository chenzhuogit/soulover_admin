<template>
   <div class="app-container" style="padding-top: 0px">
      <el-row :gutter="30">
         <el-col v-bind="grid">
            <div class="input">
               <el-input v-model="filterText" placeholder="选择分类" prefix-icon="el-icon-search" clearable/>
            </div>
            <div class="trees-coadd">
               <div class="scroll-hide">
                  <div class="trees" :style="{ maxHeight: !pictureType ? '300px' : '550px' }">
                     <el-tree ref="tree" :data="treeData" :filter-node-method="filterNode" :props="defaultProps"
                              highlight-current>
                        <div slot-scope="{ node, data }" class="custom-tree-node" @click.stop="handleNodeClick(data)">
                           <div>
                              <span class="custom-tree-node-label" style="width: 100%" :title="node.label">{{ node.label }}</span>
                              <!--<span v-if="data.space_property_name" style="font-size: 11px; color: #3889b1">（{{ data.name }}）</span>-->
                           </div>
                           <span class="el-ic">
                              <el-dropdown>
                                 <span class="el-dropdown-link"><i class="el-icon-more"></i></span>
                                 <el-dropdown-menu slot="dropdown">
                                    <el-dropdown-item @click.native="showCreateDialog(data)" icon="el-icon-plus"
                                                      style="font-size: 13px">添加分类</el-dropdown-item>
                                    <el-dropdown-item v-if="node.label !== '全部图片'"
                                                      @click.native="showEditDialog(data)" icon="el-icon-edit"
                                                      style="font-size: 13px">编辑分类</el-dropdown-item>
                                    <el-dropdown-item v-if="node.label !== '全部图片'"
                                                      @click.native="handleDelete(data)" icon="el-icon-delete"
                                                      style="font-size: 13px">删除分类</el-dropdown-item>
                                    </el-dropdown-menu>
                              </el-dropdown>
                             </span>
                        </div>
                     </el-tree>
                  </div>
               </div>
            </div>
         </el-col>
         <el-col v-bind="grid2">
            <div class="conter mb15 relative">
               <div class="btnBox">
                  <el-button v-if="!pictureType" @click="applyImages" class="mr15 mb20" type="primary"
                             size="small">使用选中图片
                  </el-button>
                  <div class="mb20">
                     <el-tooltip effect="dark" content="上传图片" placement="top-start">
                        <el-upload class="upload-demo"
                                   action="#"
                                   :http-request="handleUploadForm"
                                   :on-change="imgSaveToUrl"
                                   :show-file-list="false"
                                   :multiple="multiple">
                           <el-button v-if="!pictureType" icon="el-icon-upload" class="mr15" type="warning"
                                      size="small">
                           </el-button>
                           <el-button v-if="pictureType" class="mr10" type="primary">上传图片</el-button>
                        </el-upload>
                     </el-tooltip>
                     <el-tooltip effect="dark" content="删除图片" placement="top-start">
                        <el-button v-if="!pictureType" icon="el-icon-delete" class="mr15" type="danger" size="small"
                                   @click.stop="deleteImages"></el-button>
                        <el-button v-if="pictureType" class="mr10" type="danger" @click.stop="deleteImages">删除图片
                        </el-button>
                     </el-tooltip>
                  </div>

                  <el-select v-model="sleOptions.value" ref="moveSelect" placeholder="图片移动至" class="mb20"
                             :size="pictureType ? '' : 'small'">
                     <el-option class="demo" :label="sleOptions.label" :value="sleOptions.value"
                                style="max-width: 560px;height: 200px;overflow: auto;background-color: #fff;">
                        <el-tree :data="treeData" :filter-node-method="filterNode" :props="defaultProps"
                                 highlight-current @node-click="handleSelClick" style="font-weight: normal"/>
                     </el-option>
                  </el-select>
                  <div class="abs_video">
                     <el-radio-group v-model="typeDate" @change="radioChange" size="small">
                        <el-radio-button label="image">图片</el-radio-button>
                        <el-radio-button label="video">视频</el-radio-button>
                        <el-radio-button label="audio">音频</el-radio-button>
                     </el-radio-group>
                  </div>
               </div>

               <div class="imageList acea-row" v-loading="loadingPic">
                  <div v-show="tableData.total === 0" class="imagesNo" style="height: 100%">
                     <i class="el-icon-picture" style="font-size: 60px; color: rgb(219, 219, 219)"/>
                     <span class="imagesNo_sp">图片库为空</span>
                  </div>
                  <div class="centers scrollbarAll" :style="{ maxHeight: !pictureType ? '260px' : '700px' }">
                     <div v-if="item.attType != 'audio/mpeg'" v-for="(item, index) in tableData.list" :key="index" class="gridPic"
                          :style="item.attType == 'video/mp4' ? videoSize : imageSize">
                        <img v-if="item.attType !== 'video/mp4' && item.attType !== 'audio/mpeg'"
                             style="object-fit: contain;"
                             v-lazy="item.sattDir ? item.sattDir : localImg"
                             :class="item.isSelect ? 'on' : ''"
                             @click="checkImages(item)"/>
                        <video v-if="item.attType == 'video/mp4'"
                               :src="item.sattDir"
                               :class="item.isSelect ? 'on' : ''"
                               :autoplay="true"
                               :muted="true"
                               @click="checkImages(item)"/>
                        <span class="num_badge" v-if="item.num > 0">{{item.num}}</span>
                     </div>

                     <div v-if="item.attType == 'audio/mpeg'" v-for="(item, index) in tableData.list" :key="index" class="gridPic" :style="audioSize">
                        <span style="position: absolute;margin-left: 10px;margin-top: 10px">{{item.fileName}}</span>
                        <video controls
                               :src="item.sattDir"
                               :class="item.isSelect ? 'on' : ''"
                               @click="checkImages(item)"/>
                        <span class="num_badge" v-if="item.num > 0">{{item.num}}</span>
                     </div>
                  </div>
               </div>
            </div>
            <pagination
               v-show="tableData.total"
               :total="tableData.total"
               :page.sync="queryParams.pageNum"
               :limit.sync="queryParams.pageSize"
               :page-sizes="pageSizes"
               @pagination="getFileList"
            />
         </el-col>
      </el-row>

      <!-- 修改弹框 -->
      <el-dialog :title="dialogTitle" @close="onDialogClose" :visible.sync="dialogVisible" :width="dialogWidth"
                 center append-to-body>
         <el-form ref="categoryForm" :model="categoryForm" :rules="rules" :label-width="formLabelWidth">
            <el-form-item label="上级分类：" prop="pid">
               <el-cascader v-model="categoryForm.pid" :options="treeData2" :props="categoryProps"
                            :style="formElWidth"/>
            </el-form-item>
            <el-form-item label="分类名称：" prop="name">
               <el-input v-model="categoryForm.name" placeholder="请输入名称" :style="formElWidth"></el-input>
            </el-form-item>
            <el-form-item label="排序：" sort>
               <el-input-number v-model="categoryForm.sort" :min="1"/>
            </el-form-item>
         </el-form>
         <div slot="footer" class="dialog-footer">
            <el-button @click="hideDialog">取 消</el-button>
            <el-button type="primary" @click="handleEditSubmit" v-if="dialogEditVisible">确 定</el-button>
            <el-button type="primary" @click="handleCreateSubmit" v-if="dialogCreateVisible">确 定</el-button>
         </div>
      </el-dialog>

   </div>
</template>

<script>
   const data = {
      id: 0,
      cid: 0,
      type: 2,
      name: '全部图片'
   }
   export default {
      name: 'UploadImage',
      props: {
         pictureType: {
            type: String,
            default: ''
         },
         multiple: {
            type: Boolean,
            default: false
         },
         modelName: {
            type: String,
            default: ''
         },
         pageSizes: {
            type: Array,
            default: () => [30, 40, 50, 60]
         },
         imageSize: {
            type: Object,
            default: () => ({
               width: '105px',
               height: '105px'
            })
         },
         videoSize: {
            type: Object,
            default: () => ({
               width: '176px',
               height: '115px'
            })
         },
         audioSize: {
            type: Object,
            default: () => ({
               width: '305px',
               height: '95px'
            })
         }
      },
      data() {
         return {
            loading: false,
            loadingPic: false,

            queryParams: {
               pageNum: 1,
               pageSize: 10,
               cid: '',
               attType: 'jpg,jpeg,gif,png,bmp,PNG,JPG'
            },
            tableData: {
               list: [],
               total: 0
            },
            categoryForm: {
               id: '',
               pid: '',
               name: '',
               type: 2,
               sort: 1,
               status: 0,
               url: ''
            },

            dialogVisible: false,
            dialogEditVisible: false,
            dialogCreateVisible: false,
            dialogTitle: '添加分类',
            formLabelWidth: '100px',
            dialogWidth: '40%',
            formElWidth: 'width:100%',

            grid: {
               xl: 5,
               lg: 5,
               md: 5,
               sm: 5,
               xs: 24
            },
            grid2: {
               xl: 19,
               lg: 19,
               md: 19,
               sm: 19,
               xs: 24
            },

            defaultProps: {
               children: 'children',
               label: 'name'
            },
            categoryProps: {
               value: 'id',
               label: 'name',
               children: 'child',
               expandTrigger: 'hover',
               checkStrictly: true,
               emitPath: false
            },
            filterText: '',
            treeData: [],
            treeData2: [],
            typeDate: 'image',
            checkPicList: [],
            ids: [],
            localImg: '',

            rules: {
               pid: [
                  { required: true, message: '请选择上级分类', trigger: 'blur' }
               ],
               name: [
                  { required: true, message: '请输入分类名称', trigger: 'blur' }
               ]
            },

            sleOptions: {
               label: '',
               value: '',
               id: '',
               cid: ''
            },

            imageDatas: []
         }
      },
      watch: {
         filterText(val) {
            this.$refs.tree.filter(val)
         }
      },
      mounted() {
         this.queryParams.pageSize = this.pageSizes[0]
         this.getCategoryList()
         this.getFileList()
      },
      methods: {
         getCategoryList() {
            this.request({
               url: '/api/admin/category/treeList',
               method: 'get',
               params: {
                  type: 2
               }
            }).then(res => {
               if (res.code === 200) {
                  this.treeData = res.rows
                  this.treeData.unshift(data)
               }
            }).catch(() => {

            })
         },
         getFileList() {
            this.loadingPic = true
            this.request({
               url: '/api/common/attachment/list',
               method: 'get',
               params: this.queryParams
            }).then(res => {
               if (res.code === 200) {
                   //console.log(res.rows);
                  /*res.rows.forEach(item => {
                     console.log(item.sattDir);
                  });*/

                  this.tableData.list = res.rows
                  this.tableData.total = res.total
                  this.loadingPic = false

                  if (this.queryParams.pageNum === 1 && this.tableData.list.length > 0) {
                     this.tableData.list[0].localImg = this.localImg
                  }
               }
            }).catch(() => {

            })
         },

         // 删除
         handleDelete(row) {
            this.$confirm(`确定删除此条信息?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               return this.request({
                  url: '/api/admin/category/delete',
                  method: 'post',
                  params: { id: row.id }
               }).then(res => {
                  this.msgResponse(res)
               })
            }).then(() => {
               this.getCategoryList()
            }).catch(() => {

            })
         },
         showCreateDialog(rows) {
            for (let k in this.categoryForm) {
               this.categoryForm[k] = ''
            }

            this.categoryForm.pid = rows.id
            this.categoryForm.type = rows.type
            this.categoryForm.status = 1

            this.treeData2 = [...this.treeData]

            this.dialogTitle = '添加分类'
            this.dialogVisible = true
            this.dialogCreateVisible = true
         },

         showEditDialog(rows) {
            for (let k in this.categoryForm) {
               this.categoryForm[k] = rows[k]
            }
            this.categoryForm.pid = rows.pid
            this.treeData2 = this.treeData.filter(item => {
               return item.id != rows.id
            })

            this.dialogTitle = '编缉分类'
            this.dialogVisible = true
            this.dialogEditVisible = true
         },
         handleCreateSubmit() {
            this.handleSubmit('/api/admin/category/insert')
         },
         handleEditSubmit() {
            this.handleSubmit('/api/admin/category/update')
         },
         handleSubmit(url) {
            if (this.validateForm('categoryForm')) {
               this.request({
                  url: url,
                  method: 'post',
                  data: this.categoryForm
               }).then(res => {
                  this.msgResponse(res)
                  setTimeout(() => {
                     this.hideDialog()
                  }, 500)
               }).then(() => {
                  // setTimeout(() => { this.handleQuery() }, 300)
                  setTimeout(() => {
                     this.getCategoryList()
                  }, 300)
               }).catch(() => {
               })
            }
         },
         validateForm(formName) {
            let validate = false
            this.$refs[formName].validate(valid => {
               validate = valid
            })
            return validate
         },
         hideDialog() {
            this.onDialogClose()
         },
         onDialogClose() {
            this.dialogVisible = false
            this.dialogEditVisible = false
            this.dialogCreateVisible = false
            this.resetForm('categoryForm')
         },
         // 搜索分类
         filterNode(value, data) {
            if (!value) return true
            return data.name.indexOf(value) !== -1
         },
         handleNodeClick(data) {
            this.checkPicList = []
            this.queryParams.pageNum = 1
            this.queryParams.cid = data.id === 0 ? '' : data.id
            this.getFileList()
         },
         // 上传
         handleUploadForm(param) {
            let formData = new FormData()
            let paramData = {
               model: this.modelName ? this.modelName : 'maintain',
               cid: !this.queryParams.cid ? 0 : this.queryParams.cid,
               isAttachment: true
            }

            formData.append('file', param.file)
            let loading = this.$loading({
               lock: true,
               text: '上传中，请稍候...',
               spinner: 'el-icon-loading',
               background: 'rgba(0, 0, 0, 0.7)'
            })

            this.request({
               url: '/api/common/upload/image/a',
               method: 'post',
               params: paramData,
               data: formData,
               headers: { repeatSubmit: !this.multiple }
            }).then(res => {
               loading.close()
               if (res.code === 200) {
               //   console.log('=====   ', res)
                  this.msgSuccess('上传成功')
                  this.queryParams.pageNum = 1
                  this.getFileList()
               }
            }).catch(() => {
               loading.close()
            })
         },
         imgSaveToUrl(event) {
            // 也可以用file
            //this.localFile = event.raw; // 或者 this.localFile=file.raw

            // 转换操作可以不放到这个函数里面，
            // 因为这个函数会被多次触发，上传时触发，上传成功也触发
            let reader = new FileReader()
            //reader.readAsDataURL(this.localFile); // 这里也可以直接写参数event.raw
            reader.readAsDataURL(event.raw)

            // 转换成功后的操作，reader.result即为转换后的DataURL ，
            // 它不需要自己定义，你可以console.integralLog(reader.result)看一下
            reader.onload = () => {
               // console.integralLog(reader.result)
            }

            /* 另外一种本地预览方法 */
            let URL = window.URL || window.webkitURL
            this.localImg = URL.createObjectURL(event.raw)
         },
         // 点击使用选中图片
         applyImages() {
            if (!this.checkPicList.length) {
               return this.msgWarning(`请先选择图片`)
            }
            if (!this.multiple && this.checkPicList.length > 1) {
               return this.msgWarning('最多只能选一张图片')
            }

            this.$emit('getImage', this.checkPicList)
         },
         // 选中图片
         checkImages(item) {
            let activeIndex = 0
            if (!item.isSelect) {
               this.$set(item, 'isSelect', true)
               this.checkPicList.push(item)
            } else {
               this.$set(item, 'isSelect', !item.isSelect)
               this.checkPicList.map((el, index) => {
                  if (el.id == item.id) {
                     activeIndex = index
                  }
               })
               this.checkPicList.splice(activeIndex, 1)
            }
            this.ids = this.checkPicList.map((item, i) => {
               return item.id
            })

            this.tableData.list.forEach((el, i) => {
               if (el.isSelect) {
                  this.checkPicList.forEach((el2, j) => {
                     if (el.id == el2.id) {
                        el.num = j + 1
                     }
                  })
               } else {
                  el.num = 0
               }
            })
         },
         // 删除图片
         deleteImages() {
            if (!this.checkPicList.length) {
               return this.msgWarning('请先选择图片');
            }

            this.$confirm(`确定删除此所选图片?`, '提示', {
               confirmButtonText: '确定',
               cancelButtonText: '取消',
               type: 'warning'
            }).then(() => {
               let idsParam = this.ids.join(',');
               return this.request({
                  url: '/api/common/attachment/delete/' + idsParam,
                  method: 'get',
               }).then(res => {
                  this.msgResponse(res)
                  if (res.code === 200) {
                     this.clearSelections();
                     this.getFileList();
                  }
               })
            }).catch(() => {
               this.clearSelections();
            })

         },
         // 移动分类点击
         handleSelClick(node) {
            if (this.ids.length) {
               let params = {
                  ids: this.ids.join(','),
                  cid: node.id
               }
               this.handlePicMove(params)
            } else {
               this.msgWarning('请先选择图片')
            }

            setTimeout(() => {
               this.$refs.moveSelect.blur()
            }, 50)
         },
         handlePicMove(param) {
            this.request({
               url: '/api/common/attachment/move',
               method: 'post',
               params: param
            }).then(res => {
               this.clearSelections();
               if (res.code === 200) {
                  this.getFileList();
               }
            }).catch(() => {
               this.clearSelections();
            })
         },
         clearSelections() {
            this.checkPicList = []
            this.ids = []
         },
         radioChange(val) {
            this.queryParams.pageNum = 1
            if (val === 'image') {
               this.queryParams.attType = 'jpg,jpeg,gif,png,bmp,PNG,JPG'
               this.getFileList()
            } else if (val === 'video') {
               this.queryParams.attType = 'video/mp4'
               this.getFileList()
            } else {
               this.queryParams.attType = 'audio/mpeg'
               this.getFileList()
            }
         }
      }

   }
</script>

<style lang="scss">
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }

   .demo::-webkit-scrollbar {
      display: none; /* Chrome Safari */
   }

   .demo {
      scrollbar-width: none; /* firefox */
      -ms-overflow-style: none; /* IE 10+ */
      overflow-x: hidden;
      overflow-y: auto;
   }

   .temp {
      height: 0;
      margin-bottom: 0;
      border: none;
      padding: 0;
   }

   .selectTreeClass {
      background: #d5e8fc;
   }

   .treeBox {
      width: 100%;
      height: 100%;
   }

   .upload-demo {
      display: inline-block !important;
      float: left;
   }

   .tree_w {
      padding: 20px 30px;
   }

   .custom-tree-node {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 13px;
      padding-right: 8px;
      color: #4386c6;
   }

   .custom-tree-node-label {
      display: block;
      width: 125px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
   }

   .el-ic {
      display: none;

      i,
      span {
         /*padding: 0 14px;*/
         font-size: 18px;
         font-weight: 600;
      }

      .svg-icon {
         color: #4386c6;
      }
   }

   /*.el-tree-node__content {
      height: 38px;
   }*/

   .el-tree-node__expand-icon {
      color: #428bca;
      /*padding: 10px 10px 0px 10px !important;*/
   }

   .el-tree-node__content:hover .el-ic {
      color: #428bca !important;
      display: inline-block;
   }

   .el-tree-node__content:hover {
      font-weight: bold;
   }

   .el-tree--highlight-current
   .el-tree-node.is-current
   > .el-tree-node__content
   :hover {
      .el-tree-node__expand-icon.is-leaf {
         color: transparent;
         cursor: default;
      }

      /*background-color: #3998d9;*/
      /*.custom-tree-node {
         font-weight: bold;
      }

      .el-tree-node__expand-icon {
         font-weight: bold;
      }*/
   }

   .trees-coadd {
      width: 100%;
      border-radius: 4px;
      overflow: hidden;
      position: relative;

      .scroll-hide {
         overflow-x: hidden;
         overflow-y: scroll;
         padding: 10px 0 10px 0;
         box-sizing: border-box;

         .trees {
            width: 100%;
         }
      }

      .scroll-hide::-webkit-scrollbar {
         display: none;
      }
   }

   .centers {
      display: flex;
      flex-wrap: wrap;
      /*max-height: 296px;*/
      overflow: auto;
   }

   .centers:after {
      content: "";
      width: 410px !important;
   }

   .gridPic {
      margin-right: 15px;
      margin-bottom: 10px;
      /*width: 110px;
      height: 110px;*/
      position: relative;
      cursor: pointer;

      img {
         width: 100%;
         height: 100%;
         display: block;
      }

      video {
         width: 100%;
         height: 100%;
         display: block;
      }

      .num_badge {
         position: absolute;
         bottom: 6px;
         right: 6px;
         display: inline-block;
         min-width: 20px;
         height: 20px;
         border-radius: 10px;
         background: #1890FF;
         font-size: 14px;
         text-align: center;
         color: #fff;
         line-height: 20px;
      }
   }

   .conter {
      width: 100%;
      height: 100%;

      .btnBox {
         width: 100%;
         padding: 0 13px 0px 7px;
         box-sizing: border-box;
         display: flex;
      }

      .imageList {
         /*padding-left: 15px;*/
         width: 100%;

         el-image {
            width: 100%;
            border: 2px solid #fff;
         }

         .on {
            border: 2px solid #1890FF;
         }
      }

      .el-image {
         width: 110px;
         height: 110px;
         cursor: pointer;
      }

      .imagesNo {
         width: 100%;
         display: flex;
         justify-content: center;
         flex-direction: column;
         align-items: center;
         margin: 65px 0;

         .imagesNo_sp {
            font-size: 14px;
            color: #dbdbdb;
            line-height: 3;
         }
      }
   }

   .relative {
      position: relative;
   }

   .abs_video {
      position: absolute;
      right: 20px;
      top: 0;
   }

</style>
