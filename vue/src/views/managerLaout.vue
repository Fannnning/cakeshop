<template>
  <div>
    <el-container style="height: 500px; ">
      <el-aside style="background-color: rgba(149,109,208,0.71);overflow: hidden;min-height: 700vh;width: 270px;height: 1000px">
        <div style="height: 80px;display: flex;justify-content: center;align-items: center">
          <img src="@/assets/logo.jpg" alt="" style="width: 30%">
          <span>蛋糕点管理系统</span>
        </div>
        <el-menu class="el-menu" :default-active="$route.path" router >
          <el-submenu index="1">
            <template slot="title"><i class="el-icon-user" style="color: white"></i>系统首页</template>
            <el-menu-item index="/manager">系统首页</el-menu-item>
          </el-submenu>
          <el-submenu index="2">
            <template slot="title"><i class="el-icon-user" style="color: white"></i>用户管理</template>
            <el-menu-item index="/admin">管理员</el-menu-item>
            <el-menu-item index="1-2">普通用户</el-menu-item>
          </el-submenu>
          <el-submenu index="3">
            <template slot="title"><i class="el-icon-menu" style="color: white"></i>商品信息管理</template>
            <el-menu-item index="2-1">商品类型</el-menu-item>
            <el-menu-item index="2-2">商品信息</el-menu-item>
          </el-submenu>
          <el-submenu index="4">
            <template slot="title"><i class="el-icon-s-order" style="color: white"></i>订单管理</template>
            <el-menu-item index="3-1">已处理订单</el-menu-item>
            <el-menu-item index="3-2">未处理订单</el-menu-item>
          </el-submenu>
          <el-submenu index="5">
            <template slot="title"><i class="el-icon-finished" style="color: white"></i>库存管理</template>
            <el-menu-item index="4-1">订单库存</el-menu-item>
            <el-menu-item index="4-2">原料库存</el-menu-item>
          </el-submenu>
          <el-submenu index="6">
            <template slot="title"><i class="el-icon-coffee-cup"style="color: white"></i>供应商管理</template>
            <el-menu-item index="5-1">供应商信息</el-menu-item>
          </el-submenu>
          <el-submenu index="6">
            <template slot="title"><i class="el-icon-edit" style="color: white"></i>评论管理</template>

          </el-submenu>
        </el-menu>
      </el-aside>

      <!--      右侧-->
      <el-container class="right-container">
        <!--        顶部菜单栏-->
        <el-header class="top-header">
          <img src="@/assets/avtar.jpeg" alt="" style="width: 40px;border-radius: 50%;margin-right: 10px;">
          <span style="color: #4c5a73;font-weight: bold;font-size: 14px;margin-right: 20px">欢迎，您</span>
          <el-dropdown>
            <i class="el-icon-setting" style="margin-right: 15px"></i>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>个人中心</el-dropdown-item>
              <el-dropdown-item>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>

        </el-header>
        <!--表单-->
        <el-main >
          <router-view/>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script>
export default {
  data() {
    const item = {
      date: '2016-05-02',
      name: '王小虎',
      address: '上海市普陀区金沙江路 1518 弄'
    };
    return {
      tableData: Array(20).fill(item)
    }
  }
};
</script>
