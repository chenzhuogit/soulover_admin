<template>
   <div class="app-container">
      <div style="display: inline-block;font-size:18px;margin-bottom: 10px;">
         <el-page-header @back="prev" content="添加优惠券">
         </el-page-header>
      </div>

      <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="150px" size="small"
               style="font-weight: bold;margin-left: 0px;">
         <el-form-item label="优惠劵名称" prop="name">
            <el-input v-model="ruleForm.name" style="width: 350px" placeholder="请输入优惠券名称"></el-input>
         </el-form-item>
         <el-form-item label="优惠劵类型">
            <el-radio-group v-model="ruleForm.useType">
               <el-radio :label="1">通用券</el-radio>
               <el-radio :label="2">商品券</el-radio>
               <!--<el-radio :label="3">品类券</el-radio>-->
            </el-radio-group>
         </el-form-item>
         <el-form-item label="选择品类：" prop="primaryKey" v-if="ruleForm.useType === 3">
            <el-cascader v-model="ruleForm.primaryKey" :options="merCateList" :props="categoryProps" clearable
                         class="selWidth" :show-all-levels="true"/>
         </el-form-item>
         <el-form-item label="商品：" v-if="ruleForm.useType === 2" prop="checked">
            <div class="acea-row">
               <div v-if="ruleForm.checked.length" class="picture" v-for="(item, index) in ruleForm.checked" :key="index">
                  <img :src="item.image" style="object-fit: cover"/>
                  <span class="dels">
                  <i class="el-icon-delete el-icon-del" @click="handleRemove(index)" />
               </span>
               </div>
               <div class="upLoadPicBox" @click="showProductList">
                  <div class="upLoad">
                     <i class="el-icon-camera cameraIconfont"/>
                  </div>
               </div>
            </div>
         </el-form-item>
         <el-form-item label="优惠券面值" prop="money">
            <el-input-number size="medium" v-model="ruleForm.money" :min="1" label="描述文字"></el-input-number>
         </el-form-item>
         <el-form-item label="使用门槛">
            <el-radio-group v-model="threshold">
               <el-radio :label="false">无门槛</el-radio>
               <el-radio :label="true">有门槛</el-radio>
            </el-radio-group>
         </el-form-item>
         <el-form-item label="优惠券最低消费" prop="minPrice" v-if="threshold">
            <el-input-number v-model="ruleForm.minPrice" :min="1" label="描述文字"></el-input-number>
         </el-form-item>
         <el-form-item label="使用有效期">
            <el-radio-group v-model="ruleForm.isFixedTime">
               <el-radio :label="false">天数</el-radio>
               <el-radio :label="true">时间段</el-radio>
            </el-radio-group>
         </el-form-item>
         <el-form-item label="使用有效期限（天）" prop="day" v-if="!ruleForm.isFixedTime">
            <el-input-number size="medium" v-model="ruleForm.day" :min="0" :max="999" label="描述文字"></el-input-number>
         </el-form-item>
         <el-form-item label="使用有效期限" prop="resource" v-if="ruleForm.isFixedTime">
            <el-date-picker
               style="width: 550px"
               v-model="termTime"
               type="datetimerange"
               range-separator="至"
               value-format="yyyy-MM-dd HH:mm:ss"
               start-placeholder="开始日期"
               :picker-options="pickerOptions"
               end-placeholder="结束日期">
            </el-date-picker>
         </el-form-item>
         <el-form-item label="领取是否限时" prop="isForever">
            <el-radio-group v-model="ruleForm.isForever">
               <el-radio :label="true">限时</el-radio>
               <el-radio :label="false">不限时</el-radio>
            </el-radio-group>
         </el-form-item>
         <el-form-item label="领取时间" v-if="ruleForm.isForever">
            <el-date-picker
               style="width: 550px"
               v-model="isForeverTime"
               type="datetimerange"
               range-separator="至"
               value-format="yyyy-MM-dd HH:mm:ss"
               :picker-options="pickerOptions"
               start-placeholder="开始日期"
               end-placeholder="结束日期"
               @blur="handleTimestamp">
            </el-date-picker>
         </el-form-item>
         <el-form-item label="领取方式" prop="resource">
            <el-radio-group v-model="ruleForm.type">
               <el-radio :label="1">手动领取</el-radio>
               <el-radio :label="2">新人券</el-radio>
               <el-radio :label="3">赠送券</el-radio>
            </el-radio-group>
         </el-form-item>
         <el-form-item label="是否限量" prop="isLimited">
            <el-radio-group v-model="ruleForm.isLimited">
               <el-radio :label="true">限量</el-radio>
               <el-radio :label="false">不限量</el-radio>
            </el-radio-group>
         </el-form-item>
         <el-form-item label="发布数量" prop="total" v-if="ruleForm.isLimited">
            <el-input-number v-model="ruleForm.total" :min="1" label="排序"></el-input-number>
         </el-form-item>
         <el-form-item label="排序" prop="sort">
            <el-input-number size="medium" v-model="ruleForm.sort" :min="0" label="排序"></el-input-number>
         </el-form-item>
         <el-form-item label="状态" prop="status">
            <el-radio-group v-model="ruleForm.status">
               <el-radio :label="true">开启</el-radio>
               <el-radio :label="false">关闭</el-radio>
            </el-radio-group>
         </el-form-item>

         <el-form-item>
            <el-button size="mini" type="primary" @click="submitForm('ruleForm')" :loading="loading">立即创建
            </el-button>
         </el-form-item>
      </el-form>
   </div>
</template>

<script>
   import { Debounce } from '@/utils/validate';
   export default {
      name: 'couponCreate',
      data() {
         return {
            pickerOptions: {
               disabledDate(time) {
                  // return time.getTime() < new Date().setTime(new Date().getTime() - 3600 * 1000 * 24); //不限制未来时间
                  return time.getTime() < Date.now() - 8.64e7 || time.getTime() > Date.now() + 600 * 8.64e7; //限制未来时间
               }
            },
            loading: false,
            threshold: false,
            termTime: [],
            categoryProps: {
               children: 'subCategoryList',
               label: 'name',
               value: 'id',
               expandTrigger: 'hover',
               checkStrictly: false,
               emitPath: false,
            },
            merCateList: [], // 商品分类筛选
            ruleForm: {
               useType: 1,
               isFixedTime: false,
               name: '',
               money: 1,
               minPrice: 1,
               day: null,
               isForever: false,
               primaryKey: '',
               type: 1,
               isLimited: false,
               useStartTime: '', // 使用
               useEndTime: '', // 结束
               receiveStartTime: '', //领取
               receiveEndTime: '',
               sort: 0,
               total: 1,
               status: false,
               checked: []
            },
            isForeverTime: [],
            rules: {
               name: [
                  { required: true, message: '请输入优惠券名称', trigger: 'blur' }
               ],
               day: [
                  { required: true, message: '请输入使用有效期限（天）', trigger: 'blur' }
               ],
               money: [
                  { required: true, message: '请输入优惠券面值', trigger: 'blur' }
               ],
               primaryKey: [
                  { required: true, message: '请选择品类', trigger: 'change' }
               ],
               checked: [
                  { required: true, message: '请至少选择一个商品', trigger: 'change', type: 'array' }
               ],
               isForeverTime: [
                  { required: true, message: '请选择领取时间', trigger: 'change', type: 'array' }
               ],
               total: [
                  { required: true, message: '请输入发布数量', trigger: 'blur' }
               ],
               minPrice: [
                  { required: true, message: '请输入最低消费', trigger: 'blur' }
               ]
            }
         }
      },
      mounted() {
         this.getCategorySelect();
      },
      methods: {
         // 返回上一级
         prev() {
            this.$store.dispatch('tagsView/delView', this.$route)
            this.$router.back()
         },
         handleTimestamp() {

         },
         // 商品分类；
         getCategorySelect() {
            /*this.request({
               url: '/api/admin/category/list',
               method: 'get',
               params: {
                  classify: 1,
                  status: 1
               }
            }).then(res => {
               if (res.code === 200) {
                  this.merCateList = res.rows.map(item => {
                     return {
                        id: item.id,
                        name: item.name,
                        subCategoryList: item.subCategoryList
                     }
                  });
               }
            }).catch(() => { })*/
         },
         handleRemove(i) {
            if(this.ruleForm.checked.length) {
               this.ruleForm.checked.splice(i, 1)
            }
         },
         showProductList() {
            let that = this;
            this.$modalProductList(
               (productItems) => {
                  that.ruleForm.checked = productItems;
               },
               true,
               that.ruleForm.checked
            )
         },
         submitForm:Debounce(function (formName) {
            if ((this.ruleForm.isFixedTime && !this.termTime) || this.ruleForm.isFixedTime && !this.termTime.length) {
               this.$notify({ title: '提示', duration: 1800, message: '请选择使用有效期限', type: 'warning' })
               return
            }
            if ((this.ruleForm.isForever && !this.isForeverTime) || (this.ruleForm.isForever && !this.isForeverTime.length)) {
               this.$notify({ title: '提示', duration: 1800, message: '请选择请选择领取时间', type: 'warning' })
               return
            }
            if (this.ruleForm.useType === 2) {
               this.ruleForm.primaryKey = this.ruleForm.checked.map(item => {
                  return item.id
               }).join(',')
            }
            if (this.ruleForm.useType === 1) this.ruleForm.primaryKey = '';
            if (!this.threshold) this.ruleForm.minPrice = 0
            if (!this.ruleForm.isLimited) this.ruleForm.total = 0
            this.ruleForm.isFixedTime && this.termTime.length ? (this.ruleForm.useStartTime = this.termTime[0], this.ruleForm.day = null) : this.ruleForm.useStartTime = ''
            this.ruleForm.isFixedTime && this.termTime.length ? (this.ruleForm.useEndTime = this.termTime[1], this.ruleForm.day = null) : this.ruleForm.useEndTime = ''
            this.ruleForm.isForever && this.isForeverTime.length ? this.ruleForm.receiveStartTime = this.isForeverTime[0] : this.ruleForm.receiveStartTime = ''
            this.ruleForm.isForever && this.isForeverTime.length ? this.ruleForm.receiveEndTime = this.isForeverTime[1] : this.ruleForm.receiveEndTime = ''

            this.$refs[formName].validate((valid) => {
               if (valid) {
                  this.loading = true
                  this.$confirm(`确定保存?`, '提示', {
                     confirmButtonText: '确定',
                     cancelButtonText: '取消',
                     type: 'warning'
                  }).then(() => {
                     this.request({
                        url: '/api/admin/coupon/save',
                        method: 'post',
                        data: this.ruleForm
                     }).then(res => {
                        if (res.code === 200) {
                           this.$message({
                              message: '新增优惠券成功',
                              type: 'success',
                              duration: 1000,
                              onClose: () => {
                                 this.$router.push({
                                    path: '/marketing/coupon/couponCategory'
                                 })
                              }
                           })
                        } else {
                           this.loading = false
                           this.msgError(res.msg)
                        }
                     }).catch(() => {
                        this.loading = false
                     })
                  }).catch(() => {
                     this.loading = false
                  })
               } else {
                  this.loading = false
               }
            })

         })
      }
   }
</script>

<style lang="scss">
   .el-dialog__wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
   }

   .picture {
      width: 60px;
      height: 60px;
      border: 1px dotted rgba(0, 0, 0, 0.1);
      margin-right: 10px;
      position: relative;
      cursor: pointer;
      border-radius: 4px;

      img {
         width: 100%;
         height: 100%;
         border-radius: 4px;
      }
   }

   .dels {
      position: absolute;
      top: 0;
      left: 0;
      display: none;
   }

   .el-icon-del {
      font-size: 25px;
      color: #fff;
      cursor: pointer;
   }

   .picture:hover .dels {
      width: 100%;
      height: 100%;
      background: #000;
      opacity: 0.5;
      border-radius: 4px;
      display: flex; /* 设置容器为Flex布局 */
      justify-content: center; /* 水平居中对齐子项目 */
      align-items: center;
   }

   .selWidth {
       width: 300px !important;
   }
</style>
