import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
    server: {
        // 服务端环境变量
    },
    client: {
        NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
        NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
        NEXT_PUBLIC_SITE_URL: z.string().url(),
    },
    runtimeEnv: {
        NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://dipuigyihvslkvsytwcx.supabase.co',
        NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRpcHVpZ3lpaHZzbGt2c3l0d2N4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4Nzk2OTAsImV4cCI6MjA3MjQ1NTY5MH0.6t510xhEWTmw6_g2gXUIX24ezWACqdwKTVf7Rre2pLk',
        NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://testsupabase.mycodes.work',
    },
});