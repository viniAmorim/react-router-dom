import { Link } from "react-router-dom";

export default function NoMatch() {
  return (
    <main className="min-h-screen pt-16 flex items-center justify-center bg-gray-50">
      <div className="text-center p-8 bg-white shadow-xl rounded-2xl border border-gray-100">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Page not found
        </h1>
        <Link
          to="/" 
          className="inline-block mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium"
        >
          Return to Home Page
        </Link>
      </div>
    </main>
  );
}