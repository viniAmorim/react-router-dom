import { useState, createContext, useContext } from 'react'

// 1. Definimos o que o nosso contexto vai oferecer
interface AuthContextType {
  user: string | null; // Ou substitua 'string' por um objeto como 'User'
  login: (user: string) => void;
  logout: () => void;
}

// 2. Iniciamos o contexto com o tipo definido ou null
const AuthContext = createContext<AuthContextType | null>(null)

// 3. Tipamos a prop 'children'
interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<string | null>(null)

  const login = (user: string) => {
    setUser(user)
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// 4. Hook customizado com verificação de segurança
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  return context
}