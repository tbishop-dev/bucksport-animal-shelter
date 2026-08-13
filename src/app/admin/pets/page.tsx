import { prisma } from '../../../lib/prisma'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export default function AddPetPage() {
  
  // 1. This is a Next.js Server Action! It runs securely on the server when the form is submitted.
  async function addPet(formData: FormData) {
    'use server'

    // Extract all the data from the form
    const name = formData.get('name') as string
    const species = formData.get('species') as string
    const breed = formData.get('breed') as string
    const age = parseInt(formData.get('age') as string)
    const gender = formData.get('gender') as string
    const size = formData.get('size') as string
    const description = formData.get('description') as string
    const imageUrl = formData.get('imageUrl') as string

    // 2. Save it to your Supabase database via Prisma
    await prisma.pet.create({
      data: {
        name,
        species,
        breed,
        age,
        gender,
        size,
        description,
        imageUrl: imageUrl || null, // Image is optional
      }
    })

    // 3. Tell Next.js to refresh the public gallery so the new pet shows up instantly
    revalidatePath('/pets')
    
    // 4. Send you back to the main admin dashboard
    redirect('/admin')
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Add a New Pet</h1>
      
      <div className="bg-white shadow-md rounded-lg p-6">
        {/* Notice how the action is hooked up directly to our server function! */}
        <form action={addPet} className="space-y-6">
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Species</label>
              <select name="species" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Breed</label>
              <input type="text" name="breed" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Age (Years/Months)</label>
              <input type="number" name="age" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Gender</label>
              <select name="gender" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Size</label>
              <select name="size" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border">
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Image URL</label>
            <input type="url" name="imageUrl" placeholder="https://example.com/dog.jpg" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border" />
            <p className="text-xs text-gray-500 mt-1">Paste a link to a photo of the pet.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" required rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"></textarea>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium">
            Add Pet to Gallery
          </button>
        </form>
      </div>
    </div>
  )
}