import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthField from '../components/auth/AuthField'
import {
  IconEye,
  IconEyeOff,
  IconFacebook,
  IconGoogle,
  IconLock,
  IconMail,
  IconSpinner,
} from '../components/auth/AuthIcons'
import AuthShell from '../components/auth/AuthShell'
import AuthToast from '../components/auth/AuthToast'
import logoImg from '../assets/images/logo.png.jpg'
import { useAuth } from '../context/authContextCore'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '', remember: true })
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [touched, setTouched] = useState({})
  const [toast, setToast] = useState({ message: '', tone: 'error' })

  const errors = useMemo(() => {
    const next = {}
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!emailPattern.test(form.email.trim())) next.email = 'Enter a valid email address.'

    if (!form.password) next.password = 'Password is required.'
    else if (form.password.length < 6) next.password = 'Password must be at least 6 characters.'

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
    setTouched({ email: true, password: true })

    if (Object.keys(errors).length) {
      setToast({ message: 'Please fix the highlighted fields before signing in.', tone: 'error' })
      return
    }

    setSubmitting(true)
    setToast({ message: '', tone: 'error' })

    try {
      await login({ email: form.email.trim(), password: form.password })
      setToast({ message: 'Login successful. Taking you in...', tone: 'success' })
      const redirectTo = location.state?.from?.pathname || '/'
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setToast({
        message: err?.response?.data?.message || err.message || 'Login failed. Please try again.',
        tone: 'error',
      })
      setSubmitting(false)
    }
  }

  return (
    <AuthShell mode="login">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-white/70 bg-white/72 p-5 shadow-[0_34px_100px_rgba(58,34,26,0.14)] backdrop-blur-2xl sm:p-7"
      >
        <div className="mb-7 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.08, type: 'spring', stiffness: 160, damping: 16 }}
            className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_60px_rgba(58,34,26,0.18)] ring-1 ring-[#ead9bf]"
          >
            <img src={logoImg} alt="Wijayanandana Bakers logo" className="h-full w-full object-contain p-3" />
          </motion.div>
          <p className="mt-5 text-xs font-black uppercase tracking-[0.28em] text-[#A16207]">
            Wijayanandana Bakers
          </p>
          <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-[#2A1810] sm:text-4xl">
            Welcome back
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#7a5b45]">
            Sign in to continue your warm, polished bakery experience.
          </p>
        </div>

        <AuthToast message={toast.message} tone={toast.tone} />

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <AuthField
            icon={IconMail}
            label="Email address"
            type="email"
            value={form.email}
            onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            onChange={(event) => updateField('email', event.target.value)}
            autoComplete="email"
            error={touched.email ? errors.email : ''}
          />

          <AuthField
            icon={IconLock}
            label="Password"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onBlur={() => setTouched((current) => ({ ...current, password: true }))}
            onChange={(event) => updateField('password', event.target.value)}
            autoComplete="current-password"
            error={touched.password ? errors.password : ''}
            right={
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl text-[#7a5b45] transition hover:bg-[#FFF7ED] hover:text-[#3A221A]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <IconEyeOff className="h-5 w-5" /> : <IconEye className="h-5 w-5" />}
              </button>
            }
          />

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <label className="flex cursor-pointer items-center gap-2 font-semibold text-[#6f5141]">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(event) => updateField('remember', event.target.checked)}
                className="h-4 w-4 rounded border-[#d6c2a4] accent-[#A16207]"
              />
              Remember me
            </label>
            <button type="button" className="font-black text-[#A16207] transition hover:text-[#7C2D12]">
              Forgot password?
            </button>
          </div>

          <motion.button
            whileHover={submitting ? undefined : { y: -2, scale: 1.01 }}
            whileTap={submitting ? undefined : { scale: 0.98 }}
            type="submit"
            disabled={submitting}
            className="relative mt-2 flex h-14 w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-r from-[#7C2D12] via-[#C2410C] to-[#F59E0B] px-6 text-sm font-black uppercase tracking-[0.18em] text-white shadow-[0_24px_50px_rgba(194,65,12,0.28)] transition disabled:cursor-not-allowed disabled:opacity-75"
          >
            <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.28),transparent)] opacity-0 transition hover:opacity-100" />
            {submitting ? (
              <span className="relative flex items-center gap-2">
                <IconSpinner className="h-5 w-5 animate-spin" />
                Signing in
              </span>
            ) : (
              'Login'
            )}
          </motion.button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#ead9bf]" />
          <span className="text-[0.68rem] font-black uppercase tracking-[0.22em] text-[#a98665]">
            Or continue with
          </span>
          <span className="h-px flex-1 bg-[#ead9bf]" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-[#ead9bf] bg-white/70 text-sm font-black text-[#3A221A] shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
          >
            <IconGoogle className="h-5 w-5" />
            Google
          </button>
          <button
            type="button"
            className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-[#ead9bf] bg-white/70 text-sm font-black text-[#3A221A] shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
          >
            <IconFacebook className="h-5 w-5" />
            Facebook
          </button>
        </div>

        <p className="mt-6 text-center text-sm font-semibold text-[#7a5b45]">
          New to Wijayanandana Bakers?{' '}
          <Link to="/register" className="font-black text-[#A16207] transition hover:text-[#7C2D12]">
            Create an account
          </Link>
        </p>
      </motion.div>
    </AuthShell>
  )
}
