'use client'

import { useState } from 'react'
import { KeyRound, User, X } from 'lucide-react'
import type { AdminUser } from '@/lib/auth'

type ProfileModalProps = {
  open: boolean
  user: AdminUser
  onClose: () => void
  onUpdated: () => void
}

export function ProfileModal({ open, user, onClose, onUpdated }: ProfileModalProps) {
  const [tab, setTab] = useState<'profile' | 'password'>('profile')
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [phone, setPhone] = useState(user.phone)
  const [department, setDepartment] = useState(user.department)
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!open) return null

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, department, avatarUrl }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to update profile')
      setSuccess('Account information updated.')
      onUpdated()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed')
    } finally {
      setSaving(false)
    }
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')
    if (newPassword !== confirmPassword) {
      setError('New password and confirmation do not match.')
      return
    }
    setSaving(true)
    try {
      const res = await fetch('/api/auth/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to change password')
      setSuccess('Password changed successfully.')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Password change failed')
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'w-full rounded-md border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/45 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-xl border bg-card shadow-xl">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold">Account Settings</h2>
            <p className="text-xs text-muted-foreground">
              {user.roleName} · {user.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex border-b px-6">
          <button
            type="button"
            onClick={() => {
              setTab('profile')
              setError('')
              setSuccess('')
            }}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
              tab === 'profile'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <User className="size-4" />
            Profile Details
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('password')
              setError('')
              setSuccess('')
            }}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
              tab === 'password'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <KeyRound className="size-4" />
            Change Password
          </button>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 rounded-md border border-emerald-600/30 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
              {success}
            </div>
          )}

          {tab === 'profile' ? (
            <form onSubmit={saveProfile} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Full Name
                  <input value={name} onChange={(e) => setName(e.target.value)} required className={`${inputClass} mt-1.5`} />
                </label>
                <label className="block text-sm font-medium">
                  Email Address
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`${inputClass} mt-1.5`}
                  />
                </label>
                <label className="block text-sm font-medium">
                  Phone
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} className={`${inputClass} mt-1.5`} />
                </label>
                <label className="block text-sm font-medium">
                  Department
                  <input
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className={`${inputClass} mt-1.5`}
                  />
                </label>
              </div>
              <label className="block text-sm font-medium">
                Profile Picture URL
                <input
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="/placeholder-user.jpg"
                  className={`${inputClass} mt-1.5`}
                />
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={onClose} className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-secondary">
                  Close
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={changePassword} className="space-y-4">
              <label className="block text-sm font-medium">
                Current Password
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className={`${inputClass} mt-1.5`}
                />
              </label>
              <label className="block text-sm font-medium">
                New Password (minimum 8 characters)
                <input
                  type="password"
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className={`${inputClass} mt-1.5`}
                />
              </label>
              <label className="block text-sm font-medium">
                Confirm New Password
                <input
                  type="password"
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className={`${inputClass} mt-1.5`}
                />
              </label>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={onClose} className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-secondary">
                  Close
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-md bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  {saving ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
