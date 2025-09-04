#!/bin/bash

# Docker 构建和运行脚本

echo "🐳 开始构建 Docker 镜像..."

# 构建 Docker 镜像
docker build -t nextjs-supabase-auth .

if [ $? -eq 0 ]; then
    echo "✅ Docker 镜像构建成功！"
    echo ""
    echo "🚀 启动容器..."
    
    # 停止并删除已存在的容器
    docker stop nextjs-supabase-auth 2>/dev/null
    docker rm nextjs-supabase-auth 2>/dev/null
    
    # 运行新容器
    docker run -d \
        --name nextjs-supabase-auth \
        -p 3000:3000 \
        --env-file .env.local \
        nextjs-supabase-auth
    
    if [ $? -eq 0 ]; then
        echo "✅ 容器启动成功！"
        echo "🌐 应用运行在: https://testsupabase.mycodes.work"
        echo ""
        echo "📋 有用的命令:"
        echo "  查看日志: docker logs nextjs-supabase-auth"
        echo "  停止容器: docker stop nextjs-supabase-auth"
        echo "  重启容器: docker restart nextjs-supabase-auth"
        echo "  删除容器: docker rm nextjs-supabase-auth"
        echo "  删除镜像: docker rmi nextjs-supabase-auth"
    else
        echo "❌ 容器启动失败！"
        exit 1
    fi
else
    echo "❌ Docker 镜像构建失败！"
    exit 1
fi