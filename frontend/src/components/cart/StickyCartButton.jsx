import { AnimatePresence, motion } from 'framer-motion'
import { useCart } from '../../context/useCart'
import { formatCurrency } from '../../utils/whatsappOrder'
import { CartIcon } from './CartIcons'

export default function StickyCartButton() {
  const { count, openCart, subtotal } = useCart()

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.92 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.97 }}
          onClick={openCart}
          className="fixed bottom-24 right-4 z-40 flex items-center gap-3 rounded-full border border-white/70 bg-[#1F2937]/92 px-4 py-3 text-white shadow-[0_24px_70px_rgba(31,41,55,0.28)] backdrop-blur-xl md:right-8"
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#F59E0B] text-[#1F2937]">
            <CartIcon className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#22C55E] px-1 text-[0.65rem] font-black text-white">
              {count}
            </span>
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-[0.68rem] font-black uppercase tracking-[0.18em] text-[#FCD34D]">
              Cart total
            </span>
            <span className="text-sm font-black">{formatCurrency(subtotal)}</span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
