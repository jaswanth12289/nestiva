import {
  Injectable,
  CanActivate,
  ExecutionContext,
  SetMetadata,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PermissionKey } from '@nestiva/shared';
import { RequestContext } from './request-context';

export const PERMISSION_KEY = 'required_permission';
export const RequirePermission = (permission: PermissionKey) =>
  SetMetadata(PERMISSION_KEY, permission);

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermission = this.reflector.getAllAndOverride<PermissionKey>(
      PERMISSION_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredPermission) {
      return true; // No permission check required for this route
    }

    const currentContext = RequestContext.currentContext();
    const userRoles = currentContext?.roles || ['USER'];

    // SUPER_ADMIN has full permissions by default
    if (userRoles.includes('SUPER_ADMIN')) {
      return true;
    }

    // Role-permission mapping check
    const rolePermissionsMap: Record<string, PermissionKey[]> = {
      ADMIN: [
        'company:create',
        'company:update',
        'company:delete',
        'job:create',
        'job:update',
        'job:delete',
        'property:create',
        'property:update',
        'property:delete',
        'users:manage',
        'system:analytics',
      ],
      COMPANY_HR: ['company:update', 'job:create', 'job:update', 'job:delete'],
      PROPERTY_OWNER: ['property:create', 'property:update', 'property:delete'],
    };

    const hasPermission = userRoles.some((role) =>
      rolePermissionsMap[role]?.includes(requiredPermission),
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `Permission denied: Requires '${requiredPermission}' permission`,
      );
    }

    return true;
  }
}
