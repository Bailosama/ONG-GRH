import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UserStatus } from 'src/generated/prisma/enums';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Crée un nouvel utilisateur avec mot de passe haché
   * Gère l'accès technique au logiciel (Email, Mot de passe haché, Rôle)
   */

   private async getDefaultRoleId(organisationId: string): Promise<string> {
    // console.log('Recherche du rôle EMPLOYEE pour organisationId:', organisationId);

    // Chercher d'abord le rôle spécifique à l'organisation
    let defaultRole = await this.prisma.role.findFirst({
      where: {
        name: 'EMPLOYEE'
            },
      select: { id: true },
    });

    // Si pas trouvé, chercher les rôles globaux 
    if (!defaultRole) {
      defaultRole = await this.prisma.role.findFirst({
        where: {
          name: 'EMPLOYEE',
        },
        select: { id: true },
      });
    }


    if (!defaultRole) {
      throw new BadRequestException(
        "Le rôle par défaut 'EMPLOYEE' n'est pas défini.",
      );
    }
    return defaultRole.id;
  }
  
  async create(createUserDto: CreateUserDto) {
    // Vérifier l'unicité de l'email
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new BadRequestException(
        'Cet email est déjà utilisé par un autre utilisateur',
      );
    }

    // Vérifier que le rôle existe
    const role = await this.prisma.role.findUnique({
      where: { id: createUserDto.roleId },
    });

    if (!role) {
      throw new BadRequestException(
        `Le rôle avec l'ID "${createUserDto.roleId}" n'existe pas`,
      );
    }

    // Vérifier que personneId existe si fourni
    if (createUserDto.personneId) {
      const personne = await this.prisma.personne.findUnique({
        where: { id: createUserDto.personneId },
      });

      if (!personne) {
        throw new BadRequestException(
          `La personne avec l'ID "${createUserDto.personneId}" n'existe pas`,
        );
      }
      //     let finalRoleId = createUserDto.roleId;

      // if (!finalRoleId) {
      //   finalRoleId = await this.getDefaultRoleId('default');
      // }


      // Vérifier que cette personne n'est pas déjà liée à un autre utilisateur
      const existingUserWithPersonne = await this.prisma.user.findUnique({
        where: { personneId: createUserDto.personneId },
      });

      if (existingUserWithPersonne) {
        throw new BadRequestException(
          'Cette personne est déjà associée à un autre utilisateur',
        );
      }
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    // Créer l'utilisateur
    const user = await this.prisma.user.create({
      data: {
        email: createUserDto.email,
        password: hashedPassword,
        roleId: createUserDto.roleId,
        personneId: createUserDto.personneId,
        status: UserStatus.ACTIVE,
      },
      include: {
        role: true,
        personne: true,
      },
    });

    // Exclure le mot de passe de la réponse
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Récupère tous les utilisateurs (sans mot de passe)
   */
  async findAll() {
    const users = await this.prisma.user.findMany({
      include: {
        role: true,
        personne: true,
      },
    });

    // Exclure les mots de passe de la réponse
    return users.map(({ password, ...user }) => user);
  }

  /**
   * Récupère un utilisateur par son ID (sans mot de passe)
   */
  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        role: true,
        personne: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`Utilisateur avec l'ID "${id}" introuvable`);
    }

    // Exclure le mot de passe de la réponse
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Met à jour un utilisateur
   * Si le mot de passe est modifié, il sera automatiquement haché
   */
  async update(id: string, updateUserDto: UpdateUserDto) {
    // Vérifier que l'utilisateur existe
    const existingUser = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) {
      throw new NotFoundException(`Utilisateur avec l'ID "${id}" introuvable`);
    }

    // Vérifier l'unicité de l'email si modifié
    if (updateUserDto.email && updateUserDto.email !== existingUser.email) {
      const emailExists = await this.prisma.user.findUnique({
        where: { email: updateUserDto.email },
      });

      if (emailExists) {
        throw new BadRequestException(
          'Cet email est déjà utilisé par un autre utilisateur',
        );
      }
    }

    // Vérifier que le rôle existe si modifié
    if (updateUserDto.roleId) {
      const role = await this.prisma.role.findUnique({
        where: { id: updateUserDto.roleId },
      });

      if (!role) {
        throw new BadRequestException(
          `Le rôle avec l'ID "${updateUserDto.roleId}" n'existe pas`,
        );
      }
    }

    // Vérifier personneId si modifié
    if (updateUserDto.personneId !== undefined) {
      if (updateUserDto.personneId === null) {
        // Permettre de retirer la liaison avec une personne
        updateUserDto.personneId = undefined;
      } else {
        const personne = await this.prisma.personne.findUnique({
          where: { id: updateUserDto.personneId },
        });

        if (!personne) {
          throw new BadRequestException(
            `La personne avec l'ID "${updateUserDto.personneId}" n'existe pas`,
          );
        }

        // Vérifier que cette personne n'est pas déjà liée à un autre utilisateur
        const existingUserWithPersonne = await this.prisma.user.findFirst({
          where: {
            personneId: updateUserDto.personneId,
            NOT: { id },
          },
        });

        if (existingUserWithPersonne) {
          throw new BadRequestException(
            'Cette personne est déjà associée à un autre utilisateur',
          );
        }
      }
    }

    // Hasher le mot de passe si modifié
    const updateData: any = { ...updateUserDto };
    if (updateUserDto.password) {
      updateData.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: updateData,
      include: {
        role: true,
        personne: true,
      },
    });

    // Exclure le mot de passe de la réponse
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Supprime un utilisateur
   */
  async remove(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`Utilisateur avec l'ID "${id}" introuvable`);
    }

    await this.prisma.user.delete({
      where: { id },
    });

    return { message: `Utilisateur avec l'ID "${id}" supprimé avec succès` };
  }
}
