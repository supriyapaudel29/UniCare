import {
  LayoutDashboard,
  GraduationCap,
  Users,
  MessageSquare,
  CalendarCheck,
  LogOut
} from 'lucide-react'

import './SSDDashboard.css'

function ParentDashboard() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  return (
    <div className="ssd-layout">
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

      <main className="ssd-main">
        <header className="ssd-header">
          <div>
            <h2>Parent Dashboard</h2>
            <p>Your Campus, Your Support, One Platform.</p>
          </div>

          <div className="ssd-profile">
            <div className="ssd-avatar">
              {user.fullName?.charAt(0)?.toUpperCase() || 'P'}
            </div>
            <div>
              <strong>{user.fullName || 'Parent'}</strong>
              <span>Parent</span>
            </div>
          </div>
        </header>

        <section className="ssd-content">
          <div className="ssd-welcome">
            <h1>Welcome, {user.fullName || 'Parent'}!</h1>
            <p>Your Parent Dashboard</p>
            <p>
              Stay connected with your child's college support
              services and follow their progress through UniCare.
            </p>
          </div>

          <div className="ssd-cards">
            <div>
              <div className="ssd-card-icon">
                <Users size={27} />
              </div>
              <h3>Student Information</h3>
              <p>
                View information related to your linked student.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <CalendarCheck size={27} />
              </div>
              <h3>Attendance</h3>
              <p>
                Stay informed about your child's attendance.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <MessageSquare size={27} />
              </div>
              <h3>Communication</h3>
              <p>
                Stay connected with the college support department.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ParentDashboard
