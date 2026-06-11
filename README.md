# BillFlow — Role-Based SaaS Billing Portal

A production-ready billing portal built with React, React Router, Recharts, and Tailwind CSS.

## Features

- **Role-based access control** — Owner, Admin, Billing, Member roles with permission guards
- **Overview dashboard** — Stats, API usage charts, resource gauges, recent invoices
- **Billing management** — Plan selection, payment method, billing address, cancel flow
- **Team members** — Invite, role-change, remove, search, status badges
- **Invoices** — Filter by status, PDF download, totals summary
- **Usage analytics** — Bar/line charts for API, storage, and seat usage over 6 months
- **Settings + audit log** — Org settings, danger zone, timestamped activity trail
- **Role switcher** — Bottom of sidebar lets you preview any role instantly (dev tool)

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Role permissions

| Role    | Billing | Members | Settings | Analytics |
|---------|---------|---------|----------|-----------|
| Owner   | ✅      | ✅      | ✅       | ✅        |
| Admin   | ❌      | ✅      | ✅       | ✅        |
| Billing | ✅      | ❌      | ❌       | ✅        |
| Member  | ❌      | ❌      | ❌       | ✅        |

Use the **Preview role** switcher at the bottom of the sidebar to test each role.

## Project structure

```
src/
├── components/
│   ├── Sidebar.jsx      # Nav, role switcher, user info
│   └── UI.jsx           # StatCard, UsageBar, Modal, Badge, etc.
├── data/
│   └── mockData.js      # Plans, members, invoices, usage, audit log
├── hooks/
│   └── useAuth.jsx      # AuthContext, can() helper, role switcher
├── pages/
│   ├── Overview.jsx     # Dashboard
│   ├── Billing.jsx      # Subscription & payment
│   ├── Members.jsx      # Team management
│   ├── Invoices.jsx     # Invoice list
│   ├── Usage.jsx        # Usage charts
│   └── Settings.jsx     # Org settings & audit log
├── utils/
│   └── helpers.js       # fmt, cn, STATUS_STYLES, ROLE_STYLES
├── App.jsx
├── main.jsx
└── index.css
```

## Tech stack

- **React 18** + React Router v6
- **Tailwind CSS** v3
- **Recharts** for charts
- **Lucide React** for icons
- **Vite** for bundling

## Customisation

- Edit `src/data/mockData.js` to change plans, members, invoices
- Edit `src/hooks/useAuth.jsx` to connect real auth
- Replace mock data fetches with API calls in each page component
