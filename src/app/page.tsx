import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8">
      <h1 className="text-5xl font-bold text-blue-900 mb-4">
        Benvenuti nella Scuola Allievi Polizia di Stato
      </h1>
      <p className="text-xl text-gray-700">
        Gestione moderna con Next.js + Tailwind CSS v4
      </p>
      <div className="mt-8 bg-blue-800 text-white px-6 py-4 rounded-lg shadow-lg hover:bg-blue-900 transition">
        Test pulsante / card
      </div>
    </main>
  )
}