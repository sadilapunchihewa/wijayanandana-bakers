import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart'
import { formatCurrency, getWhatsAppOrderUrl } from '../../utils/whatsappOrder'
import { CartIcon, CloseIcon, TrashIcon, WhatsAppIcon } from './CartIcons'

export default function CartDrawer() {
  const {
    clearCart,
    closeCart,
    isCartOpen,
    items,
    removeFromCart,
    subtotal,
    updateQuantity,
  } = useCart()

  const orderUrl = getWhatsAppOrderUrl(items, subtotal, 'Please confirm availability and pickup time.')

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close cart overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[70] bg-[#1F130D]/45 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            className="fixed bottom-0 right-0 top-0 z-[80] flex w-full max-w-md flex-col border-l border-white/70 bg-[#FFF7ED]/92 shadow-[0_40px_120px_rgba(31,19,13,0.28)] backdrop-blur-2xl"
          >
            <header className="flex items-center justify-between border-b border-[#FED7AA] px-5 py-5">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.24em] text-[#16A34A]">
                  WhatsApp cart
                </p>
                <h2 className="mt-1 text-2xl font-black text-[#1F2937]">Your order</h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#3A221A] shadow-sm transition hover:bg-[#FEE2E2] hover:text-[#DC2626]"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </header>

            {!items.length ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white text-[#D97706] shadow-[0_20px_60px_rgba(217,119,6,0.16)]">
                  <CartIcon className="h-9 w-9" />
                </div>
                <h3 className="mt-6 text-3xl font-black text-[#1F2937]">Cart is empty</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-[#6B4A2A]">
                  Add breads, cakes, short eats, or meals and send the whole order through WhatsApp.
                </p>
                <Link
                  to="/"
                  onClick={closeCart}
                  className="mt-7 rounded-full bg-gradient-to-r from-[#16A34A] to-[#22C55E] px-6 py-3 text-sm font-black uppercase tracking-[0.16em] text-white shadow-[0_18px_40px_rgba(34,197,94,0.28)]"
                >
                  Browse menu
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
                  {items.map((item, index) => (
                    <motion.article
                      key={item.cartId}
                      initial={{ opacity: 0, x: 22 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className="grid grid-cols-[5rem_1fr] gap-3 rounded-3xl border border-white/80 bg-white/80 p-3 shadow-[0_16px_50px_rgba(217,119,6,0.10)]"
                    >
                      <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                      <div className="min-w-0">
                        <div className="flex gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-black text-[#1F2937]">{item.name}</p>
                            <p className="mt-1 text-xs font-semibold text-[#A16207]">{item.category}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartId)}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF1F2] text-[#DC2626] transition hover:bg-[#FEE2E2]"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="flex items-center rounded-full border border-[#DCFCE7] bg-[#F0FDF4] p-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg font-black text-[#166534]"
                            >
                              -
                            </button>
                            <span className="w-9 text-center text-sm font-black text-[#14532D]">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg font-black text-[#166534]"
                            >
                              +
                            </button>
                          </div>
                          <p className="text-sm font-black text-[#DC2626]">
                            {formatCurrency(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>

                <footer className="border-t border-[#FED7AA] bg-white/70 px-5 py-5 backdrop-blur-xl">
                  <div className="mb-4 flex items-center justify-between text-[#1F2937]">
                    <span className="text-sm font-black uppercase tracking-[0.18em] text-[#6B4A2A]">Total</span>
                    <span className="text-2xl font-black">{formatCurrency(subtotal)}</span>
                  </div>
                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#128C3A] via-[#16A34A] to-[#22C55E] px-5 py-4 text-sm font-black uppercase tracking-[0.15em] text-white shadow-[0_22px_50px_rgba(34,197,94,0.32)] transition hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Order via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="mt-3 w-full rounded-2xl border border-[#FED7AA] bg-white/70 px-5 py-3 text-sm font-black text-[#6B4A2A] transition hover:bg-[#FFF7ED]"
                  >
                    Clear cart
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
