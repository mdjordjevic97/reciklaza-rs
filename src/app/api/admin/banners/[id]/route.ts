import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

async function checkAdmin() {
  const session = await auth()
  if (!session?.user?.isAdmin) return null
  return session
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await checkAdmin()) return NextResponse.json({ error: 'Zabranjen pristup.' }, { status: 403 })
  const { id } = await params

  try {
    const body = await request.json()
    const banner = await prisma.adBanner.update({
      where: { id },
      data: {
        position: body.position ?? undefined,
        imageUrl: body.imageUrl ?? undefined,
        linkUrl: body.linkUrl ?? undefined,
        altText: body.altText !== undefined ? body.altText : undefined,
        isActive: body.isActive ?? undefined,
      },
    })
    return NextResponse.json(banner)
  } catch (error) {
    console.error('Update banner error:', error)
    return NextResponse.json({ error: 'Greška pri ažuriranju banera.' }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!await checkAdmin()) return NextResponse.json({ error: 'Zabranjen pristup.' }, { status: 403 })
  const { id } = await params
  await prisma.adBanner.delete({ where: { id } })
  return NextResponse.json({ success: true })
}
