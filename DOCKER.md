# Docker 部署说明

## 🐳 Docker 文件说明

项目现在支持 Docker 容器化部署，包含以下文件：

### 核心文件
- `Dockerfile` - Docker 镜像构建配置
- `docker-compose.yml` - Docker Compose 配置
- `.dockerignore` - Docker 构建忽略文件
- `.env.production.example` - 生产环境变量模板

## 🚀 快速部署

### 方式一：Docker Compose（推荐）

```bash
# 1. 配置环境变量
cp .env.local .env.production
# 编辑 .env.production 填入生产环境配置

# 2. 启动服务
docker-compose up -d

# 3. 查看日志
docker-compose logs -f
```

### 方式二：直接使用 Docker

```bash
# 1. 构建镜像
docker build -t nextjs-supabase-auth .

# 2. 运行容器
docker run -d \
  --name nextjs-supabase-auth \
  -p 3000:3000 \
  --env-file .env.local \
  nextjs-supabase-auth

# 3. 查看日志
docker logs nextjs-supabase-auth
```

## 📋 常用命令

```bash
# 查看运行中的容器
docker ps

# 查看容器日志
docker logs nextjs-supabase-auth

# 停止容器
docker stop nextjs-supabase-auth

# 重启容器
docker restart nextjs-supabase-auth

# 删除容器
docker rm nextjs-supabase-auth

# 删除镜像
docker rmi nextjs-supabase-auth
```

## 🔧 环境配置

### 生产环境变量
在生产环境中，请确保设置正确的环境变量：

```env
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key

# 网站配置
NEXT_PUBLIC_SITE_URL=https://testsupabase.mycodes.work

# Node.js 配置
NODE_ENV=production
NEXT_TELEMETRY_DISABLED=1
```

## 🏗️ Docker 构建优化

### 多阶段构建
- **base**: 基础环境设置
- **builder**: 编译构建阶段（使用 Bun）
- **runner**: 生产运行阶段（使用 Node.js 18）

### 优化特性
- ✅ 使用 Alpine Linux 减小镜像体积
- ✅ 多阶段构建优化构建时间
- ✅ 非 root 用户运行增强安全性
- ✅ 合理的层缓存利用
- ✅ 生产优化的 Next.js standalone 输出

## 🛠️ 故障排除

### 常见问题

1. **环境变量问题**
   ```bash
   # 检查环境变量是否正确加载
   docker exec nextjs-supabase-auth env | grep NEXT_PUBLIC
   ```

2. **端口冲突**
   ```bash
   # 使用不同端口运行
   docker run -p 3001:3000 nextjs-supabase-auth
   ```

3. **构建失败**
   ```bash
   # 清理 Docker 缓存重新构建
   docker system prune
   docker build --no-cache -t nextjs-supabase-auth .
   ```

## 📊 性能监控

```bash
# 查看容器资源使用情况
docker stats nextjs-supabase-auth

# 查看容器详细信息
docker inspect nextjs-supabase-auth
```

## 🔒 安全注意事项

1. **不要在镜像中包含敏感信息**
2. **使用环境变量传递配置**
3. **定期更新基础镜像**
4. **使用非 root 用户运行**
5. **限制容器资源使用**

## 📝 部署清单

- [ ] 配置生产环境变量
- [ ] 设置 Supabase 项目
- [ ] 配置 Google OAuth
- [ ] 更新回调 URL
- [ ] 测试容器运行
- [ ] 设置反向代理（如需要）
- [ ] 配置 SSL 证书（生产环境）