import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            Next.js + Supabase
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            使用 Google OAuth 的简化认证示例
          </p>
          
          <div className="space-y-4">
            <Link
              href="/login"
              className="block w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              前往登录
            </Link>
            
            <Link
              href="/dashboard"
              className="block w-full px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors duration-200"
            >
              前往仪表板
            </Link>
          </div>
          
          <div className="mt-8 text-sm text-gray-500">
            <p>✅ Google OAuth 登录</p>
            <p>✅ 受保护的路由</p>
            <p>✅ 用户会话管理</p>
            <p>✅ 现代技术栈</p>
          </div>
        </div>
      </div>
    </div>
  );
}
