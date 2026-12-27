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
  Building2,
  ChevronDown,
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
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const [departments, setDepartments] = useState([])

  // Department and Department Admin form
  const [formData, setFormData] = useState({
    departmentName: '',
    fullName: '',
    email: '',
    password: ''
  })

  // SSD Admin form
  const [userFormData, setUserFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    studentId: '',
    role: 'student'
  })

  // Fetch departments
  const fetchDepartments = async () => {
    try {
      const token = localStorage.getItem('token')

      const response = await axios.get(
        'http://localhost:5000/api/auth/departments',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setDepartments(response.data.departments || [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load departments.'
      )
    }
  }

  useEffect(() => {
    if (isSuperAdmin) {
      fetchDepartments()
    }
  }, [])

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  // Open sidebar page
  const openPage = (page) => {
    setActivePage(page)
    setMessage('')
    setError('')
    setShowPassword(false)
    setShowProfileMenu(false)
  }

  // Department form change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // SSD form change
  const handleUserChange = (e) => {
    setUserFormData({
      ...userFormData,
      [e.target.name]: e.target.value
    })
  }

  // CREATE DEPARTMENT AND DEPARTMENT ADMIN
  const handleCreateDepartment = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')
    setError('')

    try {
      const token = localStorage.getItem('token')

      // Step 1: Create Department
      const departmentResponse = await axios.post(
        'http://localhost:5000/api/auth/departments',
        {
          name: formData.departmentName.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const departmentId = departmentResponse.data.department._id

      // Step 2: Create Department Admin
      const adminResponse = await axios.post(
        'http://localhost:5000/api/auth/admins',
        {
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          role: 'department_admin',
          departmentId
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(
        'Department and Department Admin created successfully!'
      )

      setFormData({
        departmentName: '',
        fullName: '',
        email: '',
        password: ''
      })

      setShowPassword(false)

      await fetchDepartments()

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create department and admin account.'
      )
    } finally {
      setLoading(false)
    }
  }

  // CREATE STUDENT OR PARENT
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
    department_admin: 'Department Administrator',
    student: 'Student',
    parent: 'Parent'
  }

  return (
    <div className="ssd-layout">

      {/* SIDEBAR */}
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
              className={activePage === 'create-department' ? 'active' : ''}
              onClick={() => openPage('create-department')}
            >
              <Building2 size={19} />
              Create Department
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

      {/* MAIN CONTENT */}
      <main className="ssd-main">

        {/* HEADER */}
        <header className="ssd-header">

          <div>
            <h2>
              {activePage === 'dashboard'
                ? 'Dashboard'
                : activePage === 'create-department'
                  ? 'Create Department'
                  : 'Create User Account'}
            </h2>

            <p>Your Campus, Your Support, One Platform.</p>
          </div>

          {/* PROFILE DROPDOWN */}
          <div style={{ position: 'relative' }}>

            <button
              type="button"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >

              <div className="ssd-profile">

                <div className="ssd-avatar">
                  {user.fullName?.charAt(0)?.toUpperCase() || 'U'}
                </div>

                <div>
                  <strong>{user.fullName || 'UniCare User'}</strong>
                  <span>{roleName[user.role] || user.role}</span>
                </div>

              </div>

              <ChevronDown size={18} />

            </button>

            {showProfileMenu && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 10px)',
                  right: 0,
                  width: '210px',
                  background: '#FFFFFF',
                  border: '1px solid #E1EBD2',
                  borderRadius: '10px',
                  padding: '8px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.12)',
                  zIndex: 100
                }}
              >

                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false)
                    navigate('/change-password')
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '12px',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    textAlign: 'left'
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

          {/* DASHBOARD HOME */}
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
                      Create departments and their administrator accounts.
                    </p>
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

          {/* CREATE DEPARTMENT */}
          {activePage === 'create-department' && isSuperAdmin && (
            <div className="ssd-form-card">

              <h2>Create Department</h2>

              <p>
                Enter department and administrator details.
              </p>

              {message && <div className="ssd-success">{message}</div>}
              {error && <div className="ssd-error">{error}</div>}

              <form onSubmit={handleCreateDepartment}>

                <label>Department Name</label>

                <input
                  type="text"
                  name="departmentName"
                  placeholder="Enter department name"
                  value={formData.departmentName}
                  onChange={handleChange}
                  required
                />

                <label>Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter admin full name"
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

                <button type="submit" disabled={loading}>
                  {loading ? 'Creating...' : 'Create Department'}
                </button>

              </form>

          

            </div>
          )}

          {/* CREATE STUDENT / PARENT - SSD ADMIN */}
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
