import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

async function checkAdmin() {
  const session = await auth()
  if (!session?.user?.isAdmin) return null
  return session
}

export async function GET() {
  if (!await checkAdmin()) return NextResponse.json({ error: 'Zabranjen pristup.' }, { status: 403 })
  const banners = await prisma.adBanner.findMany({ orderBy: { createdAt: 'desc' } })
  return NextResponse.json(banners)
}

export async function POST(request: Request) {
  if (!await checkAdmin()) return NextResponse.json({ error: 'Zabranjen pristup.' }, { status: 403 })

  try {
    const body = await request.json()
    if (!body.position || !body.imageUrl || !body.linkUrl) {
      return NextResponse.json({ error: 'Pozicija, slika i link su obavezni.' }, { status: 400 })
    }

    const banner = await prisma.adBanner.create({
      data: {
        position: body.position,
        imageUrl: body.imageUrl,
        linkUrl: body.linkUrl,
        altText: body.altText || null,
        isActive: body.isActive ?? true,
      },
    })
    return NextResponse.json(banner, { status: 201 })
  } catch (error) {
    console.error('Create banner error:', error)
    return NextResponse.json({ error: 'Greška pri kreiranju banera.' }, { status: 500 })
  }
}
