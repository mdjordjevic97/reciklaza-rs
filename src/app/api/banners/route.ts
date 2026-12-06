import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const position = searchParams.get('position')

  const where: Record<string, unknown> = { isActive: true }
  if (position) where.position = position

  const banners = await prisma.adBanner.findMany({ where, orderBy: { createdAt: 'desc' } })
  return NextResponse.json(banners)
}
