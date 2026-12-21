import { GraduationCap, LayoutDashboard, LogOut, Users, ShieldCheck } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import './SSDDashboard.css'

function AdditionalRoleDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  // Only custom Admin roles can access this dashboard
  const defaultRoles = ['rte', 'ssd', 'pat']

  if (
    user.accountType !== 'admin' ||
    defaultRoles.includes(user.role)
  ) {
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
          <button className="active">
            <LayoutDashboard size={19} />
            Dashboard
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
            <h2>Dashboard</h2>
            <p>Your Campus, Your Support, One Platform.</p>
          </div>

          <div className="ssd-profile">

            <div className="ssd-avatar">
              {user.fullName?.charAt(0)?.toUpperCase() || 'U'}
            </div>

            <div>
              <strong>{user.fullName || 'UniCare User'}</strong>
              <span>{formatRole(user.role)} Administrator</span>
            </div>

          </div>

        </header>

        <section className="ssd-content">

          <div className="ssd-welcome">
            <h1>Welcome to UniCare!</h1>

            <p>
              Welcome to your {formatRole(user.role)} department dashboard.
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
                You are logged in as a {formatRole(user.role)} Administrator.
              </p>
            </div>

          </div>

        </section>

      </main>

    </div>
  )
}

export default AdditionalRoleDashboard
