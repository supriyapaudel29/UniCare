import {
  LayoutDashboard,
  GraduationCap,
  Users,
  LogOut
} from 'lucide-react'

function SSDDashboard() {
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
            <span>SSD ADMIN</span>
          </div>
        </div>

        <nav className="ssd-nav">
          <button className="active" type="button">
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
            <h2>Dashboard</h2>
            <p>Student Service Department</p>
          </div>

          <div className="ssd-profile">
            <div className="ssd-avatar">
              {user.fullName?.charAt(0)?.toUpperCase() || 'A'}
            </div>
            <div>
              <strong>{user.fullName || 'SSD Admin'}</strong>
              <span>SSD Administrator</span>
            </div>
          </div>
        </header>

        <section className="ssd-content">
          <div className="ssd-welcome">
            <h1>Welcome to UniCare!</h1>
            <p>
              Your Campus, Your Support, One Platform.
            </p>
            <p>
              Manage and monitor student support services from one place.
            </p>
          </div>

          <div className="ssd-cards">
            <div>
              <div className="ssd-card-icon">
                <GraduationCap size={27} />
              </div>
              <h3>Student Services</h3>
              <p>
                A central platform for student support and campus services.
              </p>
            </div>

            <div>
              <div className="ssd-card-icon">
                <Users size={27} />
              </div>
              <h3>Parent Support</h3>
              <p>
                Support and communication between parents and the college.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default SSDDashboard
