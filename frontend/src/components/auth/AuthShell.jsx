import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import heroImg from '../../assets/images/bread.jpg'
import logoImg from '../../assets/images/logo.png.jpg'

const floatTransition = {
  duration: 6,
  repeat: Infinity,
  repeatType: 'reverse',
  ease: 'easeInOut',
}

export default function AuthShell({ children, mode }) {
  const isRegister = mode === 'register'

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#160f0b] text-[#3A221A]">
      <div className="absolute inset-0 bg-[linear-gradient(115deg,#160f0b_0%,#2b1810_34%,#f8efe0_34.2%,#fffaf3_100%)]" />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 18, -8], y: [0, -12, 8] }}
        transition={floatTransition}
        className="absolute left-[-8%] top-20 h-52 w-72 rotate-12 rounded-[38%] border border-[#f7d58b]/20 bg-[#F59E0B]/10 blur-sm"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -16, 8], y: [0, 14, -6] }}
        transition={{ ...floatTransition, duration: 7 }}
        className="absolute bottom-12 right-[-6%] h-64 w-80 -rotate-12 rounded-[34%] border border-[#7f1d1d]/10 bg-[#7f1d1d]/10 blur-sm"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(#3a221a_1px,transparent_1px),linear-gradient(90deg,#3a221a_1px,transparent_1px)] [background-size:44px_44px]"
      />

      <div className="relative z-10 grid min-h-screen lg:grid-cols-[1.02fr_0.98fr]">
        <section className="relative hidden min-h-screen overflow-hidden px-10 py-8 lg:flex lg:flex-col">
          <nav className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-3 py-2 backdrop-blur-xl transition hover:bg-white/15">
              <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
                <img src={logoImg} alt="Wijayanandana Bakers logo" className="h-full w-full object-contain p-2" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs font-black uppercase tracking-[0.22em] text-[#FFF7ED]">
                  Wijayanandana
                </span>
                <span className="text-[0.72rem] font-semibold tracking-[0.18em] text-[#FCD34D]">
                  Bakers
                </span>
              </span>
            </Link>
            <Link
              to={isRegister ? '/login' : '/register'}
              className="rounded-full border border-white/15 bg-white/10 px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFF7ED] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/15"
            >
              {isRegister ? 'Login' : 'Join'}
            </Link>
          </nav>

          <div className="relative mt-auto pb-12">
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-[54vh] min-h-[420px] overflow-hidden rounded-[2rem] border border-white/12 shadow-[0_50px_120px_rgba(0,0,0,0.45)]"
            >
              <img src={heroImg} alt="Fresh premium bakery display" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120905]/92 via-[#24110a]/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="text-xs font-black uppercase tracking-[0.28em] text-[#FCD34D]"
                >
                  Sri Lankan bakery craft
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                  className="mt-4 max-w-xl font-display text-5xl font-black leading-[1.02] text-[#FFF7ED]"
                >
                  {isRegister ? 'Create your bakery profile with confidence.' : 'Welcome back to the bakery console.'}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  className="mt-4 max-w-lg text-sm leading-6 text-[#FFE8C7]/88"
                >
                  {isRegister
                    ? 'A refined account experience for warm breads, cakes, short eats, and guest orders.'
                    : 'Manage premium daily selections, orders, and customer moments with a polished secure sign in.'}
                </motion.p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -right-8 top-10 w-56 rounded-2xl border border-white/15 bg-white/12 p-4 text-[#FFF7ED] shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl"
            >
              <p className="text-[0.68rem] font-black uppercase tracking-[0.22em] text-[#FCD34D]">
                Today
              </p>
              <p className="mt-2 text-2xl font-black">Fresh batch</p>
              <p className="mt-1 text-xs leading-5 text-[#FFE8C7]/80">Warm bread, celebration cakes, and signature Sri Lankan bites.</p>
            </motion.div>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[31rem]"
          >
            <div className="mb-5 flex items-center justify-between rounded-2xl border border-[#ead9bf] bg-white/70 px-3 py-3 shadow-[0_18px_50px_rgba(58,34,26,0.08)] backdrop-blur-2xl lg:hidden">
              <Link to="/" className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm">
                  <img src={logoImg} alt="Wijayanandana Bakers logo" className="h-full w-full object-contain p-2" />
                </span>
                <span className="text-sm font-black uppercase tracking-[0.16em] text-[#3A221A]">
                  Wijayanandana
                </span>
              </Link>
              <Link to={isRegister ? '/login' : '/register'} className="rounded-full bg-[#3A221A] px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-[#FFF7ED]">
                {isRegister ? 'Login' : 'Join'}
              </Link>
            </div>
            {children}
          </motion.div>
        </section>
      </div>
    </main>
  )
}

AuthShell.propTypes = {
  children: PropTypes.node.isRequired,
  mode: PropTypes.oneOf(['login', 'register']).isRequired,
}
