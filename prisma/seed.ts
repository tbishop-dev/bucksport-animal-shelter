import { PrismaClient, PetStatus } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('Start seeding...')

  // Clear out existing pets to avoid duplicates
  await prisma.pet.deleteMany()

  // Insert mock pets
  const pets = await prisma.pet.createMany({
    data: [
      {
        name: 'Buddy',
        species: 'Dog',
        breed: 'Golden Retriever',
        age: 3,
        gender: 'Male',
        size: 'Large',
        description: 'Friendly, energetic, and loves playing fetch. Great with kids!',
        imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=800',
        status: PetStatus.AVAILABLE,
      },
      {
        name: 'Luna',
        species: 'Cat',
        breed: 'Siamese',
        age: 2,
        gender: 'Female',
        size: 'Medium',
        description: 'Quiet and affectionate. Loves sunny spots and gentle scratches behind the ears.',
        imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=800',
        status: PetStatus.AVAILABLE,
      },
      {
        name: 'Max',
        species: 'Dog',
        breed: 'French Bulldog',
        age: 1,
        gender: 'Male',
        size: 'Small',
        description: 'Playful puppy with lots of energy. Perfectly suited for apartment living.',
        imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
        status: PetStatus.AVAILABLE,
      },
    ],
  })

  console.log(`Seeding finished. Added ${pets.count} pets.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })