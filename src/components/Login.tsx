import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from './auth'

export const Login = () => {
  const [user, setUser] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const auth = useAuth()

  // O path para onde o usuário será mandado após o login
  const redirectPath = location.state?.path || '/'

  const handleLogin = () => {
    if (!user.trim()) {
      alert("Por favor, insira um nome de usuário.");
      return;
    }
    auth.login(user)
    navigate(redirectPath, { replace: true })
  }

  return (
    <main className="min-h-screen w-full pt-16 flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md p-8 bg-white shadow-2xl rounded-3xl border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-gray-900 mb-2">Login</h1>
          <p className="text-gray-500">Acesse sua conta para continuar</p>
        </div>

        <div className="space-y-6">
          <div className="text-left">
            <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">
              Username
            </label>
            <input 
              type="text" 
              placeholder="Digite seu usuário..."
              onChange={(e) => setUser(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border
             border-gray-200 focus:border-blue-500 focus:ring-4
              focus:ring-blue-500/10 outline-none transition-all
               bg-gray-50 focus:bg-white"
            />
          </div>

          <button 
            onClick={handleLogin}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700
            text-white font-bold rounded-xl shadow-lg
            shadow-blue-200 active:scale-[0.98] transition-all"
          >
            Entrar
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-gray-400 uppercase tracking-widest">
          React Router Dom + Tailwind v4
        </p>
      </div>
    </main>
  )
}