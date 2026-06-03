import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../../context/useCart'
import { WhatsAppIcon } from './CartIcons'

export default function CartToast() {
  const { toast } = useCart()

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.96 }}
          className="fixed right-4 top-24 z-[90] flex max-w-sm items-center gap-3 rounded-2xl border border-[#BBF7D0] bg-white/92 p-3 text-[#14532D] shadow-[0_24px_70px_rgba(34,197,94,0.22)] backdrop-blur-2xl md:right-8"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
            <WhatsAppIcon className="h-6 w-6" />
          </span>
          <span>
            <span className="block text-sm font-black">{toast.title}</span>
            <span className="text-xs font-semibold text-[#166534]/80">{toast.message}</span>
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
