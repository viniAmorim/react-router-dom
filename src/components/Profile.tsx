import { useNavigate } from 'react-router-dom'
import { useAuth } from './auth'

export const Profile = () => {
  const navigate = useNavigate()
  const auth = useAuth()

  const handleLogout = () => {
    auth.logout()
    navigate('/')
  }

  return (
    <main className="min-h-screen w-full pt-16 flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md p-8 bg-white shadow-2xl rounded-3xl border border-gray-100 text-center">
        {/* Avatar fictício baseado na inicial do usuário */}
        <div className="mx-auto w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold mb-4">
          {auth.user?.charAt(0).toUpperCase()}
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Perfil do Usuário
        </h1>
        
        <p className="text-gray-500 mb-8">
          Bem-vindo de volta, <span className="text-blue-600 font-semibold">{auth.user}</span>!
        </p>

        <div className="space-y-4">
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-left">
            <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Status da Conta</p>
            <p className="text-gray-700 font-medium flex items-center gap-2">
              <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
              Autenticado via AuthProvider
            </p>
          </div>

          <button 
            onClick={handleLogout}
            className="w-full py-3 bg-red-50 text-red-600 font-bold rounded-xl border border-red-100 hover:bg-red-600 hover:text-white active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sair da Conta
          </button>
        </div>
      </div>
    </main>
  )
}