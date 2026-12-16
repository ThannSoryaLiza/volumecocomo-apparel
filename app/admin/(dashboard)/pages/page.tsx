'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, Eye, Globe, Pencil, Plus, Trash2, X, XCircle } from 'lucide-react'
import { ConfirmDialog } from '@/components/admin/confirm-dialog'

type WebsitePage = {
  id: number
  slug: string
  title: string
  meta_description: string
  hero_eyebrow: string
  hero_title: string
  hero_description: string
  hero_image: string
  content: string
  status: 'Published' | 'Draft' | 'Unpublished'
  updated_by: string
  updated_at: string
}

const emptyForm = {
  slug: '',
  title: '',
  meta_description: '',
  hero_eyebrow: '',
  hero_title: '',
  hero_description: '',
  hero_image: '/images/hero-factory.webp',
  content: '',
  status: 'Draft' as 'Published' | 'Draft' | 'Unpublished',
}

export default function AdminPagesPage() {
  const [pages, setPages] = useState<WebsitePage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [previewPage, setPreviewPage] = useState<WebsitePage | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<WebsitePage | null>(null)

  async function loadPages() {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/pages')
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to load pages')
      setPages(data.pages)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load pages')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPages()
  }, [])

  function openCreate() {
    setEditingId(null)
    setForm(emptyForm)
    setModalOpen(true)
  }

  function openEdit(page: WebsitePage) {
    setEditingId(page.id)
    setForm({
      slug: page.slug,
      title: page.title,
      meta_description: page.meta_description,
      hero_eyebrow: page.hero_eyebrow,
      hero_title: page.hero_title,
      hero_description: page.hero_description,
      hero_image: page.hero_image,
      content: page.content,
      status: page.status,
    })
    setModalOpen(true)
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const res = await fetch('/api/admin/pages', {
        method: editingId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingId ? { id: editingId, ...form } : form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Save failed')
      setModalOpen(false)
      await loadPages()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  async function togglePublish(page: WebsitePage) {
    const action = page.status === 'Published' ? 'unpublish' : 'publish'
    const res = await fetch('/api/admin/pages', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: page.id, action }),
    })
    if (res.ok) await loadPages()
  }

  async function confirmDelete() {
    if (!deleteTarget) return
    setSaving(true)
    const res = await fetch(`/api/admin/pages?id=${deleteTarget.id}`, { method: 'DELETE' })
    setSaving(false)
    setDeleteTarget(null)
    if (res.ok) await loadPages()
  }

  const inputClass =
    'mt-1.5 w-full rounded-md border bg-background px-3.5 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold">Website Pages</h2>
          <p className="text-sm text-muted-foreground">
            Create, edit, preview, publish, and unpublish VolumeCocomo public website pages.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="size-4" />
          New Page
        </button>
      </div>

      {error && (
        <div className="rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Page Title</th>
                <th className="px-5 py-3.5 font-semibold">Route Slug</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Last Updated</th>
                <th className="px-5 py-3.5 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-muted-foreground">
                    Loading pages...
                  </td>
                </tr>
              ) : (
                pages.map((page) => (
                  <tr key={page.id} className="hover:bg-background/60">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-foreground">{page.title}</p>
                      <p className="line-clamp-1 text-xs text-muted-foreground">{page.meta_description}</p>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-primary">{page.slug}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          page.status === 'Published'
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-secondary text-muted-foreground'
                        }`}
                      >
                        {page.status === 'Published' ? (
                          <CheckCircle2 className="size-3" />
                        ) : (
                          <XCircle className="size-3" />
                        )}
                        {page.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground">
                      {new Date(page.updated_at).toLocaleDateString()} · {page.updated_by}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPreviewPage(page)}
                          title="Preview"
                          className="rounded-md border p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
                        >
                          <Eye className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePublish(page)}
                          title={page.status === 'Published' ? 'Unpublish' : 'Publish'}
                          className="rounded-md border px-2.5 py-1 text-xs font-semibold text-foreground hover:bg-secondary"
                        >
                          {page.status === 'Published' ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(page)}
                          title="Edit"
                          className="rounded-md border p-1.5 text-primary hover:bg-primary/10"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(page)}
                          title="Delete"
                          className="rounded-md border p-1.5 text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border bg-card shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h3 className="font-display text-lg font-bold">
                {editingId ? 'Edit Website Page' : 'Create Website Page'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded p-1 hover:bg-secondary">
                <X className="size-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Page Title *
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className={inputClass}
                  />
                </label>
                <label className="block text-sm font-medium">
                  Route Slug *
                  <input
                    required
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="/sustainability"
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="block text-sm font-medium">
                Meta Description
                <input
                  value={form.meta_description}
                  onChange={(e) => setForm({ ...form, meta_description: e.target.value })}
                  className={inputClass}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Hero Eyebrow
                  <input
                    value={form.hero_eyebrow}
                    onChange={(e) => setForm({ ...form, hero_eyebrow: e.target.value })}
                    className={inputClass}
                  />
                </label>
                <label className="block text-sm font-medium">
                  Hero Image URL
                  <input
                    value={form.hero_image}
                    onChange={(e) => setForm({ ...form, hero_image: e.target.value })}
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="block text-sm font-medium">
                Hero Title
                <input
                  value={form.hero_title}
                  onChange={(e) => setForm({ ...form, hero_title: e.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-medium">
                Hero Description
                <textarea
                  rows={2}
                  value={form.hero_description}
                  onChange={(e) => setForm({ ...form, hero_description: e.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-medium">
                Page Content Summary
                <textarea
                  rows={4}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className={inputClass}
                />
              </label>
              <label className="block text-sm font-medium">
                Publication Status
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as WebsitePage['status'] })}
                  className={inputClass}
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Unpublished">Unpublished</option>
                </select>
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Page'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewPage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border bg-card shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div className="flex items-center gap-2">
                <Globe className="size-4 text-primary" />
                <span className="font-display font-bold">Preview: {previewPage.title}</span>
              </div>
              <button type="button" onClick={() => setPreviewPage(null)} className="rounded p-1 hover:bg-secondary">
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-4 p-6">
              {previewPage.hero_image && (
                <img
                  src={previewPage.hero_image}
                  alt={previewPage.title}
                  className="h-48 w-full rounded-lg border object-cover"
                />
              )}
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-foreground">
                {previewPage.hero_eyebrow}
              </p>
              <h4 className="font-display text-2xl font-bold">{previewPage.hero_title || previewPage.title}</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">{previewPage.hero_description}</p>
              <div className="rounded-lg border bg-background p-4 text-sm leading-relaxed">
                {previewPage.content || 'No additional content body.'}
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Website Page"
        description={`Are you sure you want to delete "${deleteTarget?.title}" (${deleteTarget?.slug})? This action is logged and cannot be undone.`}
        loading={saving}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
