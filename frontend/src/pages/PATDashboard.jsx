import {
  LayoutDashboard,
  GraduationCap,
  Users,
  MessageSquare,
  LogOut
} from 'lucide-react'

import './SSDDashboard.css'

function PATDashboard() {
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
            <h2>PAT Dashboard</h2>
            <p>Your Campus, Your Support, One Platform.</p>
          </div>

          <div className="ssd-profile">
            <div className="ssd-avatar">
              {user.fullName?.charAt(0)?.toUpperCase() || 'P'}
            </div>

            <div>
              <strong>{user.fullName || 'PAT Admin'}</strong>
              <span>PAT Administrator</span>
            </div>
          </div>
        </header>

        <section className="ssd-content">
          <div className="ssd-welcome">
            <h1>Welcome to UniCare!</h1>
            <p>PAT Administration Dashboard</p>
            <p>
              Manage and access PAT-related student support services
              through this platform.
            </p>
          </div>

          <div className="ssd-cards">
            <div>
              <div className="ssd-card-icon">
                <GraduationCap size={27} />
              </div>
              <h3>Student Support</h3>
              <p>
                Access student support information and activities.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <Users size={27} />
              </div>
              <h3>Student Follow-up</h3>
              <p>
                Coordinate student follow-up and support activities.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <MessageSquare size={27} />
              </div>
              <h3>PAT Services</h3>
              <p>
                Access PAT-related information and activities.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default PATDashboard
