import { prisma } from '@/lib/prisma'
import { notFound, redirect } from 'next/navigation'
import Link from 'next/link'

export default async function AdoptionApplicationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const pet = await prisma.pet.findUnique({ where: { id } })

  if (!pet) notFound()

  // The 'async' keyword here is critical for 'await prisma' to work!
  async function createApplication(formData: FormData) {
    'use server'

    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const email = formData.get('email') as string
    const phone = formData.get('phone') as string
    const aboutHome = formData.get('aboutHome') as string

    // Save to the database
    await prisma.application.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        aboutHome,
        petId: id,
      },
    })

    // Redirect to the gallery after saving
    redirect('/pets')
  }

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        <Link href={`/pets/${pet.id}`} className="text-indigo-600 hover:text-indigo-800 font-medium mb-6 inline-block">
          &larr; Back to {pet.name}'s Profile
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 sm:p-12">
          <header className="mb-8 border-b border-slate-100 pb-8 text-center">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
              Adoption Application
            </h1>
            <p className="text-lg text-slate-600">
              You are applying to adopt <span className="font-bold text-indigo-600">{pet.name}</span>
            </p>
          </header>

          <form action={createApplication} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                <input type="text" name="firstName" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                <input type="text" name="lastName" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input type="email" name="email" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
              <input type="tel" name="phone" required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Tell us about your home and experience with pets</label>
              <textarea name="aboutHome" rows={4} required className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all"></textarea>
            </div>

            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg py-4 rounded-xl transition-colors mt-4">
              Submit Application
            </button>
          </form>

        </div>
      </div>
    </main>
  )
}