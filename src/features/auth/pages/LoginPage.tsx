import { useState } from 'react'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/core/auth/useAuth'

type ApiErrorLike = {
  message?: string
}

export default function LoginPage() {
  const { login, loading } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    try {
      const res = await login({ email, password })

      if (res.user.role_title === 'ADMIN') {
        navigate('/hotels')
      } else {
        navigate('/welcome')
      }
    } catch (err: unknown) {
      const error = err as ApiErrorLike

      setError(error?.message ?? 'Error al iniciar sesión')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative">
      
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/19199132/pexels-photo-19199132.jpeg?auto=compress&cs=tinysrgb&w=1600&lazy=load"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Card */}
      <div className="relative w-full max-w-md px-6">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8">

          <div className="text-center mb-6">
            <h1 className="text-white text-2xl font-semibold">
              Decameron
            </h1>
            <p className="text-white/70 text-sm">
              Hotel Management System
            </p>
          </div>

          {/* ERROR SIEMPRE STRING */}
          {error && (
            <div className="bg-red-500/20 border border-red-400 text-red-100 text-sm p-2 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* EMAIL */}
            <div>
              <label className="text-white/80 text-sm">
                Email
              </label>

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 p-3 rounded-lg bg-white/10 text-white border border-white/20 outline-none focus:border-cyan-400"
                placeholder="admin@decameron.com"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-white/80 text-sm">
                Password
              </label>

              <div className="relative mt-1">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 outline-none focus:border-cyan-400"
                  placeholder="••••••••"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-white/60"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* BUTTON */}
            <button
              disabled={loading}
              className="w-full flex items-center cursor-pointer justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white font-medium py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <LogIn size={18} />
              {loading ? 'Ingresando...' : 'Iniciar sesión'}
            </button>

          </form>

          <p className="text-center text-white/50 text-xs mt-6">
            Acceso restringido a personal autorizado
          </p>

        </div>
      </div>
    </div>
  )
}