import React, { createContext, useContext, useState } from 'react'
import { CURRENT_USER, ROLES } from '../data/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(CURRENT_USER)

  const can = (permission) => {
    const role = ROLES[user.role]
    return role?.permissions.includes(permission) ?? false
  }

  const switchRole = (role) => {
    setUser(prev => ({ ...prev, role }))
  }

  return (
    <AuthContext.Provider value={{ user, can, switchRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
