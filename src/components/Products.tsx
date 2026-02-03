import { Link, Outlet } from 'react-router-dom'

export const Products = () => {
  // 1. Criamos a lista de produtosOrderSummary
  const productList = [
    { id: 1, name: 'MacBook Pro', category: 'Eletrônicos', price: 'R$ 12.000' },
    { id: 2, name: 'iPhone 15', category: 'Mobile', price: 'R$ 7.000' },
    { id: 3, name: 'Monitor 4K', category: 'Periféricos', price: 'R$ 3.500' },
  ];

  return (
    <main className="min-h-screen w-full pt-16 flex items-center justify-center bg-gray-50">
      <div className="text-center p-8 bg-white shadow-xl rounded-2xl border border-gray-100 w-full max-w-2xl">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
          Nossos Produtos
        </h1>

        {/* Barra de Busca */}
        <div className="mb-6">
          <input 
            type="search" 
            placeholder="Search products..." 
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
          />
        </div>

        {/* 2. Renderização da Lista de Produtos */}
        <div className="grid gap-4 mb-8 text-left">
          {productList.map((product) => (
            <div 
              key={product.id}
              className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex justify-between items-center hover:shadow-md transition-shadow"
            >
              <div>
                <h3 className="font-bold text-gray-800">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.category}</p>
              </div>
              <span className="font-semibold text-blue-600">{product.price}</span>
            </div>
          ))}
        </div>

        <hr className="my-8 border-gray-100" />

        <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
          Explorar Categorias
        </h2>

        {/* Sub-navegação interna */}
        <nav className="flex justify-center gap-4 mb-6">
          <Link 
            to="featured" 
            className="px-4 py-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-all font-medium"
          >
            Featured Products
          </Link>
          <Link 
            to="new" 
            className="px-4 py-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-600 hover:text-white transition-all font-medium"
          >
            New Arrivals
          </Link>
        </nav>

        {/* Área das Rotas Filhas */}
        <div className="mt-6 p-4 bg-blue-50/30 rounded-xl border border-dashed border-blue-200 min-h-[100px]">
          <Outlet />
        </div>
      </div>
    </main>
  )
}