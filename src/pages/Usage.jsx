import React from 'react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { CURRENT_USAGE, USAGE_HISTORY } from '../data/mockData'
import { PageHeader, UsageBar } from '../components/UI'
import { fmt } from '../utils/helpers'

export default function Usage() {
  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
      <PageHeader title="Usage" desc="Monitor your resource consumption across all dimensions." />

      {/* Current period */}
      <div className="card p-6 mb-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-5">Current billing period</h2>
        <div className="grid grid-cols-3 gap-8">
          <UsageBar label="Seats" used={CURRENT_USAGE.seats.used} limit={CURRENT_USAGE.seats.limit} />
          <UsageBar label="Storage" used={CURRENT_USAGE.storage.used} limit={CURRENT_USAGE.storage.limit} unit="GB" />
          <UsageBar label="API calls" used={CURRENT_USAGE.api.used} limit={CURRENT_USAGE.api.limit} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* API usage chart */}
        <div className="card p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-1">API calls</h2>
          <p className="text-xs text-gray-400 mb-5">Last 6 months</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={USAGE_HISTORY} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={v => `${v / 1000}k`} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                formatter={v => [fmt.number(v), 'API calls']}
              />
              <Bar dataKey="api" fill="#2148ff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Storage chart */}
        <div className="card p-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-1">Storage growth</h2>
          <p className="text-xs text-gray-400 mb-5">Last 6 months (GB)</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={USAGE_HISTORY} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}
                formatter={v => [`${v} GB`, 'Storage']}
              />
              <Line type="monotone" dataKey="storage" stroke="#0d9488" strokeWidth={2} dot={{ r: 3, fill: '#0d9488' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly breakdown table */}
      <div className="card overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-900">Monthly breakdown</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              {['Month', 'Seats', 'Storage (GB)', 'API calls'].map(h => (
                <th key={h} className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...USAGE_HISTORY].reverse().map(row => (
              <tr key={row.month} className="table-row">
                <td className="px-5 py-3 font-medium text-gray-900">{row.month}</td>
                <td className="px-5 py-3 text-gray-600">{row.seats}</td>
                <td className="px-5 py-3 text-gray-600">{row.storage}</td>
                <td className="px-5 py-3 text-gray-600">{fmt.number(row.api)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
