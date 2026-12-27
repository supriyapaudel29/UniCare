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

  // Department list
  const [departments, setDepartments] = useState([])

  // Department form
  const [departmentName, setDepartmentName] = useState('')
  const [departmentLoading, setDepartmentLoading] = useState(false)

  // Profile dropdown
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  // Super Admin form
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    role: 'ssd',
    departmentId: ''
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

  // Super Admin form change
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'role' && value !== 'department_admin'
        ? { departmentId: '' }
        : {})
    }))
  }

  // SSD form change
  const handleUserChange = (e) => {
    setUserFormData({
      ...userFormData,
      [e.target.name]: e.target.value
    })
  }

  // CREATE DEPARTMENT
  const handleCreateDepartment = async (e) => {
    e.preventDefault()

    setDepartmentLoading(true)
    setMessage('')
    setError('')

    try {
      const token = localStorage.getItem('token')

      const response = await axios.post(
        'http://localhost:5000/api/auth/departments',
        {
          name: departmentName.trim()
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(
        response.data.message || 'Department created successfully!'
      )

      setDepartmentName('')

      await fetchDepartments()

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create department.'
      )
    } finally {
      setDepartmentLoading(false)
    }
  }

  // CREATE ADMIN ACCOUNT
  const handleSubmit = async (e) => {
    e.preventDefault()

    setLoading(true)
    setMessage('')
    setError('')

    try {
      const token = localStorage.getItem('token')

      const response = await axios.post(
        'http://localhost:5000/api/auth/admins',
        {
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          departmentId:
            formData.role === 'department_admin'
              ? formData.departmentId
              : undefined
        },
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
        role: 'ssd',
        departmentId: ''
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
            <>
              <button
                className={activePage === 'create-department' ? 'active' : ''}
                onClick={() => openPage('create-department')}
              >
                <Building2 size={19} />
                Create Department
              </button>

              <button
                className={activePage === 'create-admin' ? 'active' : ''}
                onClick={() => openPage('create-admin')}
              >
                <UserPlus size={19} />
                Create Admin
              </button>
            </>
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
                  : activePage === 'create-admin'
                    ? 'Create Admin Account'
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
                  onClick={() => navigate('/change-password')}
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

                <button
                  type="button"
                  onClick={handleLogout}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    padding: '12px',
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: '#D32F2F'
                  }}
                >
                  <LogOut size={18} />
                  Logout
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
                      Create departments and administrator accounts.
                    </p>

                    <button
                      className="super-admin-action"
                      onClick={() => openPage('create-department')}
                    >
                      Create Department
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

          {/* CREATE DEPARTMENT */}
          {activePage === 'create-department' && isSuperAdmin && (
            <div className="ssd-form-card">

              <h2>Create Department</h2>

              <p>
                Create a new department for UniCare.
              </p>

              {message && <div className="ssd-success">{message}</div>}
              {error && <div className="ssd-error">{error}</div>}

              <form onSubmit={handleCreateDepartment}>

                <label>Department Name</label>

                <input
                  type="text"
                  placeholder="Enter department name"
                  value={departmentName}
                  onChange={(e) => setDepartmentName(e.target.value)}
                  required
                />

                <button type="submit" disabled={departmentLoading}>
                  {departmentLoading
                    ? 'Creating Department...'
                    : 'Create Department'}
                </button>

              </form>

              <div style={{ marginTop: '25px' }}>

                <h3>Existing Departments</h3>

                {departments.length === 0 ? (
                  <p>No departments created yet.</p>
                ) : (
                  <ul style={{ paddingLeft: '20px' }}>
                    {departments.map((department) => (
                      <li key={department._id} style={{ marginBottom: '8px' }}>
                        {department.name}
                      </li>
                    ))}
                  </ul>
                )}

              </div>

            </div>
          )}

          {/* CREATE ADMIN */}
          {activePage === 'create-admin' && isSuperAdmin && (
            <div className="ssd-form-card">

              <h2>Create Admin Account</h2>

              <p>
                Create an administrator account for RTE, SSD, PAT or a department.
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

                <label>Admin Type</label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="rte">RTE Admin</option>
                  <option value="ssd">SSD Admin</option>
                  <option value="pat">PAT Admin</option>
                  <option value="department_admin">Department Admin</option>
                </select>

                {formData.role === 'department_admin' && (
                  <>
                    <label>Select Department</label>

                    <select
                      name="departmentId"
                      value={formData.departmentId}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a department</option>

                      {departments.map((department) => (
                        <option
                          key={department._id}
                          value={department._id}
                        >
                          {department.name}
                        </option>
                      ))}
                    </select>

                    {departments.length === 0 && (
                      <p style={{ color: '#D32F2F' }}>
                        Please create a department first.
                      </p>
                    )}
                  </>
                )}

                <button
                  type="submit"
                  disabled={
                    loading ||
                    (formData.role === 'department_admin' &&
                      !formData.departmentId)
                  }
                >
                  {loading ? 'Creating Account...' : 'Create Admin'}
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
