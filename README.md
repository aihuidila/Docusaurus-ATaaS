# ATaaS Docusaurus 文档站

ATaaS AI 服务代理管理平台的产品文档站，基于 [Docusaurus](https://docusaurus.io/) 3.x 构建，采用紫色 AI 科技主题。

## 快速开始

```bash
# 1. 克隆项目
git clone git@github.com:aihuidila/Docusaurus-ATaaS.git
cd Docusaurus-ATaaS

# 2. 安装依赖
npm install

# 3. 启动开发服务器（局域网可访问）
npm start
```

浏览器访问 `http://localhost:3456` 或 `http://<本机IP>:3456` 即可查看。

## 常用命令

| 命令 | 说明 |
|------|------|
| `npm start` | 启动开发服务器（热更新，端口 3456，局域网可访问） |
| `npm run build` | 生产构建，生成 `build/` 目录 |
| `npm run serve` | 预览构建结果 |
| `npm run clear` | 清除 Docusaurus 缓存 |

## 项目结构

```
docs/
├── API参考/              # API 接口文档
│   └── AI模型接口/       # AI 模型接口（聊天/补全/嵌入/音频/图像等）
└── ATaaS使用指南/        # 产品使用指南
    └── 功能指南/
        └── 管理员指南/   # 渠道管理/用户管理/系统设置等
src/
├── css/custom.css        # 紫色主题自定义样式
├── components/           # 首页特性卡片组件
└── pages/                # 首页页面
```

## 部署

```bash
npm run build
```

将生成的 `build/` 目录部署到任意静态托管服务（Nginx、Vercel、GitHub Pages 等）。
