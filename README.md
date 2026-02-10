
# 跨端刷题小程序前端

这是一个基于Uni-app框架开发的跨端刷题小程序前端项目，支持H5、App和微信小程序等多端运行。

## 技术栈

- **Uni-app 3.x** - 跨平台应用框架
- **Vue 3** - 前端框架
- **Vuex** - 状态管理
- **SCSS** - CSS预处理器

## 项目结构

```
question-bank-frontend/
├── src/
│   ├── api/                    # API接口模块
│   │   ├── index.js            # API统一导出
│   │   ├── user.js             # 用户相关API
│   │   ├── question.js         # 题目相关API
│   │   └── answer.js           # 答题记录相关API
│   ├── components/             # 公共组件
│   ├── pages/                  # 页面
│   │   ├── login/              # 登录页
│   │   ├── register/           # 注册页
│   │   ├── index/              # 首页
│   │   ├── question/           # 题目相关页
│   │   │   ├── list.vue        # 题库列表
│   │   │   ├── practice.vue    # 答题练习
│   │   │   └── result.vue      # 答题结果
│   │   ├── profile/            # 个人中心
│   │   ├── statistics/         # 学习统计
│   │   └── history/            # 答题记录
│   ├── router/                 # 路由配置
│   ├── store/                  # Vuex状态管理
│   ├── utils/                  # 工具类
│   │   ├── config.js           # 配置文件
│   │   └── storage.js          # 存储工具
│   ├── App.vue                 # 应用入口
│   └── main.js                 # 主入口文件
├── static/                     # 静态资源
├── pages.json                  # 页面配置
├── manifest.json               # 应用配置
├── vite.config.js              # Vite配置
└── package.json
```

## 功能特性

### 用户模块
- [x] 用户注册
- [x] 用户登录
- [x] 个人信息管理

### 题目模块
- [x] 题库浏览
- [x] 按难度筛选
- [x] 按分类筛选
- [x] 随机刷题
- [x] 分类刷题

### 答题模块
- [x] 答题练习
- [x] 答案提交
- [x] 答题解析
- [x] 答题结果展示

### 统计模块
- [x] 总体统计
- [x] 各难度正确率
- [x] 答题历史记录

## 快速开始

### 环境要求

- Node.js 16+
- HBuilderX（推荐，用于Uni-app开发）
- 或使用命令行方式

### 安装依赖

```bash
npm install
```

### 运行项目

#### H5平台
```bash
npm run dev:h5
```

#### 微信小程序
```bash
npm run dev:mp-weixin
```

#### App平台
```bash
npm run dev:app-plus
```

### 构建项目

#### 构建H5
```bash
npm run build:h5
```

#### 构建微信小程序
```bash
npm run build:mp-weixin
```

#### 构建App
```bash
npm run build:app-plus
```

## API配置

编辑 `src/utils/config.js` 文件，修改API基础地址：

```javascript
const BASE_API_URL = 'http://localhost:8089'  // 开发环境
// 或
const BASE_API_URL = 'https://your-domain.com'  // 生产环境
```

## 页面说明

### 登录页 `/pages/login/index`
用户登录入口，支持用户名密码登录。

### 注册页 `/pages/register/index`
新用户注册，支持用户名、密码和昵称设置。

### 首页 `/pages/index/index`
展示用户信息、统计概览和快捷入口。

### 题库页 `/pages/question/list`
展示所有题目，支持按难度和分类筛选。

### 答题页 `/pages/question/practice`
答题练习界面，显示题目、选项和解析。

### 结果页 `/pages/question/result`
答题完成后展示正确率和详细统计。

### 个人中心 `/pages/profile/index`
用户个人信息和管理入口。

### 统计页 `/pages/statistics/index`
学习数据统计和分析。

### 答题记录 `/pages/history/index`
历史答题记录查询。

## 与后端对接

确保后端服务已启动，并修改 `src/utils/config.js` 中的API地址：

```javascript
const BASE_API_URL = 'http://localhost:8089'
```

后端项目地址：`/workspace/question-bank-backend/`

## License

MIT License
