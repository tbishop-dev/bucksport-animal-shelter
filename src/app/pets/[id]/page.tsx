import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { notFound } from 'next/navigation'

// Notice the type is now a Promise!
export default async function PetDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  
  // 1. AWAIT the params to safely grab the dynamic ID from the URL
  const { id } = await params

  // 2. Fetch only the single pet that matches this ID
  const pet = await prisma.pet.findUnique({
    where: { id: id },
  })

  // 3. If someone types a fake ID in the URL, send them to a 404 page
  if (!pet) {
    notFound()
  }

  // 4. Render the pet's full profile
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200">
        
        {/* Big Profile Image */}
        <div className="relative h-96 w-full bg-slate-100">
          <img
            src={pet.imageUrl || 'https://via.placeholder.com/800x400?text=No+Image'}
            alt={pet.name}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-6 right-6 bg-emerald-500 text-white text-sm font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-md">
            {pet.status}
          </span>
        </div>

        {/* Profile Details */}
        <div className="p-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-5xl font-extrabold text-slate-900 mb-2">{pet.name}</h1>
              <p className="text-xl font-semibold text-indigo-600">
                {pet.species} • {pet.breed}
              </p>
            </div>
            <div className="text-right">
              <span className="block text-2xl font-bold text-slate-700">
                {pet.age} {pet.age === 1 ? 'year' : 'years'} old
              </span>
              <span className="block text-slate-500 font-medium mt-1">Size: {pet.size}</span>
            </div>
          </div>

          <div className="my-8 border-t border-slate-100"></div>

          <h2 className="text-2xl font-bold text-slate-900 mb-4">About {pet.name}</h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-10 whitespace-pre-wrap">
            {pet.description}
          </p>

          <div className="flex gap-4">
            <Link
              href={`/adopt/${pet.id}`}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-center font-bold text-lg py-4 rounded-xl transition-colors"
            >
              Apply to Adopt {pet.name}
            </Link>
            <Link
              href="/pets"
              className="px-8 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-lg rounded-xl transition-colors flex items-center justify-center"
            >
              Back to Gallery
            </Link>
          </div>
        </div>

      </div>
    </main>
  )
}