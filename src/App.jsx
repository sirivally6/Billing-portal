import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Billing from './pages/Billing'
import Members from './pages/Members'
import Invoices from './pages/Invoices'
import Usage from './pages/Usage'
import Settings from './pages/Settings'

export default function App() {
  return (
    <AuthProvider>
      <div className="flex h-screen overflow-hidden bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/"         element={<Overview />} />
            <Route path="/billing"  element={<Billing />} />
            <Route path="/members"  element={<Members />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/usage"    element={<Usage />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}
