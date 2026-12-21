import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Eye, EyeOff, LockKeyhole, GraduationCap } from 'lucide-react'

function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleChangePassword = async (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match.')
      return
    }

    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters long.')
      return
    }

    setLoading(true)

    try {
      const token = localStorage.getItem('token')

      await axios.put(
        'http://localhost:5000/api/auth/change-password',
        {
          currentPassword,
          newPassword
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const user = JSON.parse(localStorage.getItem('user') || '{}')

      const updatedUser = {
        ...user,
        mustChangePassword: false
      }

      localStorage.setItem('user', JSON.stringify(updatedUser))

      setSuccess('Password changed successfully! Redirecting...')

      if (user.accountType === 'superadmin') {
        navigate('/dashboard/super-admin')
      } else if (user.accountType === 'admin') {
        if (user.role === 'rte') {
          navigate('/dashboard/rte')
        } else if (user.role === 'ssd') {
          navigate('/dashboard/ssd')
        } else if (user.role === 'pat') {
          navigate('/dashboard/pat')
        } else {
          navigate('/dashboard/additional-role')
        }
      } else if (user.accountType === 'user') {
        if (user.role === 'student') {
          navigate('/dashboard/student')
        } else if (user.role === 'parent') {
          navigate('/dashboard/parent')
        }
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to change password. Please try again.'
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
          <span className="welcome-label">ACCOUNT SECURITY</span>
          <h1>Secure Your<br />Account.</h1>
          <p>
            Create a new password to keep your UniCare account secure.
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
            <LockKeyhole size={30} />
            <h2>Change Password</h2>
            <p>
              Please change your temporary password to continue.
            </p>
          </div>

          <form onSubmit={handleChangePassword}>

            <div className="form-group">
              <label>Current Password</label>
              <div className="password-input">
                <input
                  type={showCurrent ? 'text' : 'password'}
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowCurrent(!showCurrent)}
                >
                  {showCurrent ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>New Password</label>
              <div className="password-input">
                <input
                  type={showNew ? 'text' : 'password'}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowNew(!showNew)}
                >
                  {showNew ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Confirm New Password</label>
              <div className="password-input">
                <input
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <p style={{
                color: 'red',
                fontSize: '14px',
                marginBottom: '12px'
              }}>
                {error}
              </p>
            )}

            {success && (
              <p style={{
                color: 'green',
                fontSize: '14px',
                marginBottom: '12px'
              }}>
                {success}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? 'Changing Password...' : 'Change Password'}
            </button>

          </form>

          <p className="login-note">
            © 2026 UniCare. All rights reserved.
          </p>

        </div>
      </section>
    </div>
  )
}

export default ChangePassword
