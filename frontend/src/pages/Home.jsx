import {
  GraduationCap,
  FileText,
  Clock,
  CalendarCheck,
  Search,
  MessageCircle,
  HeartHandshake,
  LogOut,
  ArrowRight
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const navigate = useNavigate()

  const services = [
    { title: 'Letters Request', description: 'Request your college letters.', icon: FileText },
    { title: 'Late Slip', description: 'Submit your late arrival request.', icon: Clock },
    { title: 'Attendance', description: 'View your attendance information.', icon: CalendarCheck },
    { title: 'Lost & Found', description: 'Report or find lost belongings.', icon: Search },
    { title: 'Complaints / Queries', description: 'Share your concerns with SSD.', icon: MessageCircle },
    { title: 'Counselling', description: 'Get student support and guidance.', icon: HeartHandshake }
  ]

  return (
    <div className="home-page">
      <header className="home-navbar">
        <div className="home-logo">
          <GraduationCap size={30} />
          <span>UniCare</span>
        </div>

        <button className="logout-button" onClick={() => navigate('/')}>
          <LogOut size={17} />
          Logout
        </button>
      </header>

      <main className="home-content">
        <section className="home-banner">
          <span className="home-label">STUDENT SERVICE PLATFORM</span>
          <h1>Your Campus,<br />Your Support.</h1>
          <p>
            Access your student support services easily, all in one place.
          </p>
        </section>

        <section className="services-section">
          <div className="services-heading">
            <div>
              <h2>Welcome to UniCare! 👋</h2>
              <p>Explore the services available to you.</p>
            </div>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon

              return (
                <div className="service-card" key={index}>
                  <div className="service-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <span className="service-explore">
                    Explore service <ArrowRight size={15} />
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        <footer className="home-footer">
          Your Campus, Your Support, One Platform.
          <p>© 2026 UniCare. All rights reserved.</p>
        </footer>
      </main>
    </div>
  )
}

export default Home
