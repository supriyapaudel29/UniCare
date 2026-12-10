import { useState } from 'react'
import axios from 'axios'
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  UserPlus,
  ShieldCheck,
  LogOut,
  Eye,
  EyeOff
} from 'lucide-react'
import './SSDDashboard.css'

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const isSuperAdmin =
    user.accountType === 'superadmin' && user.role === 'superadmin'

  const isSSDAdmin =
    user.accountType === 'admin' && user.role === 'ssd'

  const [activePage, setActivePage] = useState('dashboard')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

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
                Create an administrator account for RTE, SSD or PAT.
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

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="rte">RTE Admin</option>
                  <option value="ssd">SSD Admin</option>
                  <option value="pat">PAT Admin</option>
                </select>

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
