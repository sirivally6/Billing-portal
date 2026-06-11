import React, { useState } from 'react'
import { UserPlus, Search, MoreHorizontal, Mail, AlertTriangle } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { MEMBERS, ROLES } from '../data/mockData'
import { PageHeader, Modal, EmptyState } from '../components/UI'
import { fmt, STATUS_STYLES, ROLE_STYLES, avatarColor, cn } from '../utils/helpers'

export default function Members() {
  const { user, can } = useAuth()
  const [members, setMembers] = useState(MEMBERS)
  const [search, setSearch] = useState('')
  const [inviteModal, setInviteModal] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole, setInviteRole] = useState('member')
  const [actionMenu, setActionMenu] = useState(null)

  if (!can('members')) {
    return (
      <div className="p-8 max-w-5xl mx-auto">
        <div className="card p-12 flex flex-col items-center text-center">
          <AlertTriangle size={32} className="text-amber-400 mb-3" />
          <p className="font-semibold text-gray-900">Access restricted</p>
          <p className="text-sm text-gray-500 mt-1">You don't have permission to manage team members.</p>
        </div>
      </div>
    )
  }

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase())
  )

  const handleRoleChange = (id, role) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, role } : m))
    setActionMenu(null)
  }

  const handleRemove = (id) => {
    setMembers(prev => prev.filter(m => m.id !== id))
    setActionMenu(null)
  }

  const handleInvite = () => {
    if (!inviteEmail) return
    const newMember = {
      id: `u${Date.now()}`,
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      avatar: inviteEmail.slice(0, 2).toUpperCase(),
      role: inviteRole,
      status: 'invited',
      joinedAt: new Date().toISOString().split('T')[0],
      lastActive: null,
    }
    setMembers(prev => [...prev, newMember])
    setInviteEmail('')
    setInviteModal(false)
  }

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
      <PageHeader
        title="Team members"
        desc={`${members.filter(m => m.status === 'active').length} active · ${members.filter(m => m.status === 'invited').length} pending`}
        action={
          <button className="btn-primary" onClick={() => setInviteModal(true)}>
            <UserPlus size={15} /> Invite member
          </button>
        }
      />

      {/* Search */}
      <div className="relative mb-5">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          className="input pl-9 max-w-xs"
          placeholder="Search members..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Member</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
              <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Last active</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map(member => (
              <tr key={member.id} className="table-row">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold', avatarColor(member.id))}>
                      {member.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-500">{member.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className={cn('badge', ROLE_STYLES[member.role])}>{ROLES[member.role].label}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className={cn('badge', STATUS_STYLES[member.status])}>{member.status}</span>
                </td>
                <td className="px-5 py-3.5 text-gray-500 text-xs">{fmt.date(member.joinedAt)}</td>
                <td className="px-5 py-3.5 text-gray-500 text-xs">
                  {member.lastActive ? fmt.date(member.lastActive) : '—'}
                </td>
                <td className="px-5 py-3.5 relative">
                  {member.id !== user.id && (
                    <div className="relative">
                      <button
                        onClick={() => setActionMenu(actionMenu === member.id ? null : member.id)}
                        className="p-1 rounded hover:bg-gray-100 text-gray-400"
                      >
                        <MoreHorizontal size={16} />
                      </button>
                      {actionMenu === member.id && (
                        <div className="absolute right-0 top-8 z-20 bg-white border border-gray-200 rounded-xl shadow-lg w-44 py-1 text-sm">
                          {Object.entries(ROLES).filter(([r]) => r !== member.role && r !== 'owner').map(([role, { label }]) => (
                            <button
                              key={role}
                              onClick={() => handleRoleChange(member.id, role)}
                              className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700"
                            >
                              Set as {label}
                            </button>
                          ))}
                          <div className="border-t border-gray-100 mt-1 pt-1">
                            {member.status === 'invited' && (
                              <button className="w-full text-left px-4 py-2 hover:bg-gray-50 text-gray-700 flex items-center gap-2">
                                <Mail size={13} /> Resend invite
                              </button>
                            )}
                            <button
                              onClick={() => handleRemove(member.id)}
                              className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-600"
                            >
                              Remove member
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <EmptyState
            icon={Search}
            title="No members found"
            desc={`No members matching "${search}"`}
          />
        )}
      </div>

      {/* Invite modal */}
      <Modal open={inviteModal} onClose={() => setInviteModal(false)} title="Invite team member">
        <div className="space-y-4">
          <div>
            <label className="label">Email address</label>
            <input
              className="input"
              type="email"
              placeholder="colleague@company.com"
              value={inviteEmail}
              onChange={e => setInviteEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleInvite()}
            />
          </div>
          <div>
            <label className="label">Role</label>
            <select
              className="input"
              value={inviteRole}
              onChange={e => setInviteRole(e.target.value)}
            >
              {Object.entries(ROLES).filter(([r]) => r !== 'owner').map(([role, { label }]) => (
                <option key={role} value={role}>{label}</option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-gray-400">
              {inviteRole === 'admin' && 'Can manage members and settings, but not billing.'}
              {inviteRole === 'billing' && 'Can view and manage billing and invoices.'}
              {inviteRole === 'member' && 'Standard access — no admin permissions.'}
            </p>
          </div>
          <div className="flex gap-3 pt-2">
            <button className="btn-primary flex-1" onClick={handleInvite}>
              <Mail size={14} /> Send invite
            </button>
            <button className="btn-secondary" onClick={() => setInviteModal(false)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
