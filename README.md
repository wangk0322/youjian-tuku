# 有间图库

基于 **uni-app**（**Vue 3**）的壁纸图库类客户端，支持 **微信小程序**、**App（5+）**、**H5** 等多端。数据通过 HTTP 请求对接远程壁纸业务接口，提供推荐、分类浏览、预览、搜索、公告与用户中心等能力。

## 微信小程序码

![有间图库小程序码](static/images/miniprogram-code.png)

## 技术栈

- [uni-app](https://uniapp.dcloud.net.cn/) + Vue 3
- 样式：SCSS（公共样式见 `commons/style/common-style.scss`）
- UI 组件：`uni_modules` 下的 uni-ui、uv-ui 等（如图标、搜索栏、加载更多、评分、弹层等）

## 主要功能

| 模块 | 说明 |
|------|------|
| 推荐 | 首页轮播、公告滚动、每日推荐、主题入口等 |
| 分类 | Tab「分类」：分类列表与壁纸列表（`classlist`） |
| 预览 | 壁纸详情、评分、下载记录等 |
| 搜索 | 关键词搜索壁纸 |
| 公告 | 公告列表与详情 |
| 我的 | 用户信息、下载/评分统计、客服（小程序为客服会话，其它端为电话） |

底部 Tab：**推荐** / **分类** / **我的**。

## 项目结构（简要）

```
有间图库/
├── api/                 # 业务接口封装
├── commons/             # 公共样式与工具（含 replace-brand 文案处理）
├── components/          # 自定义组件（导航栏、标题、主题项等）
├── pages/               # 页面
├── static/              # 静态资源
├── utils/               # 请求封装、系统信息等
├── uni_modules/         # uni-app 插件市场组件
├── App.vue
├── main.js
├── manifest.json        # 应用与各端配置
└── pages.json           # 页面路由与 TabBar
```

## 开发与运行

1. 使用 **HBuilderX**（推荐）打开本项目根目录。
2. 在菜单中选择运行到浏览器、微信开发者工具、手机模拟器等目标平台。
3. 微信小程序：需在 `manifest.json` → `mp-weixin` 中配置你的 **小程序 AppID**；并在微信开发者工具中导入 `unpackage/dist/dev/mp-weixin`（以实际编译输出目录为准）。

> 项目根目录无独立 `package.json`，依赖以 HBuilderX / uni-app 工程方式管理；`uni_modules` 已包含当前使用的 UI 依赖。

## 接口与配置

- **请求封装**：`utils/request.js`  
  - 配置 **接口根地址** `baseUrl`  
  - 请求头中的 **`access-key`** 与后端约定一致方可正常访问
- **接口方法**：`api/api.js`（轮播、随机推荐、分类、列表、详情、搜索、公告、用户、评分、下载上报等）

小程序端已在 `manifest.json` 中设置 `urlCheck: false`（便于开发联调）；正式环境请按微信平台与业务安全要求评估域名白名单与校验策略。

## H5 说明

`manifest.json` 中 H5 路由 `base` 为 `/youjianWall/`，部署到服务器时需将该路径配置为站点子路径或按需修改为 `/`。开发服务器默认开启 **HTTPS**（`devServer.https`）。

## 其它说明
- `pages.json` 中 `globalStyle.navigationBarTitleText` 建议配置为「有间图库」，与产品名称一致。

## 版本信息

当前 `manifest.json` 中：`versionName` 为 **1.0.0**，`versionCode` 为 **100**。

---

如有后端或密钥变更，请同步修改 `utils/request.js` 与小程序 / App 合法域名配置。
