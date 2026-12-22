import type { PrismaClient } from '../../src/generated/prisma/client';

const genresByCategory = [
  {
    category: 'Rock',
    genres: [
      {
        name: 'Rock Clásico',
        description:
          'Rock de los años sesenta y setenta, con guitarras eléctricas, riffs memorables y solos instrumentales.',
      },
      {
        name: 'Rock alternativo',
        description:
          'Rock surgido de escenas independientes que explora sonidos, estructuras y estilos vocales diversos.',
      },
      {
        name: 'Rock progresivo',
        description:
          'Rock con composiciones extensas, cambios de compás y pasajes instrumentales elaborados.',
      },
      {
        name: 'Hard rock',
        description:
          'Rock de sonido potente, marcado por guitarras distorsionadas, batería enérgica y voces intensas.',
      },
    ],
  },
  {
    category: 'Pop',
    genres: [
      {
        name: 'Pop latino',
        description:
          'Música pop vinculada a Latinoamérica que combina melodías pegadizas con influencias regionales.',
      },
      {
        name: 'Pop bailable',
        description:
          'Pop de pulso constante y estribillos pegadizos, pensado para la pista de baile.',
      },
      {
        name: 'Synth-pop',
        description:
          'Pop en el que los sintetizadores protagonizan las melodías y se combinan con ritmos electrónicos.',
      },
      {
        name: 'Balada pop',
        description:
          'Canción pop de tempo lento o moderado que destaca la voz y las letras emotivas.',
      },
    ],
  },
  {
    category: 'Música tropical',
    genres: [
      {
        name: 'Salsa',
        description:
          'Música bailable de raíces afrocubanas, con ritmo de clave, percusión y diálogos entre solista y coro.',
      },
      {
        name: 'Cumbia',
        description:
          'Ritmo bailable nacido en la costa Caribe de Colombia, con variantes en toda Latinoamérica, incluida la cumbia salvadoreña.',
      },
      {
        name: 'Merengue',
        description:
          'Género dominicano de pulso marcado, con el acompañamiento característico de la güira y la tambora.',
      },
      {
        name: 'Bachata',
        description:
          'Género dominicano de guitarras melódicas y percusión sincopada, asociado a letras de amor y desamor.',
      },
    ],
  },
  {
    category: 'Música regional y folclórica',
    genres: [
      {
        name: 'Ranchera',
        description:
          'Canción tradicional mexicana de interpretación expresiva, con temas de amor, orgullo y vida cotidiana.',
      },
      {
        name: 'Norteño',
        description:
          'Música del norte de México en la que destacan el acordeón y el bajo sexto.',
      },
      {
        name: 'Mariachi',
        description:
          'Tradición musical mexicana de conjuntos con violines, trompetas, vihuela y guitarrón.',
      },
      {
        name: 'Folclore andino',
        description:
          'Música tradicional de la región andina, con instrumentos como la quena, la zampoña y el charango.',
      },
    ],
  },
  {
    category: 'Soul, funk y R&B',
    genres: [
      {
        name: 'Soul clásico',
        description:
          'Música de raíces afroamericanas que une la expresividad vocal del góspel con el ritmo del rhythm and blues.',
      },
      {
        name: 'Funk',
        description:
          'Estilo centrado en líneas de bajo sincopadas y en el diálogo rítmico entre batería, guitarra y metales.',
      },
      {
        name: 'R&B contemporáneo',
        description:
          'Música de voces melódicas y armonías elaboradas que incorpora producción electrónica e influencias del soul y el hip-hop.',
      },
      {
        name: 'Neo soul',
        description:
          'Estilo que combina la interpretación vocal del soul con armonías de jazz y ritmos de hip-hop.',
      },
    ],
  },
  {
    category: 'Jazz y blues',
    genres: [
      {
        name: 'Bebop',
        description:
          'Jazz de armonías complejas, melodías ágiles y solos improvisados que suelen interpretarse en grupos pequeños.',
      },
      {
        name: 'Swing',
        description:
          'Jazz de pulso bailable y fraseo rítmico flexible, asociado a las grandes orquestas.',
      },
      {
        name: 'Jazz fusión',
        description:
          'Estilo que combina la improvisación del jazz con ritmos de rock o funk e instrumentos eléctricos.',
      },
      {
        name: 'Blues eléctrico',
        description:
          'Blues interpretado con instrumentos amplificados, donde suelen destacar la guitarra eléctrica y sus frases expresivas.',
      },
    ],
  },
  {
    category: 'Reggae y ska',
    genres: [
      {
        name: 'Roots reggae',
        description:
          'Vertiente del reggae jamaicano con bajos profundos y letras sobre espiritualidad, identidad y justicia social.',
      },
      {
        name: 'Ska',
        description:
          'Música jamaicana de pulso ágil, con guitarra a contratiempo y frecuentes arreglos de metales.',
      },
      {
        name: 'Rocksteady',
        description:
          'Estilo jamaicano que surgió entre el ska y el reggae, con tempo relajado y líneas de bajo melódicas.',
      },
      {
        name: 'Dub',
        description:
          'Estilo que transforma grabaciones mediante la mezcla de estudio, dando protagonismo al bajo, la batería, el eco y la reverberación.',
      },
    ],
  },
  {
    category: 'Música electrónica',
    genres: [
      {
        name: 'House',
        description:
          'Música electrónica de baile con bombo en cada pulso, líneas de bajo repetitivas e influencias de la música disco.',
      },
      {
        name: 'Techno',
        description:
          'Música electrónica basada en patrones rítmicos repetitivos y sonidos sintetizados que evolucionan gradualmente.',
      },
      {
        name: 'Ambient',
        description:
          'Música que da protagonismo a las atmósferas, las texturas y la sensación de espacio.',
      },
      {
        name: 'Trance',
        description:
          'Música electrónica de baile con arpegios repetitivos, melodías sostenidas y subidas graduales de intensidad.',
      },
    ],
  },
];

export async function seedGenres(prisma: PrismaClient) {
  const categories = await prisma.category.findMany({
    where: {
      name: { in: genresByCategory.map((group) => group.category) },
    },
    select: { id: true, name: true },
  });

  const categoryIds = new Map(
    categories.map((category) => [category.name, category.id]),
  );

  const operations = genresByCategory.flatMap((group) => {
    const categoryId = categoryIds.get(group.category);

    if (!categoryId) {
      throw new Error(
        `Falta la categoría "${group.category}". ` +
          'Ejecuta primero: npx prisma db seed -- categories',
      );
    }

    return group.genres.map(({ name, description }) =>
      prisma.genre.upsert({
        where: { name },
        create: { name, description, categoryId },
        update: { description },
      }),
    );
  });

  await prisma.$transaction(operations);
  console.log(`Géneros con descripción procesados: ${operations.length}`);
}
