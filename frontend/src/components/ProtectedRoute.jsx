import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute({ allowedRoles }) {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  // Check login
  if (!token || !user) {
    return <Navigate to="/" replace />
  }

  // Check allowed account type and role
  const userRole = `${user.accountType}:${user.role}`

  if (!allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default ProtectedRoute
