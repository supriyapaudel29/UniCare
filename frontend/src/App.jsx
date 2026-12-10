import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

// Temporary Dashboard Component
function Dashboard({ title }) {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  return (
    <div style={{ padding: '40px' }}>
      <h1>Welcome to UniCare</h1>
      <h2>{title}</h2>
      <p>Welcome, {user.fullName}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  )
}

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home" element={<Home />} />

      {/* Super Admin */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['superadmin:superadmin']} />
        }
      >
        <Route
          path="/dashboard/super-admin"
          element={<Dashboard title="Super Admin Dashboard" />}
        />
      </Route>

      {/* RTE Admin */}
      <Route
        element={<ProtectedRoute allowedRoles={['admin:rte']} />}
      >
        <Route
          path="/dashboard/rte"
          element={<Dashboard title="RTE Admin Dashboard" />}
        />
      </Route>

      {/* SSD Admin */}
      <Route
        element={<ProtectedRoute allowedRoles={['admin:ssd']} />}
      >
        <Route
          path="/dashboard/ssd"
          element={<Dashboard title="SSD Admin Dashboard" />}
        />
      </Route>

      {/* PAT Admin */}
      <Route
        element={<ProtectedRoute allowedRoles={['admin:pat']} />}
      >
        <Route
          path="/dashboard/pat"
          element={<Dashboard title="PAT Admin Dashboard" />}
        />
      </Route>

      {/* Student */}
      <Route
        element={<ProtectedRoute allowedRoles={['user:student']} />}
      >
        <Route
          path="/dashboard/student"
          element={<Dashboard title="Student Dashboard" />}
        />
      </Route>

      {/* Parent */}
      <Route
        element={<ProtectedRoute allowedRoles={['user:parent']} />}
      >
        <Route
          path="/dashboard/parent"
          element={<Dashboard title="Parent Dashboard" />}
        />
      </Route>

      {/* Unknown Routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
