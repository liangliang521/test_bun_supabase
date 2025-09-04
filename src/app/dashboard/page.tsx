import { UserProfile } from '@/components/auth/user-profile'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">
            欢迎使用仪表板
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            您已成功登录！以下是您的用户信息：
          </p>
        </div>
        
        <UserProfile />
        
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            功能特性
          </h2>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              Google OAuth 登录
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              受保护的路由
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              用户会话管理
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              超时保护
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              响应式设计
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              错误处理
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}