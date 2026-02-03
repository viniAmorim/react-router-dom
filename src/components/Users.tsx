import { Link, Outlet, useSearchParams } from 'react-router-dom'

export const Users = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const showActiveUsers = searchParams.get('filter') === 'active'

  const userList = [
    { id: 1, name: 'João Silva', active: true },
    { id: 2, name: 'Maria Souza', active: false },
    { id: 3, name: 'Carlos Alberto', active: true }
  ];

  // Filtra a lista se o parâmetro estiver ativo
  const filteredUsers = showActiveUsers 
    ? userList.filter(user => user.active) 
    : userList;

  return (
    <main className="min-h-screen w-full pt-16 flex items-center justify-center bg-gray-50">
      <div className="text-center p-8 bg-white shadow-xl rounded-2xl border border-gray-100 w-full max-w-2xl">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
          Gerenciamento de Usuários
        </h1>

        {/* Controles de Filtro */}
        <div className="flex justify-center gap-3 mb-8">
          <button
            onClick={() => setSearchParams({ filter: 'active' })}
            className={`px-5 py-2 rounded-lg font-medium transition-all ${
              showActiveUsers 
                ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Active Users
          </button>
          
          <button
            onClick={() => setSearchParams({})}
            className={`px-5 py-2 rounded-lg font-medium transition-all ${
              !showActiveUsers 
                ? 'bg-gray-800 text-white shadow-md shadow-gray-400' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Reset Filter
          </button>
        </div>

        {/* Lista de Usuários com Links Dinâmicos */}
        <div className="grid gap-2 mb-8 text-left">
          {filteredUsers.map((user) => (
            <Link 
              key={user.id} 
              to={`/users/${user.id}`} // Navega para a rota dinâmica
              className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">
                  {user.name.charAt(0)}
                </div>
                <span className="font-semibold text-gray-700">{user.name}</span>
              </div>
              <span className="text-sm text-blue-500 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Ver detalhes →
              </span>
            </Link>
          ))}
        </div>

        {/* Status e Outlet */}
        <div className="mt-6 p-6 bg-white rounded-xl border border-dashed border-gray-300">
           <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
             Conteúdo da Rota Filha
           </p>
          <Outlet />
        </div>
      </div>
    </main>
  )
}