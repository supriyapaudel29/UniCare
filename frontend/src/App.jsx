import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import RTEDashboard from './pages/RTEDashboard'
import PATDashboard from './pages/PATDashboard'

import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <Routes>

      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Public Signup Disabled */}
      <Route
        path="/signup"
        element={<Navigate to="/" replace />}
      />

      {/* Existing Home */}
      <Route path="/home" element={<Home />} />

      {/* Super Admin */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['superadmin:superadmin']} />
        }
      >
        <Route
          path="/dashboard/super-admin"
          element={<Dashboard />}
        />
      </Route>

      {/* RTE Admin */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['admin:rte']} />
        }
      >
        <Route
          path="/dashboard/rte"
          element={<RTEDashboard />}
        />
      </Route>

      {/* SSD Admin */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['admin:ssd']} />
        }
      >
        <Route
          path="/dashboard/ssd"
          element={<Dashboard />}
        />
      </Route>

      {/* PAT Admin */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['admin:pat']} />
        }
      >
        <Route
          path="/dashboard/pat"
          element={<PATDashboard />}
        />
      </Route>

      {/* Student */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['user:student']} />
        }
      >
        <Route
          path="/dashboard/student"
          element={<Dashboard />}
        />
      </Route>

      {/* Parent */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['user:parent']} />
        }
      >
        <Route
          path="/dashboard/parent"
          element={<Dashboard />}
        />
      </Route>

      {/* Invalid URL */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  )
}

export default App
