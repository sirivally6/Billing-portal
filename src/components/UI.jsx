import React from 'react'
import { cn } from '../utils/helpers'

// ─── Stat card ────────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, icon: Icon, accent }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm text-gray-500">{label}</p>
        {Icon && (
          <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', accent || 'bg-gray-100')}>
            <Icon size={16} className={accent ? 'text-white' : 'text-gray-500'} />
          </div>
        )}
      </div>
      <p className="text-2xl font-semibold text-gray-900">{value}</p>
      {sub && <p className="mt-1 text-xs text-gray-400">{sub}</p>}
    </div>
  )
}

// ─── Usage bar ────────────────────────────────────────────────────────────────
export function UsageBar({ label, used, limit, unit, pct }) {
  const p = pct ?? Math.round((used / limit) * 100)
  const color = p >= 90 ? 'bg-red-500' : p >= 70 ? 'bg-amber-500' : 'bg-brand-500'
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5 text-sm">
        <span className="font-medium text-gray-700">{label}</span>
        <span className="text-gray-500">
          {unit === 'GB' ? `${used} / ${limit} GB` : `${new Intl.NumberFormat().format(used)} / ${new Intl.NumberFormat().format(limit)}`}
        </span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={cn('h-full rounded-full transition-all', color)} style={{ width: `${Math.min(p, 100)}%` }} />
      </div>
      <p className="mt-1 text-xs text-gray-400">{p}% used</p>
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({ children, className }) {
  return <span className={cn('badge', className)}>{children}</span>
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md animate-slide-up">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

// ─── Empty state ──────────────────────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, desc, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-4">
        <Icon size={22} className="text-gray-400" />
      </div>
      <p className="font-medium text-gray-900 mb-1">{title}</p>
      <p className="text-sm text-gray-500 max-w-xs">{desc}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

// ─── Page header ─────────────────────────────────────────────────────────────
export function PageHeader({ title, desc, action }) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
        {desc && <p className="mt-1 text-sm text-gray-500">{desc}</p>}
      </div>
      {action}
    </div>
  )
}

// ─── Alert banner ────────────────────────────────────────────────────────────
export function Alert({ type = 'info', children }) {
  const styles = {
    info:    'bg-blue-50 border-blue-200 text-blue-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    danger:  'bg-red-50 border-red-200 text-red-800',
    success: 'bg-green-50 border-green-200 text-green-800',
  }
  return (
    <div className={cn('px-4 py-3 rounded-xl border text-sm', styles[type])}>
      {children}
    </div>
  )
}

// ─── Permission guard ─────────────────────────────────────────────────────────
export function Guard({ perm, fallback, children }) {
  // This is used inline with useAuth hook in parent
  return children
}
