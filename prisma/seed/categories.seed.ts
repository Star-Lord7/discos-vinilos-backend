import { PrismaClient } from '../../src/generated/prisma/client';

const categories = [
  {
    name: 'Rock',
    description: 'Rock clásico, alternativo, progresivo y hard rock.',
  },
  {
    name: 'Pop',
    description: 'Pop internacional, pop latino, synth-pop y pop bailable.',
  },
  {
    name: 'Música tropical',
    description: 'Salsa, cumbia, merengue y otros ritmos tropicales.',
  },
  {
    name: 'Música regional y folclórica',
    description: 'Ranchera, norteño y música de tradición folclórica.',
  },
  {
    name: 'Soul, funk y R&B',
    description: 'Soul clásico, funk y rhythm and blues.',
  },
  {
    name: 'Jazz y blues',
    description: 'Jazz tradicional y moderno, swing y blues.',
  },
  {
    name: 'Reggae y ska',
    description: 'Reggae, ska, rocksteady y dub.',
  },
  {
    name: 'Música electrónica',
    description: 'House, techno, ambient y otros estilos electrónicos.',
  },
];

export async function seedCategories(prisma: PrismaClient) {
  const { count } = await prisma.category.createMany({
    data: categories,
    skipDuplicates: true,
  });

  console.log(`Categorías agregadas: ${count} de ${categories.length}`);
}
