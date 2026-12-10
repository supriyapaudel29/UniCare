import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Eye, EyeOff, GraduationCap } from 'lucide-react'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/login',
        {
          email,
          password
        }
      )

      const { token, user } = response.data

      // Save JWT token and user details
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))

      // Redirect according to account type and role
      if (user.accountType === 'superadmin') {
        navigate('/dashboard/super-admin')
      } 
      else if (user.accountType === 'admin') {
        if (user.role === 'rte') {
          navigate('/dashboard/rte')
        } 
        else if (user.role === 'ssd') {
          navigate('/dashboard/ssd')
        } 
        else if (user.role === 'pat') {
          navigate('/dashboard/pat')
        } 
        else {
          setError('Invalid admin role.')
        }
      } 
      else if (user.accountType === 'user') {
        if (user.role === 'student') {
          navigate('/dashboard/student')
        } 
        else if (user.role === 'parent') {
          navigate('/dashboard/parent')
        } 
        else {
          setError('Invalid user role.')
        }
      } 
      else {
        setError('Invalid account details.')
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">

      <section className="login-brand">
        <div className="brand-logo">
          <GraduationCap size={32} />
          <span>UniCare</span>
        </div>

        <div className="brand-content">
          <span className="welcome-label">STUDENT SERVICE PLATFORM</span>
          <h1>Your Campus,<br />Your Support.</h1>
          <p>
            Everything you need for your student support services,
            all in one place.
          </p>
        </div>

        <div className="brand-footer">
          Your Campus, Your Support, One Platform.
        </div>
      </section>

      <section className="login-form-section">
        <div className="login-form-container">

          <div className="mobile-logo">
            <GraduationCap size={30} />
            <span>UniCare</span>
          </div>

          <div className="form-heading">
            <h2>Welcome Back!</h2>
            <p>Please sign in to your account to continue.</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-input">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <p style={{ color: 'red', fontSize: '14px', marginBottom: '12px' }}>
                {error}
              </p>
            )}

            <div className="forgot-password">
              <a href="#forgot-password">Forgot Password?</a>
            </div>

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="signup-link">
            Don't have an account? <Link to="/signup">Create Account</Link>
          </div>

          <p className="login-note">
            © 2026 UniCare. All rights reserved.
          </p>

        </div>
      </section>
    </div>
  )
}

export default Login
