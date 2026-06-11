// ─── Plans ────────────────────────────────────────────────────────────────────
export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    interval: 'month',
    seats: 5,
    storage: 10,
    features: ['Up to 5 seats', '10 GB storage', 'Basic analytics', 'Email support', 'API access'],
    color: 'blue',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99,
    interval: 'month',
    seats: 25,
    storage: 100,
    features: ['Up to 25 seats', '100 GB storage', 'Advanced analytics', 'Priority support', 'API access', 'Custom integrations', 'SSO'],
    color: 'brand',
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 399,
    interval: 'month',
    seats: -1,
    storage: -1,
    features: ['Unlimited seats', 'Unlimited storage', 'Enterprise analytics', 'Dedicated support', 'API access', 'Custom integrations', 'SSO', 'SLA guarantee', 'Custom contracts'],
    color: 'purple',
  },
]

// ─── Roles ────────────────────────────────────────────────────────────────────
export const ROLES = {
  owner:   { label: 'Owner',   color: 'purple', permissions: ['billing', 'members', 'settings', 'analytics'] },
  admin:   { label: 'Admin',   color: 'blue',   permissions: ['members', 'settings', 'analytics'] },
  billing: { label: 'Billing', color: 'amber',  permissions: ['billing', 'analytics'] },
  member:  { label: 'Member',  color: 'green',  permissions: [] },
}

// ─── Current session ──────────────────────────────────────────────────────────
export const CURRENT_USER = {
  id: 'u1',
  name: 'Alex Carter',
  email: 'alex@acmecorp.com',
  avatar: 'AC',
  role: 'owner',
  joinedAt: '2023-01-15',
}

// ─── Team members ─────────────────────────────────────────────────────────────
export const MEMBERS = [
  { id: 'u1', name: 'Alex Carter',    email: 'alex@acmecorp.com',    avatar: 'AC', role: 'owner',   status: 'active',  joinedAt: '2023-01-15', lastActive: '2024-11-20' },
  { id: 'u2', name: 'Morgan Lee',     email: 'morgan@acmecorp.com',  avatar: 'ML', role: 'admin',   status: 'active',  joinedAt: '2023-03-10', lastActive: '2024-11-19' },
  { id: 'u3', name: 'Jordan Kim',     email: 'jordan@acmecorp.com',  avatar: 'JK', role: 'billing', status: 'active',  joinedAt: '2023-06-22', lastActive: '2024-11-18' },
  { id: 'u4', name: 'Riley Patel',    email: 'riley@acmecorp.com',   avatar: 'RP', role: 'member',  status: 'active',  joinedAt: '2023-09-05', lastActive: '2024-11-17' },
  { id: 'u5', name: 'Casey Torres',   email: 'casey@acmecorp.com',   avatar: 'CT', role: 'member',  status: 'active',  joinedAt: '2024-01-20', lastActive: '2024-11-15' },
  { id: 'u6', name: 'Drew Wilson',    email: 'drew@acmecorp.com',    avatar: 'DW', role: 'member',  status: 'invited', joinedAt: '2024-11-01', lastActive: null },
  { id: 'u7', name: 'Sam Rivera',     email: 'sam@acmecorp.com',     avatar: 'SR', role: 'member',  status: 'invited', joinedAt: '2024-11-10', lastActive: null },
]

// ─── Subscription ─────────────────────────────────────────────────────────────
export const SUBSCRIPTION = {
  planId: 'pro',
  status: 'active',
  currentPeriodStart: '2024-11-01',
  currentPeriodEnd: '2024-12-01',
  cancelAtPeriodEnd: false,
  paymentMethod: {
    brand: 'visa',
    last4: '4242',
    expMonth: 12,
    expYear: 2026,
  },
  billingEmail: 'billing@acmecorp.com',
  billingAddress: {
    line1: '123 Market Street',
    city: 'San Francisco',
    state: 'CA',
    country: 'US',
    zip: '94105',
  },
}

// ─── Invoices ─────────────────────────────────────────────────────────────────
export const INVOICES = [
  { id: 'inv_001', date: '2024-11-01', amount: 99,  status: 'paid',   description: 'Pro plan — November 2024', pdf: '#' },
  { id: 'inv_002', date: '2024-10-01', amount: 99,  status: 'paid',   description: 'Pro plan — October 2024',  pdf: '#' },
  { id: 'inv_003', date: '2024-09-01', amount: 99,  status: 'paid',   description: 'Pro plan — September 2024', pdf: '#' },
  { id: 'inv_004', date: '2024-08-01', amount: 29,  status: 'paid',   description: 'Starter plan — August 2024', pdf: '#' },
  { id: 'inv_005', date: '2024-07-01', amount: 29,  status: 'paid',   description: 'Starter plan — July 2024',  pdf: '#' },
  { id: 'inv_006', date: '2024-06-01', amount: 29,  status: 'failed', description: 'Starter plan — June 2024',  pdf: '#' },
  { id: 'inv_007', date: '2024-05-01', amount: 29,  status: 'paid',   description: 'Starter plan — May 2024',   pdf: '#' },
]

// ─── Usage data (last 6 months) ───────────────────────────────────────────────
export const USAGE_HISTORY = [
  { month: 'Jun', seats: 3, storage: 4.2,  api: 12400 },
  { month: 'Jul', seats: 4, storage: 5.8,  api: 18900 },
  { month: 'Aug', seats: 5, storage: 7.1,  api: 24300 },
  { month: 'Sep', seats: 7, storage: 42.3, api: 56700 },
  { month: 'Oct', seats: 7, storage: 63.8, api: 89200 },
  { month: 'Nov', seats: 7, storage: 71.4, api: 97500 },
]

export const CURRENT_USAGE = {
  seats: { used: 7, limit: 25 },
  storage: { used: 71.4, limit: 100, unit: 'GB' },
  api: { used: 97500, limit: 500000, unit: 'calls' },
}

// ─── Audit log ────────────────────────────────────────────────────────────────
export const AUDIT_LOG = [
  { id: 1, action: 'Plan upgraded',        user: 'Alex Carter',  detail: 'Starter → Pro',           at: '2024-09-01T10:22:00Z' },
  { id: 2, action: 'Member invited',       user: 'Alex Carter',  detail: 'drew@acmecorp.com',        at: '2024-11-01T14:05:00Z' },
  { id: 3, action: 'Member invited',       user: 'Morgan Lee',   detail: 'sam@acmecorp.com',         at: '2024-11-10T09:40:00Z' },
  { id: 4, action: 'Role changed',         user: 'Alex Carter',  detail: 'Jordan Kim → billing',     at: '2024-10-15T11:00:00Z' },
  { id: 5, action: 'Payment method added', user: 'Jordan Kim',   detail: 'Visa ending 4242',         at: '2024-09-02T16:30:00Z' },
  { id: 6, action: 'Invoice downloaded',   user: 'Jordan Kim',   detail: 'inv_002',                  at: '2024-11-05T08:15:00Z' },
  { id: 7, action: 'Settings updated',     user: 'Morgan Lee',   detail: 'Billing email changed',    at: '2024-10-20T13:55:00Z' },
]
