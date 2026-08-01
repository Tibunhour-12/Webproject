import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../hook/Auth'
import { ADMIN_EMAILS } from '../config/admin'

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-slate-500">Loading...</p>
      </div>
    )
  }

  if (!user || !ADMIN_EMAILS.includes(user.email)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default AdminRoute