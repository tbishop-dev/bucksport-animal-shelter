import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
        Welcome to Bucksport Animal Shelter 🐾
      </h1>
      <p className="text-lg text-slate-600 max-w-xl mb-8">
        We are dedicated to rescuing, rehabilitating, and rehoming pets in our community.
      </p>
      <Link
        href="/pets"
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
      >
        View Available Pets
      </Link>
    </main>
  )
}