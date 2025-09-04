# Next.js + Supabase Google OAuth 项目

这是一个使用 Next.js 15、Supabase 和 Google OAuth 的简化认证项目，采用现代技术栈构建。

## 🚀 技术栈

- **前端框架**: Next.js 15 + App Router
- **包管理器**: Bun
- **CSS框架**: Tailwind CSS 4.0
- **认证**: Supabase Auth (Google OAuth)
- **类型安全**: TypeScript + Zod
- **环境配置**: @t3-oss/env-nextjs

## ✨ 功能特性

- ✅ Google OAuth 登录
- ✅ 受保护的路由
- ✅ 用户会话管理
- ✅ 超时保护 (解决阻塞问题)
- ✅ 响应式设计
- ✅ 错误处理
- ✅ 类型安全的环境变量

## 🛠️ 快速开始

### 1. 安装依赖

```bash
bun install
```

### 2. 环境配置

复制环境变量模板：

```bash
cp .env.example .env.local
```

在 `.env.local` 中填入您的 Supabase 配置：

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_SITE_URL=https://testsupabase.mycodes.work
```

### 3. Supabase 配置

1. 在 [Supabase](https://supabase.com) 创建新项目
2. 在项目设置中获取 `Project URL` 和 `anon public` 密钥
3. 在认证设置中启用 Google OAuth 提供商
4. 配置 Google OAuth 应用并获取客户端 ID 和密钥
5. 在 Supabase 认证设置中添加重定向 URL：`https://testsupabase.mycodes.work/auth/callback`

### 4. 运行项目

```bash
bun dev
```

打开 [https://testsupabase.mycodes.work](https://testsupabase.mycodes.work) 查看项目。

## 📁 项目结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── auth/
│   │   ├── callback/       # 认证回调处理
│   │   └── auth-code-error/ # 认证错误页面
│   ├── dashboard/          # 受保护的仪表板页面
│   ├── login/             # 登录页面
│   └── page.tsx           # 首页
├── components/            # React 组件
│   └── auth/
│       ├── google-sign-in-button.tsx
│       └── user-profile.tsx
├── lib/                   # 库文件
│   └── supabase/
│       ├── client.ts      # 客户端 Supabase 实例
│       └── server.ts      # 服务端 Supabase 实例
├── env.ts                 # 类型安全的环境变量
└── middleware.ts          # Next.js 中间件（路由保护）
```

## 🔐 认证流程

1. 用户点击 "使用 Google 登录"
2. 重定向到 Google OAuth 授权页面
3. 用户授权后重定向回 `/auth/callback`
4. 验证授权码并创建用户会话
5. 重定向到受保护的仪表板页面

## 🛡️ 路由保护

- 未登录用户访问 `/dashboard` 会重定向到 `/login`
- 已登录用户访问 `/login` 会重定向到 `/dashboard`
- 中间件自动处理会话刷新，防止阻塞问题

## 📦 主要依赖

```json
{
  "@supabase/supabase-js": "^2.57.0",
  "@supabase/ssr": "^0.7.0",
  "@t3-oss/env-nextjs": "^0.13.8",
  "next": "15.2.1",
  "react": "19.1.1",
  "tailwindcss": "4.1.12",
  "typescript": "5.9.2",
  "zod": "4.1.5"
}
```

## 🚨 注意事项

1. 确保在 Supabase 项目中正确配置 Google OAuth
2. 生产环境中请更新 `NEXT_PUBLIC_SITE_URL` 为您的域名
3. 保护好您的环境变量，不要提交到版本控制

## 📝 开发指南

- 使用 `bun dev` 启动开发服务器
- 所有环境变量都通过 Zod 进行类型验证
- 组件使用 TypeScript 确保类型安全
- 遵循 Next.js 13+ App Router 约定

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License