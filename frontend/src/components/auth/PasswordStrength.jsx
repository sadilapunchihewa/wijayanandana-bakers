import PropTypes from 'prop-types'
import { getPasswordScore } from './passwordUtils'

export default function PasswordStrength({ password }) {
  const score = getPasswordScore(password)
  const label = ['Too weak', 'Starter', 'Better', 'Strong', 'Excellent'][score]
  const color = ['bg-[#DC2626]', 'bg-[#EA580C]', 'bg-[#D97706]', 'bg-[#65A30D]', 'bg-[#15803D]'][score]

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((item) => (
          <span
            key={item}
            className={`h-1.5 rounded-full transition ${item < score ? color : 'bg-[#ead9bf]'}`}
          />
        ))}
      </div>
      <p className="text-xs font-semibold text-[#7a5b45]">Password strength: {label}</p>
    </div>
  )
}

PasswordStrength.propTypes = {
  password: PropTypes.string.isRequired,
}
