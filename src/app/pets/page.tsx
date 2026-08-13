import { prisma } from '@/lib/prisma'
import Link from 'next/link' // <-- 1. Import Next.js Link

export const revalidate = 0

export default async function PetsGalleryPage() {
  const pets = await prisma.pet.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">
            Available Pets 🐾
          </h1>
          <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">
            Browse lovable pets available for adoption near you.
          </p>
        </header>

        {pets.length === 0 ? (
          <p className="text-center text-slate-500">No pets currently available for adoption.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pets.map((pet) => (
              <div
                key={pet.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative h-64 w-full bg-slate-100">
                  <img
                    src={pet.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
                    alt={pet.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {pet.status}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-baseline justify-between mb-2">
                    <h2 className="text-2xl font-bold text-slate-900">{pet.name}</h2>
                    <span className="text-sm font-medium text-slate-500">
                      {pet.age} {pet.age === 1 ? 'yr' : 'yrs'} old
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-indigo-600 mb-3">
                    {pet.species} • {pet.breed}
                  </p>

                  <p className="text-slate-600 text-sm line-clamp-2 mb-6 flex-grow">
                    {pet.description}
                  </p>

                  {/* 2. Change button to a Link that points to the dynamic ID */}
                  <Link 
                    href={`/pets/${pet.id}`}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors text-center block"
                  >
                    Meet {pet.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
