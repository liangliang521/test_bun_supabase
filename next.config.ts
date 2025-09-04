import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 启用 standalone 输出模式，用于 Docker 部署
  output: 'standalone',
  // 服务端外部包配置
  serverExternalPackages: ['@supabase/supabase-js']
};

export default nextConfig;
