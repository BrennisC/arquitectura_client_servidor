
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            📝 TODO App
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Arquitectura Cliente-Servidor con Next.js
          </p>
          <Link
            href="/users"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Ver TODOs →
          </Link>
        </div>


        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            🔄 Flujo de Comunicación Cliente-Servidor
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-2">1</div>
              <h3 className="font-semibold text-gray-900 mb-2">Usuario Interactúa</h3>
              <p className="text-sm text-gray-600">Click en botón, submit formulario, etc.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-2">2</div>
              <h3 className="font-semibold text-gray-900 mb-2">Cliente Envía</h3>
              <p className="text-sm text-gray-600">HTTP Request (GET, POST, PUT, DELETE)</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-2">3</div>
              <h3 className="font-semibold text-gray-900 mb-2">Servidor Procesa</h3>
              <p className="text-sm text-gray-600">Valida, procesa lógica, accede a datos</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-2">4</div>
              <h3 className="font-semibold text-gray-900 mb-2">Respuesta JSON</h3>
              <p className="text-sm text-gray-600">Cliente actualiza UI con los datos</p>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
}