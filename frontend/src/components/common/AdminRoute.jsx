import PropTypes from 'prop-types'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/authContextCore'

export default function AdminRoute({ children }) {
  const { isAdmin, isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F1E7] px-4">
        <div className="rounded-3xl border border-white/70 bg-white/80 px-8 py-5 text-sm font-semibold text-[#5f4032] shadow-[0_24px_70px_rgba(58,34,26,0.14)] backdrop-blur-xl">
          Verifying admin access...
        </div>
      </div>
    )
  }

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}

AdminRoute.propTypes = {
  children: PropTypes.node.isRequired,
}
