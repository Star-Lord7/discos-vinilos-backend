import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { seedArtists } from './seed/artists.seed';
import { seedCategories } from './seed/categories.seed';
import { seedGenres } from './seed/genres.seed';

async function main() {
  const target = process.argv[2] ?? 'all';

  if (!['all', 'artists', 'categories', 'genres'].includes(target)) {
    throw new Error(
      `Seed desconocido: "${target}". Usa all, artists, categories o genres.`,
    );
  }

  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error('Falta DATABASE_URL en el .env del backend.');
  }

  const adapter = new PrismaPg({ connectionString });
  const prisma = new PrismaClient({ adapter });

  try {
    if (target === 'all' || target === 'artists') {
      await seedArtists(prisma);
    }

    if (target === 'all' || target === 'categories') {
      await seedCategories(prisma);
    }

    if (target === 'all' || target === 'genres') {
      await seedGenres(prisma);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error('Error al ejecutar el seed:', error);
  process.exitCode = 1;
});
