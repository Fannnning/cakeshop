# cakeshop · 蛋糕店管理系统

前后端分离的蛋糕店管理练手项目：后端提供 REST 接口，前端用 Vue 2 做管理端页面。

## 技术栈

| 层 | 技术 |
| --- | --- |
| 前端 | Vue 2.6.14、Vue Router 3.5.5、Element UI 2.15.14、Vue CLI 5 |
| 后端 | Spring Boot 3.0.2、Java 17、MyBatis（mybatis-spring-boot-starter 3.0.3）、tk.mybatis mapper 4.1.5 |
| 数据库 | MySQL 8（mysql-connector-java 8.0.13） |

## 目录结构

```
cakeshop/
├── vue/                         前端工程
│   ├── public/                  静态资源与入口 HTML
│   └── src/
│       ├── assets/              图片与样式
│       ├── components/          通用组件
│       ├── router/              路由配置
│       └── views/
│           ├── managerLaout.vue 管理端布局
│           └── manager/         管理端页面（首页、Admin 等）
└── springboot/                  后端工程
    ├── pom.xml
    └── src/main/
        ├── java/com/example/springboot/
        │   ├── controller/      接口层
        │   ├── service/         业务层
        │   ├── dao/             数据访问层
        │   ├── entity/          实体类
        │   └── demos/web/       Spring 官方示例控制器
        └── resources/
            ├── application.properties  应用配置
            ├── mapper/                 MyBatis XML
            └── static/                 后端静态页
```

## 快速开始

### 1. 准备数据库

```sql
CREATE DATABASE cakeshop DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE cakeshop;

CREATE TABLE admin (
  id    INT AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(50),
  age   INT,
  sex   VARCHAR(10),
  phone BIGINT,
  role  VARCHAR(50)
);
```

### 2. 启动后端

环境要求：JDK 17、Maven 3.6+。

```bash
cd springboot
mvn spring-boot:run
```

服务端口 **9090**，接口示例：`GET http://localhost:9090/admin/alldata`。

### 3. 启动前端

环境要求：Node.js 14+。仓库不包含 `node_modules`，首次拉取后需要自行安装。

```bash
cd vue
npm install
npm run serve
```

访问 `http://localhost:8080/manager` 或 `http://localhost:8080/admin`。

## 配置说明

数据库连接在 `springboot/src/main/resources/application.properties` 中，需要按自己的环境修改：

```yaml
spring:
  datasource:
    username: root
    password: 你的数据库密码
    url: jdbc:mysql://localhost:3306/cakeshop
```

仓库里的密码是本地开发用的占位值，请勿直接用于生产环境；实际部署建议改用环境变量注入。

## 已知问题

- `application.properties` 目前写的是 YAML 语法（冒号 + 缩进），Spring Boot 按 `.properties` 解析会失败，建议重命名为 `application.yml`。
- `Admin.phone` 用的是 `Integer`，存不下 11 位手机号，应改为 `String` 或 `Long`。
- 前端路由里 `/manager` 和 `/admin` 两条记录的 `name` 都是 `manager`，重名会导致 `router.push({name:'manager'})` 只能命中第一条。

## 说明

`vue/node_modules/`、`springboot/target/`、IDE 配置目录均已通过 `.gitignore` 排除，克隆后按上面的步骤安装依赖即可。
