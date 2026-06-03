import PropTypes from 'prop-types'
import { motion } from 'framer-motion'

export default function AuthField({
  error = '',
  icon: Icon,
  label,
  right,
  type = 'text',
  value,
  ...inputProps
}) {
  const isActive = Boolean(value)

  return (
    <div>
      <motion.div
        whileFocusWithin={{ y: -1, boxShadow: '0 18px 50px rgba(58, 34, 26, 0.12)' }}
        className={`group relative rounded-2xl border bg-white/72 shadow-[0_12px_34px_rgba(58,34,26,0.06)] backdrop-blur-xl transition ${
          error ? 'border-[#DC2626]/40' : 'border-[#ead9bf] focus-within:border-[#C89B3C]'
        }`}
      >
        {Icon && (
          <Icon className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition ${error ? 'text-[#DC2626]' : 'text-[#A16207] group-focus-within:text-[#7C2D12]'}`} />
        )}
        <input
          type={type}
          value={value}
          className={`peer h-15 w-full rounded-2xl bg-transparent pb-2 pt-6 text-sm font-semibold text-[#3A221A] outline-none placeholder:text-transparent ${
            Icon ? 'pl-12' : 'pl-4'
          } ${right ? 'pr-14' : 'pr-4'}`}
          placeholder={label}
          {...inputProps}
        />
        <label
          className={`pointer-events-none absolute top-2 text-[0.66rem] font-black uppercase tracking-[0.18em] transition-all ${
            Icon ? 'left-12' : 'left-4'
          } ${isActive ? 'text-[#A16207]' : 'text-[#8a6a4c] peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:tracking-[0.08em] peer-focus:top-2 peer-focus:text-[0.66rem] peer-focus:tracking-[0.18em] peer-focus:text-[#A16207]'}`}
        >
          {label}
        </label>
        {right}
      </motion.div>
      {error && <p className="mt-1.5 text-xs font-semibold text-[#B91C1C]">{error}</p>}
    </div>
  )
}

AuthField.propTypes = {
  error: PropTypes.string,
  icon: PropTypes.elementType,
  label: PropTypes.string.isRequired,
  right: PropTypes.node,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
}
