import {
  LayoutDashboard,
  GraduationCap,
  Users,
  FileText,
  LogOut
} from 'lucide-react'

import './SSDDashboard.css'

function RTEDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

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
            <h2>RTE Dashboard</h2>
            <p>Your Campus, Your Support, One Platform.</p>
          </div>

          <div className="ssd-profile">
            <div className="ssd-avatar">
              {user.fullName?.charAt(0)?.toUpperCase() || 'R'}
            </div>

            <div>
              <strong>{user.fullName || 'RTE Admin'}</strong>
              <span>RTE Administrator</span>
            </div>
          </div>
        </header>

        <section className="ssd-content">
          <div className="ssd-welcome">
            <h1>Welcome to UniCare!</h1>
            <p>RTE Administration Dashboard</p>
            <p>
              Manage and access RTE-related services through this platform.
            </p>
          </div>

          <div className="ssd-cards">
            <div>
              <div className="ssd-card-icon">
                <GraduationCap size={27} />
              </div>
              <h3>Student Services</h3>
              <p>
                Access student-related information and services.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <Users size={27} />
              </div>
              <h3>Student Support</h3>
              <p>
                View and coordinate student support activities.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <FileText size={27} />
              </div>
              <h3>RTE Services</h3>
              <p>
                Access RTE-related information and activities.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default RTEDashboard
