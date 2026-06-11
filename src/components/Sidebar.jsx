import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, CreditCard, Users, FileText,
  BarChart2, Settings, Zap, ChevronDown, LogOut,
} from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { ROLES } from '../data/mockData'
import { cn, ROLE_STYLES } from '../utils/helpers'

const NAV = [
  { to: '/',         icon: LayoutDashboard, label: 'Overview',  perm: null },
  { to: '/billing',  icon: CreditCard,      label: 'Billing',   perm: 'billing' },
  { to: '/members',  icon: Users,           label: 'Members',   perm: 'members' },
  { to: '/invoices', icon: FileText,        label: 'Invoices',  perm: 'billing' },
  { to: '/usage',    icon: BarChart2,       label: 'Usage',     perm: null },
  { to: '/settings', icon: Settings,        label: 'Settings',  perm: 'settings' },
]

export default function Sidebar() {
  const { user, can, switchRole } = useAuth()
  const [roleOpen, setRoleOpen] = useState(false)

  const visibleNav = NAV.filter(n => !n.perm || can(n.perm))

  return (
    <aside className="w-60 shrink-0 h-screen sticky top-0 flex flex-col bg-white border-r border-gray-200">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-semibold text-gray-900 text-sm tracking-tight">BillFlow</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {visibleNav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
              isActive
                ? 'bg-brand-50 text-brand-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            )}
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* Role switcher (dev tool) */}
      <div className="px-3 pb-3">
        <div className="relative">
          <button
            onClick={() => setRoleOpen(o => !o)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-gray-500 hover:bg-gray-50 border border-dashed border-gray-200"
          >
            <span>Preview role</span>
            <div className="flex items-center gap-1.5">
              <span className={cn('badge text-xs', ROLE_STYLES[user.role])}>{user.role}</span>
              <ChevronDown size={12} />
            </div>
          </button>
          {roleOpen && (
            <div className="absolute bottom-full left-0 right-0 mb-1 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-50">
              {Object.entries(ROLES).map(([role, { label }]) => (
                <button
                  key={role}
                  onClick={() => { switchRole(role); setRoleOpen(false) }}
                  className={cn(
                    'w-full text-left px-3 py-2 text-xs hover:bg-gray-50 flex items-center justify-between',
                    user.role === role && 'bg-brand-50 text-brand-700'
                  )}
                >
                  {label}
                  {user.role === role && <span className="text-brand-600">✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* User */}
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold shrink-0">
            {user.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
          <button className="text-gray-400 hover:text-gray-600" title="Sign out">
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  )
}
