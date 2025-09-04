'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/client'
import type { User } from '@supabase/supabase-js'

export function UserProfile() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [supabase.auth])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    // 退出登录后跳转到登录页面
    router.push('/login')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
      <div className="flex items-center space-x-4">
        {user.user_metadata?.avatar_url && (
          <Image
            src={user.user_metadata.avatar_url}
            alt="用户头像"
            width={64}
            height={64}
            className="rounded-full"
          />
        )}
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-gray-900">
            {user.user_metadata?.full_name || user.email}
          </h2>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>
      
      <div className="mt-6 space-y-3">
        <div className="text-sm text-gray-500">
          <p><span className="font-medium">用户 ID:</span> {user.id}</p>
          <p><span className="font-medium">最后登录:</span> {new Date(user.last_sign_in_at || '').toLocaleString()}</p>
          <p><span className="font-medium">创建时间:</span> {new Date(user.created_at).toLocaleString()}</p>
        </div>
        
        <button
          onClick={handleSignOut}
          className="w-full mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
        >
          退出登录
        </button>
      </div>
    </div>
  )
}