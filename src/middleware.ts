import createMiddleware from 'next-intl/middleware'
import { locales, defaultLocale } from './i18n/request'
import { type NextRequest } from 'next/server'
import { updateSession } from './lib/supabase/middleware'

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'as-needed',
})

export async function middleware(request: NextRequest) {
  // Update Supabase session
  const response = await updateSession(request)

  // Apply i18n routing
  const intlResponse = intlMiddleware(request)

  // Merge headers from both middlewares
  intlResponse.headers.forEach((value, key) => {
    response.headers.set(key, value)
  })

  return response
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
