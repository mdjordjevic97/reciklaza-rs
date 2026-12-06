import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.isAdmin) return NextResponse.json({ error: 'Zabranjen pristup.' }, { status: 403 })

  try {
    const formData = await request.formData()
    const file = formData.get('image') as File
    if (!file) return NextResponse.json({ error: 'Niste dodali sliku.' }, { status: 400 })

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: 'Dozvoljeni formati: JPG, PNG, WEBP, GIF.' }, { status: 400 })
    }
    if (file.size > 2 * 1024 * 1024) {
      return NextResponse.json({ error: 'Maksimalna veličina slike je 2MB.' }, { status: 400 })
    }

    const uploadDir = join(process.cwd(), 'public', 'uploads', 'banners')
    await mkdir(uploadDir, { recursive: true })

    const ext = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const filePath = join(uploadDir, fileName)
    const buffer = Buffer.from(await file.arrayBuffer())
    await writeFile(filePath, buffer)

    return NextResponse.json({ imageUrl: `/uploads/banners/${fileName}` }, { status: 201 })
  } catch (error) {
    console.error('Banner upload error:', error)
    return NextResponse.json({ error: 'Greška pri uploadu.' }, { status: 500 })
  }
}
