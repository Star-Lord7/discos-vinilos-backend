import {
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';

import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly genreSelect = {
    id: true,
    name: true,
    description: true,
    active: true,
    categoryId: true,
    category: {
      select: {
        id: true,
        name: true,
      },
    },
  } as const;

  async create(createGenreDto: CreateGenreDto) {
    try {
      await this.validateCategory(createGenreDto.categoryId);

      const newGenre = await this.prisma.genre.create({
        data: {
          name: createGenreDto.name,
          description: createGenreDto.description,
          categoryId: createGenreDto.categoryId,
        },
        select: this.genreSelect,
      });

      return {
        message: 'Género creado correctamente',
        data: newGenre,
      };
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  findAll() {
    return this.prisma.genre.findMany({
      select: this.genreSelect,
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      select: this.genreSelect,
    });

    if (!genre) {
      throw new NotFoundException(`Género con el id ${id} no encontrado`);
    }

    return genre;
  }

  async update(id: string, updateGenreDto: UpdateGenreDto) {
    try {
      const genre = await this.findOne(id);

      const { categoryId } = updateGenreDto;

      if (categoryId !== undefined) {
        await this.validateCategory(categoryId);

        if (categoryId !== genre.categoryId) {
          const associatedProducts = await this.prisma.product.count({
            where: {
              genreId: id,
            },
          });

          if (associatedProducts > 0) {
            throw new ConflictException(
              'No se puede cambiar la categoría del género porque tiene discos asociados',
            );
          }
        }
      }

      const updatedGenre = await this.prisma.genre.update({
        where: { id },
        data: updateGenreDto,
        select: this.genreSelect,
      });

      return {
        message: 'Género actualizado correctamente',
        data: updatedGenre,
      };
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.genre.delete({
        where: { id },
      });

      return {
        message: 'Género eliminado correctamente',
        id,
      };
    } catch (error) {
      this.handleDBExceptions(error);
    }
  }

  private async validateCategory(categoryId: string) {
    const category = await this.prisma.category.findUnique({
      where: {
        id: categoryId,
      },
      select: {
        id: true,
      },
    });

    if (!category) {
      throw new NotFoundException('La categoría seleccionada no existe');
    }

    return category;
  }

  private handleDBExceptions(error: any): never {
    if (error instanceof HttpException) {
      throw error;
    }

    if (error.code === 'P2002') {
      throw new ConflictException('El género ya existe en la base de datos');
    }

    if (error.code === 'P2025') {
      throw new NotFoundException('Género no encontrado');
    }

    if (error.code === 'P2003') {
      throw new ConflictException(
        'La operación no se puede realizar porque existen registros relacionados',
      );
    }

    console.error(error);

    throw new InternalServerErrorException(
      'Error inesperado, revisar logs del servidor',
    );
  }
}
