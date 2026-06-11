import React, { useState } from 'react'
import { Download, AlertTriangle, FileText, Filter } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { INVOICES } from '../data/mockData'
import { PageHeader, EmptyState } from '../components/UI'
import { fmt, STATUS_STYLES, cn } from '../utils/helpers'

export default function Invoices() {
  const { can } = useAuth()
  const [filter, setFilter] = useState('all')

  if (!can('billing')) {
    return (
      <div className="p-8 max-w-5xl mx-auto">
        <div className="card p-12 flex flex-col items-center text-center">
          <AlertTriangle size={32} className="text-amber-400 mb-3" />
          <p className="font-semibold text-gray-900">Access restricted</p>
          <p className="text-sm text-gray-500 mt-1">You don't have permission to view invoices.</p>
        </div>
      </div>
    )
  }

  const filtered = filter === 'all' ? INVOICES : INVOICES.filter(i => i.status === filter)

  const totalPaid = INVOICES.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0)

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
      <PageHeader
        title="Invoices"
        desc={`${INVOICES.length} invoices · ${fmt.currency(totalPaid)} total paid`}
        action={
          <button className="btn-secondary">
            <Download size={14} /> Export all
          </button>
        }
      />

      {/* Filter pills */}
      <div className="flex items-center gap-2 mb-5">
        <Filter size={14} className="text-gray-400" />
        {['all', 'paid', 'failed', 'pending'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors',
              filter === f
                ? 'bg-brand-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState icon={FileText} title="No invoices" desc="No invoices match the selected filter." />
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50">
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Invoice</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.map(inv => (
                <tr key={inv.id} className="table-row">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center">
                        <FileText size={14} className="text-gray-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{inv.description}</p>
                        <p className="text-xs font-mono text-gray-400">{inv.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-500 text-xs">{fmt.date(inv.date)}</td>
                  <td className="px-5 py-4">
                    <span className={cn('badge', STATUS_STYLES[inv.status])}>{inv.status}</span>
                  </td>
                  <td className="px-5 py-4 text-right font-semibold text-gray-900">{fmt.currency(inv.amount)}</td>
                  <td className="px-5 py-4">
                    <button className="btn-secondary text-xs py-1.5 gap-1.5">
                      <Download size={12} /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Summary footer */}
      <div className="mt-4 flex justify-end">
        <div className="card px-6 py-4">
          <div className="flex items-center gap-8 text-sm">
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-0.5">Paid</p>
              <p className="font-semibold text-green-700">{fmt.currency(totalPaid)}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-0.5">Failed</p>
              <p className="font-semibold text-red-600">
                {fmt.currency(INVOICES.filter(i => i.status === 'failed').reduce((s, i) => s + i.amount, 0))}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500 mb-0.5">Total invoices</p>
              <p className="font-semibold text-gray-900">{INVOICES.length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
