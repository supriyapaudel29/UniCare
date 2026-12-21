import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  UserPlus,
  ShieldCheck,
  LogOut,
  Eye,
  EyeOff,
  Plus,
  X,
  KeyRound
} from 'lucide-react'
import './SSDDashboard.css'

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const navigate = useNavigate()

  const isSuperAdmin =
    user.accountType === 'superadmin' && user.role === 'superadmin'

  const isSSDAdmin =
    user.accountType === 'admin' && user.role === 'ssd'

  const [activePage, setActivePage] = useState('dashboard')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Dynamic Admin Roles
  const [adminRoles, setAdminRoles] = useState([])
  const [showAddRole, setShowAddRole] = useState(false)
  const [newRoleName, setNewRoleName] = useState('')
  const [roleLoading, setRoleLoading] = useState(false)

  // Super Admin form data
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'ssd'
  })

  // SSD Admin form data
  const [userFormData, setUserFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    studentId: '',
    role: 'student'
  })

  // Fetch Admin Roles
  const fetchAdminRoles = async () => {
    try {
      const token = localStorage.getItem('token')

      const response = await axios.get(
        'http://localhost:5000/api/auth/admin-roles',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const roles = response.data.roles || []
      setAdminRoles(roles)

      if (roles.length > 0) {
        setFormData(prev => ({
          ...prev,
          role: prev.role || roles[0].role
        }))
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load Admin roles.'
      )
    }
  }

  useEffect(() => {
    if (isSuperAdmin) {
      fetchAdminRoles()
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  const openPage = (page) => {
    setActivePage(page)
    setMessage('')
    setError('')
    setShowPassword(false)
    setShowAddRole(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleUserChange = (e) => {
    setUserFormData({
      ...userFormData,
      [e.target.name]: e.target.value
    })
  }

  // Create New Admin Role - Super Admin only
  const handleCreateRole = async (e) => {
    e.preventDefault()

    if (!newRoleName.trim()) {
      setError('Please enter a role name.')
      return
    }

    setRoleLoading(true)
    setMessage('')
    setError('')

    try {
      const token = localStorage.getItem('token')

      const response = await axios.post(
        'http://localhost:5000/api/auth/admin-roles',
        {
          displayName: newRoleName.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(
        response.data.message || 'New Admin role created successfully!'
      )

      setNewRoleName('')
      setShowAddRole(false)

      await fetchAdminRoles()

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create Admin role. Please try again.'
      )
    } finally {
      setRoleLoading(false)
    }
  }

  // Create Admin - Super Admin only
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      const token = localStorage.getItem('token')

      const response = await axios.post(
        'http://localhost:5000/api/auth/admins',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(
        response.data.message || 'Admin account created successfully!'
      )

      setFormData({
        fullName: '',
        email: '',
        password: '',
        role: 'ssd'
      })

      setShowPassword(false)

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create admin account. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Create Student or Parent - SSD Admin only
  const handleCreateUser = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      const token = localStorage.getItem('token')

      const response = await axios.post(
        'http://localhost:5000/api/auth/users',
        userFormData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(
        response.data.message || 'User account created successfully!'
      )

      setUserFormData({
        fullName: '',
        email: '',
        password: '',
        studentId: '',
        role: 'student'
      })

      setShowPassword(false)

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create user account. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const roleName = {
    superadmin: 'Super Administrator',
    rte: 'RTE Administrator',
    ssd: 'SSD Administrator',
    pat: 'PAT Administrator',
    student: 'Student',
    parent: 'Parent'
  }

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
            onClick={() => openPage('dashboard')}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          {isSuperAdmin && (
            <button
              className={activePage === 'create-admin' ? 'active' : ''}
              onClick={() => openPage('create-admin')}
            >
              <UserPlus size={19} />
              Create Admin
            </button>
          )}

          {isSSDAdmin && (
            <button
              className={activePage === 'create-user' ? 'active' : ''}
              onClick={() => openPage('create-user')}
            >
              <Users size={19} />
              Create User
            </button>
          )}

          {/* Change Password */}
          <button
            type="button"
            onClick={() => navigate('/change-password')}
          >
            <KeyRound size={19} />
            Change Password
          </button>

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
              {activePage === 'dashboard'
                ? 'Dashboard'
                : activePage === 'create-admin'
                  ? 'Create Admin Account'
                  : 'Create User Account'}
            </h2>

            <p>Your Campus, Your Support, One Platform.</p>
          </div>

          <div className="ssd-profile">

            <div className="ssd-avatar">
              {user.fullName?.charAt(0)?.toUpperCase() || 'U'}
            </div>

            <div>
              <strong>{user.fullName || 'UniCare User'}</strong>
              <span>{roleName[user.role] || user.role}</span>
            </div>

          </div>

        </header>

        <section className="ssd-content">

          {/* Dashboard Home */}
          {activePage === 'dashboard' && (
            <>
              <div className="ssd-welcome">
                <h1>Welcome to UniCare!</h1>

                <p>Your Campus, Your Support, One Platform.</p>

                <p>
                  Access your student support platform from one place.
                </p>
              </div>

              <div className="ssd-cards">

                <div>
                  <div className="ssd-card-icon">
                    <GraduationCap size={27} />
                  </div>

                  <h3>Student Services</h3>

                  <p>
                    A platform for student support and campus services.
                  </p>
                </div>

                <div>
                  <div className="ssd-card-icon">
                    <Users size={27} />
                  </div>

                  <h3>Support and Communication</h3>

                  <p>
                    Connect with the college through student support services.
                  </p>
                </div>

                {isSuperAdmin && (
                  <div>
                    <div className="ssd-card-icon">
                      <ShieldCheck size={27} />
                    </div>

                    <h3>Administration</h3>

                    <p>
                      Create administrator accounts for different departments.
                    </p>

                    <button
                      className="super-admin-action"
                      onClick={() => openPage('create-admin')}
                    >
                      Create Admin
                    </button>
                  </div>
                )}

                {isSSDAdmin && (
                  <div>
                    <div className="ssd-card-icon">
                      <UserPlus size={27} />
                    </div>

                    <h3>User Accounts</h3>

                    <p>
                      Create student and parent accounts for UniCare.
                    </p>

                    <button
                      className="super-admin-action"
                      onClick={() => openPage('create-user')}
                    >
                      Create User
                    </button>
                  </div>
                )}

              </div>
            </>
          )}

          {/* Create Admin - Super Admin */}
          {activePage === 'create-admin' && isSuperAdmin && (
            <div className="ssd-form-card">

              <h2>Create Admin Account</h2>

              <p>
                Create an administrator account for RTE, SSD, PAT or other roles.
              </p>

              {message && <div className="ssd-success">{message}</div>}
              {error && <div className="ssd-error">{error}</div>}

              <form onSubmit={handleSubmit}>

                <label>Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <label>Password</label>

                <div className="password-input-wrapper">

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>

                </div>

                <label>Admin Role</label>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>

                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    style={{ flex: 1 }}
                  >
                    {adminRoles.map((role) => (
                      <option key={role.role} value={role.role}>
                        {role.displayName}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      setShowAddRole(!showAddRole)
                      setNewRoleName('')
                      setError('')
                      setMessage('')
                    }}
                    title="Add new Admin role"
                    style={{
                      width: '42px',
                      height: '42px',
                      minWidth: '42px',
                      border: 'none',
                      borderRadius: '8px',
                      backgroundColor: '#74BF44',
                      color: '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {showAddRole ? <X size={21} /> : <Plus size={21} />}
                  </button>

                </div>

                {/* Add New Role */}
                {showAddRole && (
                  <div style={{
                    marginTop: '15px',
                    padding: '18px',
                    border: '1px solid #E1EBD2',
                    borderRadius: '10px',
                    backgroundColor: '#F8FBF5'
                  }}>

                    <h3 style={{ marginTop: 0 }}>
                      Add New Admin Role
                    </h3>

                    <label>Role Name</label>

                    <input
                      type="text"
                      placeholder="Enter new role name"
                      value={newRoleName}
                      onChange={(e) => setNewRoleName(e.target.value)}
                      required
                    />

                    <button
                      type="button"
                      onClick={handleCreateRole}
                      disabled={roleLoading}
                    >
                      {roleLoading ? 'Adding Role...' : 'Add Role'}
                    </button>

                  </div>
                )}

                <button type="submit" disabled={loading}>
                  {loading ? 'Creating Account...' : 'Create Admin'}
                </button>

              </form>
            </div>
          )}

          {/* Create Student / Parent - SSD Admin */}
          {activePage === 'create-user' && isSSDAdmin && (
            <div className="ssd-form-card">

              <h2>Create User Account</h2>

              <p>
                Create a new student or parent account.
              </p>

              {message && <div className="ssd-success">{message}</div>}
              {error && <div className="ssd-error">{error}</div>}

              <form onSubmit={handleCreateUser}>

                <label>Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter full name"
                  value={userFormData.fullName}
                  onChange={handleUserChange}
                  required
                />

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={userFormData.email}
                  onChange={handleUserChange}
                  required
                />

                <label>Password</label>

                <div className="password-input-wrapper">

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create password"
                    value={userFormData.password}
                    onChange={handleUserChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>

                </div>

                <label>Account Role</label>

                <select
                  name="role"
                  value={userFormData.role}
                  onChange={handleUserChange}
                  required
                >
                  <option value="student">Student</option>
                  <option value="parent">Parent</option>
                </select>

                <label>
                  {userFormData.role === 'student'
                    ? 'Student ID'
                    : 'Linked Student ID'}
                </label>

                <input
                  type="text"
                  name="studentId"
                  placeholder={
                    userFormData.role === 'student'
                      ? 'Enter student ID'
                      : 'Enter the student ID to link parent'
                  }
                  value={userFormData.studentId}
                  onChange={handleUserChange}
                  required
                />

                <button type="submit" disabled={loading}>
                  {loading ? 'Creating Account...' : 'Create User'}
                </button>

              </form>
            </div>
          )}

        </section>
      </main>
    </div>
  )
}

export default Dashboard
