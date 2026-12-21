import {
  LayoutDashboard,
  GraduationCap,
  FileText,
  MessageSquare,
  Search,
  LogOut
} from 'lucide-react'

import './SSDDashboard.css'

function StudentDashboard() {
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
            <h2>Student Dashboard</h2>
            <p>Your Campus, Your Support, One Platform.</p>
          </div>

          <div className="ssd-profile">
            <div className="ssd-avatar">
              {user.fullName?.charAt(0)?.toUpperCase() || 'S'}
            </div>

            <div>
              <strong>{user.fullName || 'Student'}</strong>
              <span>Student</span>
            </div>
          </div>
        </header>

        <section className="ssd-content">
          <div className="ssd-welcome">
            <h1>Welcome, {user.fullName || 'Student'}!</h1>
            <p>Your Student Dashboard</p>
            <p>
              Access student support services and stay connected
              with your college through UniCare.
            </p>
          </div>

          <div className="ssd-cards">
            <div>
              <div className="ssd-card-icon">
                <FileText size={27} />
              </div>
              <h3>Letters Request</h3>
              <p>
                Request college-related letters and view your requests.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <MessageSquare size={27} />
              </div>
              <h3>Complaints and Queries</h3>
              <p>
                Submit complaints and ask questions to the college.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <Search size={27} />
              </div>
              <h3>Lost and Found</h3>
              <p>
                Report lost belongings and check found items.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default StudentDashboard
