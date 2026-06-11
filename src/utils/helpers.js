import { clsx } from 'clsx'

export { clsx as cn }

export const fmt = {
  currency: (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(n),
  number:   (n) => new Intl.NumberFormat('en-US').format(n),
  date:     (s) => new Date(s).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
  dateTime: (s) => new Date(s).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
  pct:      (used, limit) => Math.round((used / limit) * 100),
  bytes:    (gb) => gb >= 1 ? `${gb} GB` : `${Math.round(gb * 1024)} MB`,
}

export const STATUS_STYLES = {
  paid:     'bg-green-50 text-green-700 border border-green-200',
  failed:   'bg-red-50 text-red-700 border border-red-200',
  pending:  'bg-amber-50 text-amber-700 border border-amber-200',
  active:   'bg-green-50 text-green-700 border border-green-200',
  invited:  'bg-blue-50 text-blue-700 border border-blue-200',
  inactive: 'bg-gray-100 text-gray-600 border border-gray-200',
}

export const ROLE_STYLES = {
  owner:   'bg-purple-50 text-purple-700 border border-purple-200',
  admin:   'bg-blue-50 text-blue-700 border border-blue-200',
  billing: 'bg-amber-50 text-amber-700 border border-amber-200',
  member:  'bg-gray-100 text-gray-600 border border-gray-200',
}

export const AVATAR_COLORS = [
  'bg-brand-100 text-brand-700',
  'bg-purple-100 text-purple-700',
  'bg-green-100 text-green-700',
  'bg-amber-100 text-amber-700',
  'bg-red-100 text-red-700',
  'bg-teal-100 text-teal-700',
]

export function avatarColor(id) {
  const idx = id.charCodeAt(id.length - 1) % AVATAR_COLORS.length
  return AVATAR_COLORS[idx]
}
