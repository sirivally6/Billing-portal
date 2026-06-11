import React, { useState } from 'react'
import { Check, CreditCard, AlertTriangle } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { SUBSCRIPTION, PLANS } from '../data/mockData'
import { PageHeader, Alert, Modal } from '../components/UI'
import { fmt, cn } from '../utils/helpers'

const CARD_BRANDS = {
  visa: '💳 Visa',
  mastercard: '💳 Mastercard',
  amex: '💳 Amex',
}

export default function Billing() {
  const { can } = useAuth()
  const [selectedPlan, setSelectedPlan] = useState(SUBSCRIPTION.planId)
  const [upgradeModal, setUpgradeModal] = useState(false)
  const [cancelModal, setCancelModal] = useState(false)

  if (!can('billing')) {
    return (
      <div className="p-8 max-w-5xl mx-auto">
        <div className="card p-12 flex flex-col items-center text-center">
          <AlertTriangle size={32} className="text-amber-400 mb-3" />
          <p className="font-semibold text-gray-900">Access restricted</p>
          <p className="text-sm text-gray-500 mt-1">You don't have permission to view billing information.</p>
        </div>
      </div>
    )
  }

  const currentPlan = PLANS.find(p => p.id === SUBSCRIPTION.planId)
  const pm = SUBSCRIPTION.paymentMethod

  return (
    <div className="p-8 max-w-5xl mx-auto animate-fade-in">
      <PageHeader title="Billing" desc="Manage your subscription, plan, and payment details." />

      {SUBSCRIPTION.cancelAtPeriodEnd && (
        <div className="mb-6">
          <Alert type="warning">
            Your subscription will cancel on <strong>{fmt.date(SUBSCRIPTION.currentPeriodEnd)}</strong>.{' '}
            <button className="underline font-medium">Reactivate →</button>
          </Alert>
        </div>
      )}

      {/* Current plan */}
      <div className="card p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Current plan</p>
            <h2 className="text-lg font-semibold text-gray-900">{currentPlan.name}</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {fmt.currency(currentPlan.price)}/month · renews {fmt.date(SUBSCRIPTION.currentPeriodEnd)}
            </p>
          </div>
          <span className="badge bg-green-50 text-green-700 border border-green-200">Active</span>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {currentPlan.features.map(f => (
            <span key={f} className="flex items-center gap-1.5 text-xs bg-gray-50 text-gray-700 px-3 py-1 rounded-full border border-gray-200">
              <Check size={11} className="text-green-500" /> {f}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          <button className="btn-primary" onClick={() => setUpgradeModal(true)}>Change plan</button>
          <button className="btn-secondary text-red-600 hover:text-red-700" onClick={() => setCancelModal(true)}>
            Cancel subscription
          </button>
        </div>
      </div>

      {/* Payment method */}
      <div className="card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-900">Payment method</h2>
          <button className="btn-secondary text-xs py-1.5">Update</button>
        </div>
        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
          <div className="w-10 h-7 bg-white rounded border border-gray-200 flex items-center justify-center">
            <CreditCard size={16} className="text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">
              {CARD_BRANDS[pm.brand] || 'Card'} ending in {pm.last4}
            </p>
            <p className="text-xs text-gray-500">Expires {pm.expMonth}/{pm.expYear}</p>
          </div>
        </div>
      </div>

      {/* Billing info */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-gray-900">Billing information</h2>
          <button className="btn-secondary text-xs py-1.5">Edit</button>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-gray-500 mb-0.5">Billing email</p>
            <p className="text-gray-900">{SUBSCRIPTION.billingEmail}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-0.5">Address</p>
            <p className="text-gray-900">
              {SUBSCRIPTION.billingAddress.line1}<br />
              {SUBSCRIPTION.billingAddress.city}, {SUBSCRIPTION.billingAddress.state} {SUBSCRIPTION.billingAddress.zip}
            </p>
          </div>
        </div>
      </div>

      {/* Upgrade modal */}
      <Modal open={upgradeModal} onClose={() => setUpgradeModal(false)} title="Change plan">
        <div className="space-y-3">
          {PLANS.map(plan => (
            <label
              key={plan.id}
              className={cn(
                'flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-colors',
                selectedPlan === plan.id
                  ? 'border-brand-500 bg-brand-50'
                  : 'border-gray-200 hover:border-gray-300'
              )}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="plan"
                  value={plan.id}
                  checked={selectedPlan === plan.id}
                  onChange={() => setSelectedPlan(plan.id)}
                  className="accent-brand-600"
                />
                <div>
                  <p className="text-sm font-medium text-gray-900">{plan.name}</p>
                  <p className="text-xs text-gray-500">{plan.features[0]}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-900">{fmt.currency(plan.price)}/mo</span>
            </label>
          ))}
        </div>
        <div className="flex gap-3 mt-6">
          <button className="btn-primary flex-1" onClick={() => setUpgradeModal(false)}>Confirm change</button>
          <button className="btn-secondary" onClick={() => setUpgradeModal(false)}>Cancel</button>
        </div>
      </Modal>

      {/* Cancel modal */}
      <Modal open={cancelModal} onClose={() => setCancelModal(false)} title="Cancel subscription">
        <div className="text-center py-2">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={22} className="text-red-500" />
          </div>
          <p className="text-sm text-gray-700 mb-1">
            Your subscription will remain active until <strong>{fmt.date(SUBSCRIPTION.currentPeriodEnd)}</strong>.
          </p>
          <p className="text-sm text-gray-500">After that, your workspace will be downgraded to the free tier.</p>
        </div>
        <div className="flex gap-3 mt-6">
          <button className="btn-danger flex-1" onClick={() => setCancelModal(false)}>Yes, cancel</button>
          <button className="btn-secondary flex-1" onClick={() => setCancelModal(false)}>Keep subscription</button>
        </div>
      </Modal>
    </div>
  )
}
