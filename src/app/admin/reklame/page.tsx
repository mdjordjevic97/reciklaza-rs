'use client'

import { useEffect, useState, useRef } from 'react'
import { Plus, Trash2, Eye, EyeOff, Upload, ExternalLink } from 'lucide-react'
import Button from '@/components/ui/Button'
import Spinner from '@/components/ui/Spinner'

type Banner = {
  id: string
  position: string
  imageUrl: string
  linkUrl: string
  altText: string | null
  isActive: boolean
  createdAt: string
}

const POSITIONS = [
  { value: 'TOP', label: 'Vrh stranice (ispod header-a)', hint: 'Preporučena širina: 728×90 ili full-width' },
  { value: 'BOTTOM', label: 'Dno stranice (iznad footer-a)', hint: 'Preporučena širina: 728×90 ili full-width' },
  { value: 'LEFT', label: 'Leva strana (oglasi, 2xl+)', hint: 'Preporučena veličina: 160×600' },
  { value: 'RIGHT', label: 'Desna strana (oglasi, 2xl+)', hint: 'Preporučena veličina: 160×600' },
]

const emptyForm = { position: 'TOP', imageUrl: '', linkUrl: '', altText: '', isActive: true }

export default function ReklamePage() {
  const [banners, setBanners] = useState<Banner[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const load = () => {
    fetch('/api/admin/banners')
      .then(r => r.json())
      .then(data => { setBanners(data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    const fd = new FormData()
    fd.append('image', file)
    const res = await fetch('/api/admin/banners/upload', { method: 'POST', body: fd })
    const data = await res.json()
    setUploading(false)
    if (data.imageUrl) setForm(f => ({ ...f, imageUrl: data.imageUrl }))
    else setError(data.error || 'Greška pri uploadu.')
  }

  const handleSave = async () => {
    if (!form.imageUrl || !form.linkUrl) { setError('Slika i link su obavezni.'); return }
    setSaving(true)
    setError('')
    const url = editId ? `/api/admin/banners/${editId}` : '/api/admin/banners'
    const method = editId ? 'PUT' : 'POST'
    const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
    const data = await res.json()
    setSaving(false)
    if (!res.ok) { setError(data.error || 'Greška.'); return }
    setShowForm(false)
    setEditId(null)
    setForm(emptyForm)
    load()
  }

  const handleToggle = async (id: string, isActive: boolean) => {
    await fetch(`/api/admin/banners/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !isActive }),
    })
    load()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Obrisati ovaj baner?')) return
    await fetch(`/api/admin/banners/${id}`, { method: 'DELETE' })
    load()
  }

  const startEdit = (b: Banner) => {
    setForm({ position: b.position, imageUrl: b.imageUrl, linkUrl: b.linkUrl, altText: b.altText || '', isActive: b.isActive })
    setEditId(b.id)
    setShowForm(true)
    setError('')
  }

  const grouped = POSITIONS.map(p => ({
    ...p,
    banners: banners.filter(b => b.position === p.value),
  }))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reklame</h1>
          <p className="text-sm text-gray-500 mt-1">Upravljajte reklamnim banerimana sajtu</p>
        </div>
        <Button onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); setError('') }}>
          <Plus size={16} className="mr-1.5" /> Novi baner
        </Button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">{editId ? 'Izmeni baner' : 'Novi baner'}</h2>
          {error && <p className="text-sm text-red-600 mb-3">{error}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pozicija</label>
              <select
                value={form.position}
                onChange={e => setForm(f => ({ ...f, position: e.target.value }))}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {POSITIONS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
              <p className="text-xs text-gray-400 mt-1">{POSITIONS.find(p => p.value === form.position)?.hint}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">URL (klik na baner vodi na)</label>
              <input
                type="url"
                value={form.linkUrl}
                onChange={e => setForm(f => ({ ...f, linkUrl: e.target.value }))}
                placeholder="https://..."
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Slika banera</label>
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))}
                  placeholder="/uploads/banners/..."
                  className="flex-1 border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  {uploading ? <Spinner size={14} /> : <Upload size={14} />}
                  Upload
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              </div>
              {form.imageUrl && (
                <img src={form.imageUrl} alt="Preview" className="mt-2 max-h-20 rounded-lg border border-gray-200 object-contain" />
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Alt tekst (opciono)</label>
              <input
                type="text"
                value={form.altText}
                onChange={e => setForm(f => ({ ...f, altText: e.target.value }))}
                placeholder="Kratak opis slike"
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))}
                className="w-4 h-4 rounded text-primary-600"
              />
              Aktivan odmah
            </label>
            <div className="ml-auto flex gap-2">
              <Button variant="outline" onClick={() => { setShowForm(false); setEditId(null); setError('') }}>
                Otkaži
              </Button>
              <Button onClick={handleSave} disabled={saving}>
                {saving ? <Spinner size={14} /> : null} Sačuvaj
              </Button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-16"><Spinner size={32} /></div>
      ) : (
        <div className="space-y-8">
          {grouped.map(group => (
            <div key={group.value}>
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                {group.label}
                <span className="ml-2 text-xs font-normal text-gray-400 normal-case">{group.hint}</span>
              </h2>
              {group.banners.length === 0 ? (
                <p className="text-sm text-gray-400 bg-white rounded-xl border border-dashed border-gray-200 p-4">
                  Nema banera na ovoj poziciji.
                </p>
              ) : (
                <div className="space-y-3">
                  {group.banners.map(b => (
                    <div key={b.id} className={`bg-white rounded-xl border p-4 flex items-center gap-4 ${b.isActive ? 'border-gray-200' : 'border-gray-100 opacity-60'}`}>
                      <img src={b.imageUrl} alt={b.altText || ''} className="h-14 w-40 object-cover rounded-lg border border-gray-100 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${b.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                            {b.isActive ? 'Aktivan' : 'Neaktivan'}
                          </span>
                        </div>
                        <a href={b.linkUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-primary-600 flex items-center gap-1 truncate">
                          <ExternalLink size={12} />
                          {b.linkUrl}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleToggle(b.id, b.isActive)}
                          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-500"
                          title={b.isActive ? 'Deaktiviraj' : 'Aktiviraj'}
                        >
                          {b.isActive ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                        <button
                          onClick={() => startEdit(b)}
                          className="text-xs px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          Izmeni
                        </button>
                        <button
                          onClick={() => handleDelete(b.id)}
                          className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
