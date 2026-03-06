import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { CreateAuthDto } from './dto/create-auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';

function comparePassword(
  plain: string,
  hash: string,
): Promise<boolean> {
  return new Promise((resolve, reject) => {
    bcrypt.compare(plain, hash, (err, same) => {
      if (err) return reject(err);
      resolve(same);
    });
  });
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: {
        role: {
          include: {
            permissions: {
              include: { permission: true },
            },
          },
        },
        personne: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      throw new UnauthorizedException('Identifiants invalides');
    }

    return user;
  }

  async login(dto: CreateAuthDto) {
    const user = await this.validateUser(dto.email, dto.password);

    const permissions =
      user.role?.permissions
        ?.map((rp) => rp.permission?.name)
        .filter(Boolean) || [];



    const payload = { sub: user.id, email: user.email, permissions };

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Compte désactivé Veuillez contacter l\'administrateur');
    }

    const accessToken = await this.jwtService.signAsync(payload);

    return {
    
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        personne: user.personne,
        permissions ,
      },
      accessToken,
    };
  }
}
