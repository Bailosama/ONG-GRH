import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from 'src/prisma/prisma.service';

interface JwtPayload {
  sub: string; // id de l'utilisateur
  email?: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  private readonly logger = new Logger(JwtStrategy.name);

  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'changeme', // à surcharger via env
    });
  }

  async validate(payload: JwtPayload) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id: payload.sub },
        include: {
          role: {
            include: {
              permissions: {
                include: {
                  permission: true,
                },
              },
            },
          },
          personne: true,
        },
      });

      if (!user) {
        throw new UnauthorizedException('Utilisateur non trouvé');
      }

      const permissions =
        user.role?.permissions
          ?.map((rp) => rp.permission?.name)
          .filter(Boolean) || [];

      return {
        id: user.id,
        email: user.email,
        role: user.role,
        permissions,
        personne: user.personne,
      };
    } catch (error) {
      this.logger.error('Erreur lors de la validation du token JWT:', error);
      throw new UnauthorizedException("Erreur d'authentification");
    }
  }
}

