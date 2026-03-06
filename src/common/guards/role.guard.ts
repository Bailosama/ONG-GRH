// src/common/guards/role.guard.ts

import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';
import { ROLES_KEY } from '../decorators/roles.decorator.js';
import { PERMISSIONS_KEY } from '../decorators/require-permissions.decorator.js';
import { Role } from '../enums/role.enum';
import { Permission } from '../enums/permission.enum';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Vérifier si la route est publique
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      return true;
    }

    // Récupérer les rôles requis
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // Récupérer les permissions requises
    const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Si aucun rôle ni permission requis, autoriser
    if (!requiredRoles && !requiredPermissions) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.role) {
      throw new ForbiddenException('Utilisateur ou rôle non défini');
    }

    // CORRECTION 1 : Utiliser le nom du rôle (string)
    const userRoleName = user.role.nom; // ← "EMPLOYE", "SUPER_ADMIN", etc.

    // Vérifier les rôles
    if (requiredRoles && requiredRoles.length > 0) {
      const hasRole = requiredRoles.some((role) => role === userRoleName);

      if (!hasRole) {
        throw new ForbiddenException(
          `Accès refusé. Rôles requis: ${requiredRoles.join(', ')}. Votre rôle: ${userRoleName}`,
        );
      }
    }

    // CORRECTION 2 : Les permissions sont dans user.role.permissions
    if (requiredPermissions && requiredPermissions.length > 0) {
      const userPermissions: string[] = user.role.permissions || [];

      const hasAllPermissions = requiredPermissions.every((permission) =>
        userPermissions.includes(permission),
      );

      if (!hasAllPermissions) {
        const missing = requiredPermissions.filter(
          (p) => !userPermissions.includes(p),
        );
        throw new ForbiddenException(
          `Accès refusé. Permissions manquantes: ${missing.join(', ')}`,
        );
      }
    }

    return true;
  }
}
