import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const rows = await prisma.listing.findMany({
    where: { status: 'ACTIVE' },
    select: { municipality: true },
    distinct: ['municipality'],
    orderBy: { municipality: 'asc' },
  })
  return NextResponse.json(rows.map(r => r.municipality))
}
