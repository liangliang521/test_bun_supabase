# 使用官方 Bun 镜像作为基础镜像
FROM oven/bun:latest AS base

# 设置工作目录
WORKDIR /app

# 复制 package.json 和 bun.lock 文件
COPY package.json bun.lockb* ./

# 安装依赖阶段
FROM base AS deps
# 安装生产依赖
RUN bun install --frozen-lockfile --production

# 构建阶段
FROM base AS builder
# 设置构建时的 Node.js 选项
ARG NODE_OPTIONS
ENV NODE_OPTIONS=${NODE_OPTIONS:-"--max-old-space-size=8192"}
# 复制所有源代码
COPY . .
# 安装所有依赖（包括开发依赖）
RUN bun install --frozen-lockfile
# 设置环境变量防止构建错误
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
# 为构建设置默认环境变量
ENV NEXT_PUBLIC_SUPABASE_URL=https://dipuigyihvslkvsytwcx.supabase.co
ENV NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpcHVpZ3lpaHZzbGt2c3l0d2N4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4Nzk2OTAsImV4cCI6MjA3MjQ1NTY5MH0.6t510xhEWTmw6_g2gXUIX24ezWACqdwKTVf7Rre2pLk
ENV NEXT_PUBLIC_SITE_URL=https://testsupabase.mycodes.work
# 构建应用
RUN bun run build

# 生产运行阶段
FROM node:20-alpine AS runner
# 设置环境变量
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# 创建 nextjs 用户
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# 复制必要的文件
COPY --from=builder /app/public ./public

# 设置正确的权限并复制应用文件
RUN mkdir .next
RUN chown nextjs:nodejs .next

# 从构建阶段复制构建产物
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# 切换到 nextjs 用户
USER nextjs

# 暴露端口
EXPOSE 3000

# 设置环境变量
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# 启动应用
CMD ["node", "server.js"]