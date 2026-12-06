export { auth as middleware } from '@/lib/auth'

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|uploads|sitemap.xml|robots.txt|googlef7486451a8f622c2.html|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|xml|txt|html)$).*)'],
}
