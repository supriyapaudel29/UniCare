import { useNavigate } from 'react-router-dom'
import { ShieldCheck, Users, UserRound } from 'lucide-react'
import './RoleSelection.css'

function RoleSelection() {
  const navigate = useNavigate()

  return (
    <div className="role-selection-page">
      <div className="role-selection-container">
        <h1>Welcome to UniCare</h1>
        <p>Select your account type to continue.</p>

        <div className="role-options">
          <button onClick={() => navigate('/dashboard/super-admin')}>
            <ShieldCheck size={32} />
            <h2>Super Admin</h2>
            <span>Continue as Super Admin</span>
          </button>

          <button onClick={() => navigate('/select-admin-role')}>
            <Users size={32} />
            <h2>Admin</h2>
            <span>RTE, SSD or PAT</span>
          </button>

          <button onClick={() => navigate('/select-user-role')}>
            <UserRound size={32} />
            <h2>User</h2>
            <span>Student or Parent</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default RoleSelection
