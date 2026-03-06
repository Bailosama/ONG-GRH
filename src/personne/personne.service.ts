import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreatePersonneDto } from './dto/create-personne.dto';
import { UpdatePersonneDto } from './dto/update-personne.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { SearchPersonneDto } from './dto/search-personne.dto';

@Injectable()
export class PersonneService {
  constructor(private readonly prisma: PrismaService) {}

  private async checkBirthday(dateNaissance?: string | Date) {
    const today = new Date();
    const naissance = dateNaissance ? new Date(dateNaissance) : today;
    if (naissance > today) {
      throw new BadRequestException('Date de naissance cannot be in the future');
    }
    return naissance;

  }
  async create(createPersonneDto: CreatePersonneDto) {
  
    const existingPersonne = await this.prisma.personne.findUnique({
      where: {
        email: createPersonneDto.email,
      },
    });
    if (existingPersonne) {
      throw new BadRequestException('Personne already exists');
    }
    const existingphone = await this.prisma.personne.findFirst({
      where: {
        telephone: createPersonneDto.telephone,
      },
    });
    if (existingphone) {
      throw new BadRequestException('Phone already exists');
    }
    const birthday = await this.checkBirthday(createPersonneDto.dateNaissance);
    const personne = await this.prisma.personne.create({
      data: {
        ...createPersonneDto,
        dateNaissance: birthday,
      },
    });
    return {
      message: 'Personne created successfully',
      personne,
    };
  }

  async findAll(filters: SearchPersonneDto) {
    const { nom, prenom, typePersonnel } = filters;

    return this.prisma.personne.findMany({
      where: {
        ...(nom
          ? {
              nom: {
                contains: nom,
                mode: 'insensitive',
              },
            }
          : {}),
        ...(prenom
          ? {
              prenom: {
                contains: prenom,
                mode: 'insensitive',
              },
            }
          : {}),
        ...(typePersonnel ? { typePersonnel } : {}),
      },
    });
  }

  async findOne(id: string) {
    const personne = await this.prisma.personne.findUnique({
      where: { id },
    });
    if (!personne) {
      throw new NotFoundException('Personne not found');
    }
    return personne;
  }

  /**
   * Lie un compte User existant à une Personne existante.
   */
  async linkUser(personneId: string, userId: string) {
    const personne = await this.prisma.personne.findUnique({
      where: { id: personneId },
    });

    if (!personne) {
      throw new NotFoundException('Personne not found');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Vérifier si l'utilisateur est déjà lié à une autre personne
    if (user.personneId && user.personneId !== personneId) {
      throw new BadRequestException(
        'Cet utilisateur est déjà lié à une autre personne',
      );
    }

    // Vérifier si la personne est déjà liée à un autre utilisateur
    const existingUserWithPersonne = await this.prisma.user.findFirst({
      where: {
        personneId: personneId,
        NOT: { id: userId },
      },
    });

    if (existingUserWithPersonne) {
      throw new BadRequestException(
        'Cette personne est déjà associée à un autre utilisateur',
      );
    }

    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data: { personneId: personneId },
      include: {
        role: true,
        personne: true,
      },
    });

    const { password, ...userWithoutPassword } = updatedUser as any;
    return userWithoutPassword;
  }

  update(id: string, updatePersonneDto: UpdatePersonneDto) {
    return `This action updates a #${id} personne`;
  }

  remove(id: string) {
    return `This action removes a #${id} personne`;
  }
}
