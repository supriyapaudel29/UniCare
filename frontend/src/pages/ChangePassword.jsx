import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {
  GraduationCap,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft
} from 'lucide-react'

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

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const getDashboardPath = () => {
    if (user.accountType === 'superadmin') {
      return '/dashboard/super-admin'
    }

    if (user.accountType === 'admin') {
      if (user.role === 'ssd') return '/dashboard/ssd'
      if (user.role === 'rte') return '/dashboard/rte'
      if (user.role === 'pat') return '/dashboard/pat'

      return '/dashboard/additional-role'
    }

    if (user.accountType === 'user') {
      if (user.role === 'student') return '/dashboard/student'
      if (user.role === 'parent') return '/dashboard/parent'
    }

    return '/'
  }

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

    if (currentPassword === newPassword) {
      setError('New password must be different from current password.')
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

      const updatedUser = {
        ...user,
        mustChangePassword: false
      }

      localStorage.setItem('user', JSON.stringify(updatedUser))

      setSuccess('Password changed successfully!')

      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')

      setTimeout(() => {
        navigate(getDashboardPath())
      }, 1200)

    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to change password. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 42px 12px 14px',
    border: '1px solid #D8DED5',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    backgroundColor: '#FFFFFF'
  }

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#333333'
  }

  const passwordField = (
    label,
    value,
    setValue,
    show,
    setShow,
    placeholder
  ) => (
    <div style={{ marginBottom: '20px' }}>
      <label style={labelStyle}>{label}</label>

      <div style={{ position: 'relative' }}>
        <input
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          required
          minLength={label === 'Current Password' ? undefined : 8}
          style={inputStyle}
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? 'Hide password' : 'Show password'}
          style={{
            position: 'absolute',
            right: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            color: '#606163',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          {show ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </div>
  )

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#F5F7F3',
        padding: '30px 20px',
        boxSizing: 'border-box'
      }}
    >
      {/* Header */}
      <header
        style={{
          maxWidth: '1000px',
          margin: '0 auto 35px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          color: '#3F5A56'
        }}
      >
        <GraduationCap size={32} />
        <div>
          <h2 style={{ margin: 0, fontSize: '23px' }}>UniCare</h2>
          <span style={{ fontSize: '11px', letterSpacing: '1px' }}>
            STUDENT SERVICE PLATFORM
          </span>
        </div>
      </header>

      {/* Main Form */}
      <main
        style={{
          maxWidth: '550px',
          width: '100%',
          margin: '0 auto',
          backgroundColor: '#FFFFFF',
          padding: '32px',
          borderRadius: '12px',
          boxShadow: '0 3px 15px rgba(0,0,0,0.06)',
          boxSizing: 'border-box'
        }}
      >
        <button
          type="button"
          onClick={() => navigate(getDashboardPath())}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            border: 'none',
            background: 'transparent',
            color: '#606163',
            cursor: 'pointer',
            padding: 0,
            marginBottom: '25px',
            fontSize: '14px'
          }}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '10px',
              backgroundColor: '#E1EBD2',
              color: '#3F5A56',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '15px'
            }}
          >
            <LockKeyhole size={25} />
          </div>

          <h1 style={{ margin: '0 0 8px', fontSize: '25px', color: '#181818' }}>
            Change Password
          </h1>

          <p style={{ margin: 0, color: '#666666', fontSize: '14px' }}>
            Update your account password to keep your account secure.
          </p>
        </div>

        <form onSubmit={handleChangePassword}>
          {passwordField(
            'Current Password',
            currentPassword,
            setCurrentPassword,
            showCurrent,
            setShowCurrent,
            'Enter current password'
          )}

          {passwordField(
            'New Password',
            newPassword,
            setNewPassword,
            showNew,
            setShowNew,
            'Enter new password'
          )}

          {passwordField(
            'Confirm New Password',
            confirmPassword,
            setConfirmPassword,
            showConfirm,
            setShowConfirm,
            'Confirm new password'
          )}

          <p style={{
            fontSize: '12px',
            color: '#777777',
            marginTop: '-5px',
            marginBottom: '20px'
          }}>
            Password must contain at least 8 characters.
          </p>

          {error && (
            <p style={{
              color: '#D93025',
              backgroundColor: '#FCE8E6',
              padding: '11px',
              borderRadius: '7px',
              fontSize: '13px'
            }}>
              {error}
            </p>
          )}

          {success && (
            <p style={{
              color: '#287A38',
              backgroundColor: '#E8F5E9',
              padding: '11px',
              borderRadius: '7px',
              fontSize: '13px'
            }}>
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '13px',
              border: 'none',
              borderRadius: '8px',
              backgroundColor: '#74BF44',
              color: '#FFFFFF',
              fontSize: '15px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </main>

      <p style={{
        textAlign: 'center',
        color: '#888888',
        fontSize: '12px',
        marginTop: '25px'
      }}>
        © 2026 UniCare. All rights reserved.
      </p>
    </div>
  )
}

export default ChangePassword
