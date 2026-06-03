import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { CartIcon, WhatsAppIcon } from '../cart/CartIcons'
import { useAuth } from '../../context/authContextCore'
import { useCart } from '../../context/useCart'
import logoImg from '../../assets/images/logo.png.jpg'

const whatsappUrl =
  'https://wa.me/94772158687?text=Hello%20Wijayanandana%20Bakers%2C%20I%20would%20like%20to%20place%20an%20order.'

const navItems = [
  { href: '#hero', label: 'Home' },
  { href: '#meals', label: 'Meals' },
  { href: '#bakery', label: 'Bakery' },
  { href: '#history', label: 'Story' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { isAuthenticated, isAdmin, logout, user } = useAuth()
  const { count, openCart } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleScrollTo = (hash) => {
    setOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      window.setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 90)
      return
    }
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/login', { replace: true })
  }

  const handleCart = () => {
    setOpen(false)
    openCart()
  }

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <div
        className={`mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-[1.65rem] border px-3 py-2.5 transition-all duration-300 sm:px-4 2xl:grid-cols-[auto_minmax(0,1fr)_auto] ${
          scrolled
            ? 'border-white/75 bg-white/86 shadow-[0_22px_70px_rgba(58,34,26,0.16)] backdrop-blur-2xl'
            : 'border-white/55 bg-white/66 shadow-[0_18px_60px_rgba(58,34,26,0.10)] backdrop-blur-xl'
        }`}
      >
        <Link to="/" onClick={() => setOpen(false)} className="group flex min-w-0 items-center gap-2 sm:gap-3 2xl:min-w-[230px]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_12px_28px_rgba(58,34,26,0.16)] ring-1 ring-[#ead9bf] sm:h-14 sm:w-14">
            <img src={logoImg} alt="Wijayanandana Bakers logo" className="h-full w-full object-contain p-2" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap text-[0.72rem] font-black uppercase tracking-[0.08em] text-[#1F2937] min-[380px]:text-xs sm:text-sm sm:tracking-[0.13em] xl:text-base">
              Wijayanandana
            </span>
            <span className="block truncate text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#D97706]">
              Hotel & Bakery
            </span>
          </span>
        </Link>

        <nav className="hidden min-w-0 items-center justify-self-center rounded-full border border-[#FED7AA]/70 bg-[#FFF7ED]/70 p-1 min-[1700px]:flex">
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleScrollTo(item.href)}
              className="rounded-full px-3 py-2 text-[0.68rem] font-black uppercase tracking-[0.12em] text-[#6f5141] transition hover:bg-white hover:text-[#1F2937] hover:shadow-sm"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden min-w-0 items-center justify-end gap-2 md:flex">
          {isAdmin && (
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="shrink-0 rounded-full bg-[#3A221A] px-4 py-2.5 text-xs font-black uppercase tracking-[0.14em] text-[#F6F0E8] shadow-[0_14px_30px_rgba(58,34,26,0.20)] transition hover:-translate-y-0.5"
            >
              Admin
            </button>
          )}

          <button
            type="button"
            onClick={handleCart}
            className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#FED7AA] bg-white/74 text-[#1F2937] shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
          >
            <span className="sr-only">Open cart</span>
            <CartIcon className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#22C55E] px-1 text-[0.65rem] font-black text-white ring-2 ring-white">
                {count}
              </span>
            )}
          </button>

          {isAuthenticated ? (
            <>
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#FED7AA] bg-white/62 text-xs font-black text-[#5f4032] transition hover:-translate-y-0.5 hover:bg-white"
                aria-label="Open profile"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3A221A] text-[#F6F0E8]">
                  {user?.name?.[0]?.toUpperCase() ?? 'W'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="shrink-0 rounded-full border border-[#FED7AA] bg-white/62 px-3 py-2.5 text-[0.68rem] font-black uppercase tracking-[0.12em] text-[#3A221A] transition hover:-translate-y-0.5 hover:bg-white xl:px-4 xl:text-xs xl:tracking-[0.14em]"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink
              to="/login"
              className="rounded-full border border-[#FED7AA] bg-white/62 px-4 py-2.5 text-xs font-black uppercase tracking-[0.14em] text-[#3A221A] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Login
            </NavLink>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#128C3A] via-[#16A34A] to-[#25D366] px-3 py-3 text-xs font-black uppercase tracking-[0.12em] text-white shadow-[0_16px_36px_rgba(37,211,102,0.30)] transition hover:-translate-y-0.5 hover:brightness-105 min-[1700px]:px-4 min-[1700px]:tracking-[0.14em]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span className="hidden min-[1700px]:inline">Order on WhatsApp</span>
            <span className="min-[1700px]:hidden">Order</span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={handleCart}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#FED7AA] bg-white/70 text-[#1F2937]"
          >
            <span className="sr-only">Open cart</span>
            <CartIcon className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#22C55E] px-1 text-[0.65rem] font-black text-white ring-2 ring-white">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FED7AA] bg-white/70 text-[#1F2937]"
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="flex flex-col gap-1.5">
              <span className={`h-px w-5 bg-current transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px w-5 bg-current transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-[1.6rem] border border-white/70 bg-white/94 shadow-[0_24px_70px_rgba(36,19,11,0.18)] backdrop-blur-2xl md:hidden"
          >
            <nav className="grid p-3">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleScrollTo(item.href)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-xs font-black uppercase tracking-[0.16em] text-[#5f4032] transition hover:bg-[#FFF7ED]"
                >
                  {item.label}
                  <span className="text-[#D97706]">+</span>
                </button>
              ))}
            </nav>

            <div className="grid gap-2 border-t border-[#FED7AA] p-3">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    navigate('/admin')
                  }}
                  className="rounded-2xl bg-[#3A221A] px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-[#F6F0E8]"
                >
                  Admin dashboard
                </button>
              )}

              {isAuthenticated ? (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false)
                      navigate('/profile')
                    }}
                    className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-[#3A221A]"
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-[#3A221A]"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-3 text-center text-xs font-black uppercase tracking-[0.16em] text-[#3A221A]"
                >
                  Login
                </NavLink>
              )}

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#128C3A] to-[#25D366] px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-white"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
