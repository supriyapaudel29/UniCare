import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import StudentDashboard from './pages/StudentDashboard'
import ParentDashboard from './pages/ParentDashboard'
import RTEDashboard from './pages/RTEDashboard'
import PATDashboard from './pages/PATDashboard'

import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Navigate to="/" replace />} />
      <Route path="/home" element={<Home />} />

      <Route element={<ProtectedRoute allowedRoles={['superadmin:superadmin']} />}>
        <Route path="/dashboard/super-admin" element={<Dashboard />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['admin:rte']} />}>
        <Route path="/dashboard/rte" element={<RTEDashboard />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['admin:ssd']} />}>
        <Route path="/dashboard/ssd" element={<Dashboard />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['admin:pat']} />}>
        <Route path="/dashboard/pat" element={<PATDashboard />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['user:student']} />}>
        <Route path="/dashboard/student" element={<StudentDashboard />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={['user:parent']} />}>
        <Route path="/dashboard/parent" element={<ParentDashboard />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
