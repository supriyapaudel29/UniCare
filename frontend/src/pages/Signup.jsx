import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { GraduationCap, Eye, EyeOff } from 'lucide-react'

function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSignup = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        'http://localhost:5000/api/auth/signup',
        {
          fullName: formData.fullName,
          studentId: formData.studentId,
          email: formData.email,
          password: formData.password
        }
      )

      setMessage(response.data.message)

      setTimeout(() => {
        navigate('/')
      }, 1500)

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Registration failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signup-page">

      <section className="signup-brand">
        <div className="brand-logo">
          <GraduationCap size={32} />
          <span>UniCare</span>
        </div>

        <div className="signup-brand-content">
          <span className="welcome-label">STUDENT SERVICE PLATFORM</span>
          <h1>Get Started<br />With UniCare.</h1>
          <p>
            Create your account and access student services
            and support from one convenient platform.
          </p>
        </div>

        <div className="brand-footer">
          Your Campus, Your Support, One Platform.
        </div>
      </section>

      <section className="signup-form-section">
        <div className="signup-form-container">

          <div className="mobile-logo">
            <GraduationCap size={30} />
            <span>UniCare</span>
          </div>

          <div className="signup-heading">
            <h2>Create Account</h2>
            <p>Enter your details to register as a student.</p>
          </div>

          <form onSubmit={handleSignup}>

            <div className="signup-form-group">
              <label htmlFor="fullname">Full Name</label>
              <input
                type="text"
                id="fullname"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-form-group">
              <label htmlFor="studentid">Student ID</label>
              <input
                type="text"
                id="studentid"
                name="studentId"
                placeholder="Enter your student ID"
                value={formData.studentId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-form-group">
              <label htmlFor="signup-email">Email Address</label>
              <input
                type="email"
                id="signup-email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-form-group">
              <label htmlFor="signup-password">Password</label>
              <div className="signup-password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="signup-password"
                  name="password"
                  placeholder="Create a password"
                  minLength={8}
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="signup-form-group">
              <label htmlFor="confirm-password">Confirm Password</label>
              <div className="signup-password-input">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirm-password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  minLength={8}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
            {message && <p style={{ color: 'green', fontSize: '14px' }}>{message}</p>}

            <button
              type="submit"
              className="signup-button"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

          </form>

          <div className="signup-login-link">
            Already have an account? <Link to="/">Sign In</Link>
          </div>

          <p className="signup-note">
            © 2026 UniCare. All rights reserved.
          </p>

        </div>
      </section>

    </div>
  )
}

export default Signup
