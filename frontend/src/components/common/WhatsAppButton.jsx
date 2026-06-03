import { motion } from 'framer-motion'
import { WhatsAppIcon } from '../cart/CartIcons'

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/94772158687?text=Hello%20Wijayanandana%20Bakers%2C%20I%20would%20like%20to%20place%20an%20order."
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -4, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ delay: 0.8, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      className="fixed bottom-6 right-4 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#128C3A] via-[#16A34A] to-[#25D366] px-4 py-3 shadow-[0_22px_55px_rgba(37,211,102,0.34)] md:right-8"
    >
      <motion.span
        animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.4 }}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-white/18 text-white"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </motion.span>
      <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-white md:inline">
        Order via WhatsApp
      </span>
    </motion.a>
  )
}
