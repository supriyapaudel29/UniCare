import { useState, useEffect } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import axios from 'axios'
import {
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Users,
  ShieldCheck,
  Plus,
  ChevronDown,
  KeyRound,
  Mail,
  Lock,
  BriefcaseBusiness
} from 'lucide-react'
import './SSDDashboard.css'

function AdditionalRoleDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const navigate = useNavigate()

  const isDepartmentAdmin =
    user.accountType === 'admin' &&
    user.role === 'department_admin' &&
    Boolean(user.department)

  const defaultRoles = ['rte', 'ssd', 'pat', 'department_admin']

  const isCustomAdmin =
    user.accountType === 'admin' &&
    !defaultRoles.includes(user.role)

  const [activePage, setActivePage] = useState('dashboard')
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const [roleName, setRoleName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [roles, setRoles] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetchingRoles, setFetchingRoles] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  if (!isDepartmentAdmin && !isCustomAdmin) {
    return <Navigate to="/" replace />
  }

  const formatRole = (role) => {
    return role
      ?.split(/[-_\s]+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  const fetchRoles = async () => {
    if (!isDepartmentAdmin) return

    try {
      setFetchingRoles(true)

      const response = await axios.get(
        'http://localhost:5000/api/auth/admin-roles',
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )

      setRoles(response.data.roles || [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to fetch department roles.'
      )
    } finally {
      setFetchingRoles(false)
    }
  }

  useEffect(() => {
    fetchRoles()
  }, [])

  const handleCreateRole = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')

    if (!roleName.trim() || !email.trim() || !password) {
      setError('Please fill in all fields.')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.')
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        'http://localhost:5000/api/auth/admin-roles',
        {
          displayName: roleName.trim(),
          email: email.trim(),
          password
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )

      setMessage(response.data.message)

      setRoleName('')
      setEmail('')
      setPassword('')

      await fetchRoles()

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create role and Admin account.'
      )
    } finally {
      setLoading(false)
    }
  }

  const departmentName = user.departmentName || 'Department'

  return (
    <div className="ssd-layout">

      {/* Sidebar */}
      <aside className="ssd-sidebar">

        <div className="ssd-brand">
          <GraduationCap size={30} />

          <div>
            <h2>UniCare</h2>
            <span>STUDENT SERVICE PLATFORM</span>
          </div>
        </div>

        <nav className="ssd-nav">

          <button
            className={activePage === 'dashboard' ? 'active' : ''}
            onClick={() => setActivePage('dashboard')}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          {isDepartmentAdmin && (
            <button
              className={activePage === 'create-roles' ? 'active' : ''}
              onClick={() => {
                setActivePage('create-roles')
                setMessage('')
                setError('')
              }}
            >
              <Plus size={19} />
              Create Roles
            </button>
          )}

        </nav>

        <button className="ssd-logout" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="ssd-main">

        <header className="ssd-header">

          <div>
            <h2>
              {activePage === 'create-roles'
                ? 'Create Roles'
                : 'Dashboard'}
            </h2>

            <p>Your Campus, Your Support, One Platform.</p>
          </div>

          {/* Profile */}
          <div className="department-profile-wrapper">

            <div
              className="ssd-profile"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{ cursor: 'pointer' }}
            >

              <div className="ssd-avatar">
                {user.fullName?.charAt(0)?.toUpperCase() || 'U'}
              </div>

              <div>
                <strong>{user.fullName || 'UniCare User'}</strong>

                <span>
                  {isDepartmentAdmin
                    ? `${departmentName} Administration`
                    : `${formatRole(user.role)} Administration`}
                </span>
              </div>

              <ChevronDown size={18} />

            </div>

            {showProfileMenu && (
              <div className="department-profile-menu">

                <button
                  onClick={() => {
                    setShowProfileMenu(false)
                    navigate('/change-password')
                  }}
                >
                  <KeyRound size={18} />
                  Change Password
                </button>

              </div>
            )}

          </div>

        </header>

        <section className="ssd-content">

          {/* Dashboard Page */}
          {activePage === 'dashboard' && (
            <>
              <div className="ssd-welcome">

                <h1>Welcome to UniCare!</h1>

                <p>
                  Welcome to your{' '}
                  {isDepartmentAdmin
                    ? `${departmentName} department`
                    : formatRole(user.role)}{' '}
                  dashboard.
                </p>

                <p>
                  Your Campus, Your Support, One Platform.
                </p>

              </div>

              <div className="ssd-cards">

                <div>
                  <div className="ssd-card-icon">
                    <GraduationCap size={27} />
                  </div>

                  <h3>Student Services</h3>

                  <p>
                    Access the student support platform from one place.
                  </p>
                </div>

                <div>
                  <div className="ssd-card-icon">
                    <Users size={27} />
                  </div>

                  <h3>Department Support</h3>

                  <p>
                    Your department dashboard provides a shared space
                    for accessing UniCare services.
                  </p>
                </div>

                <div>
                  <div className="ssd-card-icon">
                    <ShieldCheck size={27} />
                  </div>

                  <h3>Administrator Access</h3>

                  <p>
                    You are logged in as a{' '}
                    {formatRole(user.role)} Administrator.
                  </p>
                </div>

              </div>
            </>
          )}

          {/* Create Roles Page */}
          {activePage === 'create-roles' && isDepartmentAdmin && (
            <div className="create-roles-page">

              <div className="create-roles-heading">
                <div className="create-roles-heading-icon">
                  <BriefcaseBusiness size={25} />
                </div>

                <div>
                  <h1>Create New Role</h1>
                  <p>
                    Create a new role and its Admin account
                    within your department.
                  </p>
                </div>
              </div>

              {/* Create Role Form */}
              <div className="create-role-card">

                <div className="create-role-card-heading">
                  <h2>Role Information</h2>
                  <p>Enter the details below to create a new department role.</p>
                </div>

                <form onSubmit={handleCreateRole} className="create-role-form">

                  <div className="create-role-field">
                    <label>Role Name</label>

                    <div className="create-role-input-wrapper">
                      <BriefcaseBusiness size={19} />

                      <input
                        type="text"
                        placeholder="e.g. IT Administration"
                        value={roleName}
                        onChange={(e) => setRoleName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="create-role-field">
                    <label>Email Address</label>

                    <div className="create-role-input-wrapper">
                      <Mail size={19} />

                      <input
                        type="email"
                        placeholder="Enter email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="create-role-field">
                    <label>Password</label>

                    <div className="create-role-input-wrapper">
                      <Lock size={19} />

                      <input
                        type="password"
                        placeholder="Minimum 8 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                    </div>
                  </div>

                  {message && (
                    <div className="create-role-message success">
                      {message}
                    </div>
                  )}

                  {error && (
                    <div className="create-role-message error">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="create-role-submit"
                    disabled={loading}
                  >
                    <Plus size={19} />
                    {loading ? 'Creating...' : 'Create Role'}
                  </button>

                </form>

              </div>

              {/* Existing Roles */}
              <div className="department-roles-card">

                <div className="department-roles-heading">
                  <div>
                    <h2>Existing Department Roles</h2>
                    <p>Roles currently available in your department.</p>
                  </div>

                  <span className="department-roles-count">
                    {roles.length} Roles
                  </span>
                </div>

                {fetchingRoles ? (
                  <p className="department-roles-empty">
                    Loading roles...
                  </p>
                ) : roles.length === 0 ? (
                  <p className="department-roles-empty">
                    No custom roles created yet.
                  </p>
                ) : (
                  <div className="department-roles-list">

                    {roles.map((role) => (
                      <div
                        key={role._id}
                        className="department-role-item"
                      >
                        <div className="department-role-icon">
                          <ShieldCheck size={20} />
                        </div>

                        <div className="department-role-info">
                          <strong>{role.displayName}</strong>
                          <span>{formatRole(role.role)}</span>
                        </div>
                      </div>
                    ))}

                  </div>
                )}

              </div>

            </div>
          )}

        </section>

      </main>

    </div>
  )
}

export default AdditionalRoleDashboard
