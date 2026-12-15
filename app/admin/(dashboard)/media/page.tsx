'use client'

import { useEffect, useRef, useState } from 'react'
import { Copy, Check, FolderOpen, RefreshCw, Trash2, Upload } from 'lucide-react'
import { ConfirmDialog } from '@/components/admin/confirm-dialog'

type MediaAsset = {
  id: number
  filename: string
  url: string
  folder: string
  alt_text: string
  mime_type: string
  size_bytes: number
  uploaded_by: string
  created_at: string
}

const FOLDERS = ['all', 'products', 'factory', 'showroom', 'logistics', 'general']

export default function AdminMediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([])
  const [folderFilter, setFolderFilter] = useState('all')
  const [uploadFolder, setUploadFolder] = useState('general')
  const [altText, setAltText] = useState('')
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [copiedId, setCopiedId] = useState<number | null>(null)
  const [replaceId, setReplaceId] = useState<number | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<MediaAsset | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const replaceInputRef = useRef<HTMLInputElement>(null)

  async function loadMedia() {
    const res = await fetch('/api/admin/media')
    const data = await res.json()
    if (res.ok) setAssets(data.assets)
  }

  useEffect(() => {
    loadMedia()
  }, [])

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>, targetReplaceId?: number | null) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('folder', uploadFolder)
      fd.append('alt_text', altText || file.name)
      if (targetReplaceId) fd.append('replace_id', String(targetReplaceId))

      const res = await fetch('/api/admin/media', { method: 'POST', body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Upload failed')
      setAltText('')
      setReplaceId(null)
      await loadMedia()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    const res = await fetch(`/api/admin/media?id=${deleteTarget.id}`, { method: 'DELETE' })
    setDeleteTarget(null)
    if (res.ok) await loadMedia()
  }

  function copyUrl(asset: MediaAsset) {
    navigator.clipboard.writeText(asset.url)
    setCopiedId(asset.id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  const visibleAssets = folderFilter === 'all' ? assets : assets.filter((a) => a.folder === folderFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card p-5">
        <div>
          <h2 className="font-display text-xl font-bold">Media Library</h2>
          <p className="text-sm text-muted-foreground">
            Upload, organize, replace, and manage images used across VolumenCocomo Apparel Inc.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value)}
            className="rounded-md border bg-background px-3 py-2 text-sm"
            aria-label="Upload folder"
          >
            {FOLDERS.filter((f) => f !== 'all').map((f) => (
              <option key={f} value={f}>
                Folder: {f}
              </option>
            ))}
          </select>
          <input
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Alt text (optional)"
            className="rounded-md border bg-background px-3 py-2 text-sm"
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => handleUpload(e, null)}
            className="hidden"
          />
          <input
            ref={replaceInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => handleUpload(e, replaceId)}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            <Upload className="size-4" />
            {uploading ? 'Uploading...' : 'Upload Image'}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Folder Tabs */}
      <div className="flex flex-wrap gap-2">
        {FOLDERS.map((folder) => (
          <button
            key={folder}
            type="button"
            onClick={() => setFolderFilter(folder)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors ${
              folderFilter === folder
                ? 'border-primary bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:text-foreground'
            }`}
          >
            <FolderOpen className="size-3.5" />
            {folder}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {visibleAssets.map((asset) => (
          <div key={asset.id} className="overflow-hidden rounded-xl border bg-card">
            <div className="relative aspect-[4/3] bg-muted">
              <img src={asset.url} alt={asset.alt_text || asset.filename} className="h-full w-full object-cover" />
              <span className="absolute top-2 left-2 rounded bg-foreground/75 px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                {asset.folder}
              </span>
            </div>
            <div className="p-3.5">
              <p className="truncate text-sm font-semibold text-foreground" title={asset.filename}>
                {asset.filename}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {Math.max(1, Math.round(asset.size_bytes / 1024))} KB · {asset.uploaded_by}
              </p>
              <div className="mt-3 flex items-center justify-between gap-1.5">
                <button
                  type="button"
                  onClick={() => copyUrl(asset)}
                  className="inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-medium hover:bg-secondary"
                >
                  {copiedId === asset.id ? <Check className="size-3 text-emerald-600" /> : <Copy className="size-3" />}
                  {copiedId === asset.id ? 'Copied' : 'URL'}
                </button>
                <div className="flex gap-1">
                  <button
                    type="button"
                    title="Replace image"
                    onClick={() => {
                      setReplaceId(asset.id)
                      replaceInputRef.current?.click()
                    }}
                    className="rounded border p-1.5 text-primary hover:bg-primary/10"
                  >
                    <RefreshCw className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Delete image"
                    onClick={() => setDeleteTarget(asset)}
                    className="rounded border p-1.5 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        description={`Are you sure you want to delete "${deleteTarget?.filename}"? Any page or product referencing this URL will lose its image.`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
