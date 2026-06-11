import React, { useState } from 'react'
import { AlertTriangle, Save, Clock } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { AUDIT_LOG } from '../data/mockData'
import { PageHeader, Alert } from '../components/UI'
import { fmt, ROLE_STYLES, avatarColor, cn } from '../utils/helpers'

export default function Settings() {
  const { can } = useAuth()
  const [orgName, setOrgName] = useState('Acme Corp')
  const [slug, setSlug] = useState('acmecorp')
  const [saved, setSaved] = useState(false)

  if (!can('settings')) {
    return (
      <div className="p-8 max-w-5xl mx-auto">
        <div className="card p-12 flex flex-col items-center text-center">
          <AlertTriangle size={32} className="text-amber-400 mb-3" />
          <p className="font-semibold text-gray-900">Access restricted</p>
          <p className="text-sm text-gray-500 mt-1">You don't have permission to manage settings.</p>
        </div>
      </div>
    )
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
      <PageHeader title="Settings" desc="Configure your workspace and organization settings." />

      {/* General */}
      <div className="card p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-5">General</h2>
        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <label className="label">Organization name</label>
            <input className="input" value={orgName} onChange={e => setOrgName(e.target.value)} />
          </div>
          <div>
            <label className="label">Workspace URL</label>
            <div className="flex items-center">
              <span className="px-3 py-2 text-sm bg-gray-50 border border-r-0 border-gray-300 rounded-l-lg text-gray-500">app.billflow.com/</span>
              <input
                className="input rounded-l-none"
                value={slug}
                onChange={e => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
              />
            </div>
          </div>
        </div>
        {saved && <div className="mb-3"><Alert type="success">Settings saved successfully.</Alert></div>}
        <button className="btn-primary" onClick={handleSave}>
          <Save size={14} /> Save changes
        </button>
      </div>

      {/* Danger zone */}
      <div className="card p-6 mb-6 border-red-200">
        <h2 className="text-sm font-semibold text-red-700 mb-1">Danger zone</h2>
        <p className="text-xs text-gray-500 mb-4">These actions are irreversible. Please proceed with caution.</p>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div>
              <p className="text-sm font-medium text-gray-900">Delete workspace</p>
              <p className="text-xs text-gray-500">Permanently delete your workspace and all data.</p>
            </div>
            <button className="btn-danger text-xs py-1.5">Delete</button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
            <div>
              <p className="text-sm font-medium text-gray-900">Export all data</p>
              <p className="text-xs text-gray-500">Download a complete archive of your workspace data.</p>
            </div>
            <button className="btn-secondary text-xs py-1.5">Export</button>
          </div>
        </div>
      </div>

      {/* Audit log */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
          <Clock size={15} className="text-gray-400" />
          <h2 className="text-sm font-semibold text-gray-900">Audit log</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {AUDIT_LOG.map(entry => (
            <div key={entry.id} className="flex items-start gap-4 px-6 py-3.5 hover:bg-gray-50">
              <div className={cn('w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5',
                avatarColor(entry.user.toLowerCase().replace(/\s/g, '')))}>
                {entry.user.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">{entry.user}</span>{' '}
                  <span className="text-gray-500">{entry.action.toLowerCase()}</span>
                  {entry.detail && <span className="ml-1 text-gray-700 font-mono text-xs bg-gray-100 px-1.5 py-0.5 rounded">{entry.detail}</span>}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{fmt.dateTime(entry.at)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
