import { PrismaClient } from '../../src/generated/prisma/client';

const artists = [
  // El Salvador · 5
  { name: 'Álvaro Torres', country: 'El Salvador' },
  { name: 'Los Hermanos Flores', country: 'El Salvador' },
  { name: 'Los Vikings de Usulután', country: 'El Salvador' },
  { name: 'Marito Rivera y su Grupo Bravo', country: 'El Salvador' },
  { name: 'Broncco', country: 'El Salvador' },

  // América Latina y el Caribe · 15
  { name: 'Juan Gabriel', country: 'México' },
  { name: 'Vicente Fernández', country: 'México' },
  { name: 'José José', country: 'México' },
  { name: 'Celia Cruz', country: 'Cuba' },
  { name: 'Buena Vista Social Club', country: 'Cuba' },
  { name: 'Héctor Lavoe', country: 'Puerto Rico' },
  { name: 'Juan Luis Guerra', country: 'República Dominicana' },
  { name: 'Rubén Blades', country: 'Panamá' },
  { name: 'Shakira', country: 'Colombia' },
  { name: 'Carlos Vives', country: 'Colombia' },
  { name: 'Soda Stereo', country: 'Argentina' },
  { name: 'Mercedes Sosa', country: 'Argentina' },
  { name: 'Los Prisioneros', country: 'Chile' },
  { name: 'Gilberto Gil', country: 'Brasil' },
  { name: 'Bob Marley & The Wailers', country: 'Jamaica' },

  // Estados Unidos y Canadá · 10
  { name: 'Michael Jackson', country: 'Estados Unidos' },
  { name: 'Prince', country: 'Estados Unidos' },
  { name: 'Whitney Houston', country: 'Estados Unidos' },
  { name: 'Madonna', country: 'Estados Unidos' },
  { name: 'Elvis Presley', country: 'Estados Unidos' },
  { name: 'Aretha Franklin', country: 'Estados Unidos' },
  { name: 'Miles Davis', country: 'Estados Unidos' },
  { name: 'Nirvana', country: 'Estados Unidos' },
  { name: 'Céline Dion', country: 'Canadá' },
  { name: 'Rush', country: 'Canadá' },

  // Europa · 12
  { name: 'The Beatles', country: 'Reino Unido' },
  { name: 'Queen', country: 'Reino Unido' },
  { name: 'Pink Floyd', country: 'Reino Unido' },
  { name: 'The Rolling Stones', country: 'Reino Unido' },
  { name: 'David Bowie', country: 'Reino Unido' },
  { name: 'ABBA', country: 'Suecia' },
  { name: 'Daft Punk', country: 'Francia' },
  { name: 'Kraftwerk', country: 'Alemania' },
  { name: 'U2', country: 'Irlanda' },
  { name: 'Julio Iglesias', country: 'España' },
  { name: 'Laura Pausini', country: 'Italia' },
  { name: 'a-ha', country: 'Noruega' },

  // África, Asia y Oceanía · 8
  { name: 'Fela Kuti', country: 'Nigeria' },
  { name: 'Miriam Makeba', country: 'Sudáfrica' },
  { name: "Youssou N'Dour", country: 'Senegal' },
  { name: 'Ravi Shankar', country: 'India' },
  { name: 'Ryuichi Sakamoto', country: 'Japón' },
  { name: 'BTS', country: 'Corea del Sur' },
  { name: 'AC/DC', country: 'Australia' },
  { name: 'Lorde', country: 'Nueva Zelanda' },
];

export async function seedArtists(prisma: PrismaClient) {
  const { count } = await prisma.artist.createMany({
    data: artists,
    skipDuplicates: true,
  });

  console.log(`Artistas agregados: ${count} de ${artists.length}`);
}
