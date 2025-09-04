import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get('code')
    // 如果提供了"next"参数，将在认证后重定向到该URL
    const next = searchParams.get('next') ?? '/dashboard'

    if (code) {
        const supabase = await createClient()
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (!error) {
            // 获取原始请求的协议和主机信息
            const forwardedProto = request.headers.get('x-forwarded-proto')
            const forwardedHost = request.headers.get('x-forwarded-host')
            const isLocalEnv = process.env.NODE_ENV === 'development'

            let redirectUrl: string

            if (isLocalEnv) {
                // 开发环境使用原始 origin
                redirectUrl = `${origin}${next}`
            } else if (forwardedHost && forwardedProto) {
                // 生产环境：使用 x-forwarded-* 头信息构建正确的 URL
                redirectUrl = `${forwardedProto}://${forwardedHost}${next}`
            } else if (forwardedHost) {
                // 备用方案：默认使用 https（适用于大多数生产环境）
                redirectUrl = `https://${forwardedHost}${next}`
            } else {
                // 最后备用方案：使用原始 origin
                redirectUrl = `${origin}${next}`
            }

            return NextResponse.redirect(redirectUrl)
        }
    }

    // 如果出错，构建正确的错误页面 URL
    const forwardedProto = request.headers.get('x-forwarded-proto')
    const forwardedHost = request.headers.get('x-forwarded-host')
    const isLocalEnv = process.env.NODE_ENV === 'development'

    let errorUrl: string
    if (isLocalEnv) {
        errorUrl = `${origin}/auth/auth-code-error`
    } else if (forwardedHost && forwardedProto) {
        errorUrl = `${forwardedProto}://${forwardedHost}/auth/auth-code-error`
    } else if (forwardedHost) {
        errorUrl = `https://${forwardedHost}/auth/auth-code-error`
    } else {
        errorUrl = `${origin}/auth/auth-code-error`
    }

    return NextResponse.redirect(errorUrl)
}