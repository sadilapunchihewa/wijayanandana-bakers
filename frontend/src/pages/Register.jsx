import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import AuthField from '../components/auth/AuthField'
import {
  IconEye,
  IconEyeOff,
  IconLock,
  IconMail,
  IconPhone,
  IconSpinner,
  IconUser,
} from '../components/auth/AuthIcons'
import AuthShell from '../components/auth/AuthShell'
import AuthToast from '../components/auth/AuthToast'
import PasswordStrength from '../components/auth/PasswordStrength'
import { getPasswordScore } from '../components/auth/passwordUtils'
import { useAuth } from '../context/authContextCore'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[0-9+\-\s()]{7,18}$/

export default function Register() {
  const { register, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [touched, setTouched] = useState({})
  const [toast, setToast] = useState({ message: '', tone: 'error' })

  const errors = useMemo(() => {
    const next = {}
    if (!form.name.trim()) next.name = 'Full name is required.'
    else if (form.name.trim().length < 3) next.name = 'Please enter at least 3 characters.'

    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!emailPattern.test(form.email.trim())) next.email = 'Enter a valid email address.'

    if (!form.phone.trim()) next.phone = 'Phone number is required.'
    else if (!phonePattern.test(form.phone.trim())) next.phone = 'Enter a valid phone number.'

    if (!form.password) next.password = 'Password is required.'
    else if (getPasswordScore(form.password) < 3) {
      next.password = 'Use 8+ characters with uppercase, number, or symbol.'
    }

    if (!form.confirmPassword) next.confirmPassword = 'Please confirm your password.'
    else if (form.password !== form.confirmPassword) next.confirmPassword = 'Passwords do not match.'

    return next
  }, [form])

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (toast.message) setToast({ message: '', tone: 'error' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setTouched({
      name: true,
      email: true,
      phone: true,
      password: true,
      confirmPassword: true,
    })

    if (Object.keys(errors).length) {
      setToast({ message: 'Please complete the required details correctly.', tone: 'error' })
      return
    }

    setSubmitting(true)
    setToast({ message: '', tone: 'error' })

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      })
      setToast({ message: 'Account created. Welcome to Wijayanandana Bakers.', tone: 'success' })
      navigate('/', { replace: true })
    } catch (err) {
      setToast({
        message: err?.response?.data?.message || err.message || 'Registration failed. Please try again.',
        tone: 'error',
      })
      setSubmitting(false)
    }
  }

  const passwordToggle = (
    <button
      type="button"
      onClick={() => setShowPassword((value) => !value)}
      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl text-[#7a5b45] transition hover:bg-[#FFF7ED] hover:text-[#3A221A]"
      aria-label={showPassword ? 'Hide password' : 'Show password'}
    >
      {showPassword ? <IconEyeOff className="h-5 w-5" /> : <IconEye className="h-5 w-5" />}
    </button>
  )

  return (
    <AuthShell mode="register">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-white/70 bg-white/72 p-5 shadow-[0_34px_100px_rgba(58,34,26,0.14)] backdrop-blur-2xl sm:p-7"
      >
        <div className="mb-6">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#A16207]">
            Wijayanandana Bakers
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#2A1810] sm:text-4xl">
            Create account
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-6 text-[#7a5b45]">
            Join the bakery experience with a secure, polished profile.
          </p>
        </div>

        <AuthToast message={toast.message} tone={toast.tone} />

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <AuthField
            icon={IconUser}
            label="Full name"
            value={form.name}
            onBlur={() => setTouched((current) => ({ ...current, name: true }))}
            onChange={(event) => updateField('name', event.target.value)}
            autoComplete="name"
            error={touched.name ? errors.name : ''}
          />

          <AuthField
            icon={IconMail}
            label="Email address"
            type="email"
            value={form.email}
            onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            onChange={(event) => updateField('email', event.target.value)}
            autoComplete="email"
            autoCapitalize="none"
            inputMode="email"
            error={touched.email ? errors.email : ''}
          />

          <AuthField
            icon={IconPhone}
            label="Phone number"
            type="tel"
            value={form.phone}
            onBlur={() => setTouched((current) => ({ ...current, phone: true }))}
            onChange={(event) => updateField('phone', event.target.value)}
            autoComplete="tel"
            error={touched.phone ? errors.phone : ''}
          />

          <AuthField
            icon={IconLock}
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onBlur={() => setTouched((current) => ({ ...current, password: true }))}
            onChange={(event) => updateField('password', event.target.value)}
            autoComplete="new-password"
            error={touched.password ? errors.password : ''}
            right={passwordToggle}
          />

          <PasswordStrength password={form.password} />

          <AuthField
            icon={IconLock}
            label="Confirm password"
            type={showPassword ? 'text' : 'password'}
            value={form.confirmPassword}
            onBlur={() => setTouched((current) => ({ ...current, confirmPassword: true }))}
            onChange={(event) => updateField('confirmPassword', event.target.value)}
            autoComplete="new-password"
            error={touched.confirmPassword ? errors.confirmPassword : ''}
          />

          <motion.button
            whileHover={submitting ? undefined : { y: -2, scale: 1.01 }}
            whileTap={submitting ? undefined : { scale: 0.98 }}
            type="submit"
            disabled={submitting}
            className="relative mt-2 flex h-14 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#3A221A] via-[#7C2D12] to-[#D97706] px-6 text-sm font-black uppercase tracking-[0.18em] text-white shadow-[0_24px_50px_rgba(124,45,18,0.28)] transition disabled:cursor-not-allowed disabled:opacity-75"
          >
            <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.28),transparent)] opacity-0 transition hover:opacity-100" />
            {submitting ? (
              <span className="relative flex items-center gap-2">
                <IconSpinner className="h-5 w-5 animate-spin" />
                Creating account
              </span>
            ) : (
              'Register'
            )}
          </motion.button>
        </form>

        <p className="mt-6 text-center text-sm font-semibold text-[#7a5b45]">
          Already have an account?{' '}
          <Link to="/login" className="font-black text-[#A16207] transition hover:text-[#7C2D12]">
            Login
          </Link>
        </p>
      </motion.div>
    </AuthShell>
  )
}
