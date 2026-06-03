import PropTypes from 'prop-types'
import { AnimatePresence, motion } from 'framer-motion'

export default function AuthToast({ message, tone = 'error' }) {
  const isError = tone === 'error'

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          className={`mb-4 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-[0_16px_40px_rgba(58,34,26,0.08)] ${
            isError
              ? 'border-[#fecaca] bg-[#fff1f2]/90 text-[#991B1B]'
              : 'border-[#bbf7d0] bg-[#f0fdf4]/90 text-[#166534]'
          }`}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

AuthToast.propTypes = {
  message: PropTypes.string,
  tone: PropTypes.oneOf(['error', 'success']),
}
