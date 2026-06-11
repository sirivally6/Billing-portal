import React from 'react'
import { CreditCard, Users, BarChart2, TrendingUp } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useAuth } from '../hooks/useAuth'
import { SUBSCRIPTION, MEMBERS, PLANS, CURRENT_USAGE, USAGE_HISTORY, INVOICES } from '../data/mockData'
import { StatCard, UsageBar, Alert, PageHeader } from '../components/UI'
import { fmt, STATUS_STYLES, cn } from '../utils/helpers'

const plan = PLANS.find(p => p.id === SUBSCRIPTION.planId)
const activeMembers = MEMBERS.filter(m => m.status === 'active').length

export default function Overview() {
  const { user, can } = useAuth()
  const failedInvoice = INVOICES.find(i => i.status === 'failed')

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
      <PageHeader
        title={`Good morning, ${user.name.split(' ')[0]} 👋`}
        desc="Here's what's happening with your workspace today."
      />

      {failedInvoice && can('billing') && (
        <div className="mb-6">
          <Alert type="danger">
            <strong>Payment failed</strong> — Your invoice from {fmt.date(failedInvoice.date)} couldn't be processed.{' '}
            <a href="/billing" className="underline font-medium">Update payment method →</a>
          </Alert>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8 lg:grid-cols-4">
        <StatCard label="Current plan" value={plan.name} sub={`${fmt.currency(plan.price)}/mo`} icon={CreditCard} accent="bg-brand-600" />
        <StatCard label="Active seats" value={`${activeMembers} / ${plan.seats}`} sub="Team members" icon={Users} accent="bg-purple-500" />
        <StatCard label="Storage used" value={`${CURRENT_USAGE.storage.used} GB`} sub={`of ${CURRENT_USAGE.storage.limit} GB`} icon={BarChart2} accent="bg-teal-500" />
        <StatCard label="API calls" value={fmt.number(CURRENT_USAGE.api.used)} sub="this billing period" icon={TrendingUp} accent="bg-amber-500" />
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Usage chart */}
        <div className="col-span-2 card p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-5">API usage — last 6 months</h2>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={USAGE_HISTORY} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="apiGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2148ff" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2148ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={v => v >= 1000 ? `${v / 1000}k` : v} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                formatter={v => [fmt.number(v), 'API calls']}
              />
              <Area type="monotone" dataKey="api" stroke="#2148ff" strokeWidth={2} fill="url(#apiGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Resource usage */}
        <div className="card p-6 space-y-5">
          <h2 className="text-sm font-semibold text-gray-900">Resource usage</h2>
          <UsageBar label="Seats" used={CURRENT_USAGE.seats.used} limit={CURRENT_USAGE.seats.limit} />
          <UsageBar label="Storage" used={CURRENT_USAGE.storage.used} limit={CURRENT_USAGE.storage.limit} unit="GB" />
          <UsageBar label="API calls" used={CURRENT_USAGE.api.used} limit={CURRENT_USAGE.api.limit} />
        </div>
      </div>

      {/* Recent invoices */}
      {can('billing') && (
        <div className="mt-6 card">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900">Recent invoices</h2>
            <a href="/invoices" className="text-xs text-brand-600 hover:underline">View all →</a>
          </div>
          <div className="divide-y divide-gray-50">
            {INVOICES.slice(0, 4).map(inv => (
              <div key={inv.id} className="flex items-center justify-between px-6 py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">{inv.description}</p>
                  <p className="text-xs text-gray-500">{fmt.date(inv.date)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={cn('badge', STATUS_STYLES[inv.status])}>{inv.status}</span>
                  <span className="text-sm font-semibold text-gray-900">{fmt.currency(inv.amount)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
