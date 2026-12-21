import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute({ allowedRoles, allowPasswordChange = false }) {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  // Check login
  if (!token || !user) {
    return <Navigate to="/" replace />
  }

  // Force first-time password change
  if (user.mustChangePassword && !allowPasswordChange) {
    return <Navigate to="/change-password" replace />
  }

  // Check allowed account type and role when specified
  if (allowedRoles) {
    const userRole = `${user.accountType}:${user.role}`

    if (!allowedRoles.includes(userRole)) {
      return <Navigate to="/" replace />
    }
  }

  return <Outlet />
}

export default ProtectedRoute
