export default function Home() {
  return (
    <main className="min-h-screen pt-16 flex items-center justify-center bg-gray-50">
      <div className="text-center p-8 bg-white shadow-xl rounded-2xl border border-gray-100">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Bem-vindo à Home
        </h1>
        <p className="text-gray-600 max-w-md">
         Flexbox e Tailwind CSS.
        </p>
        <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
          Começar agora
        </button>
      </div>
    </main>
  );
}