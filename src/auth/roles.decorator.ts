// src/auth/roles.decorator.ts
import { SetMetadata } from '@nestjs/common';
import { Role } from './role.enum';

// Key for metadata
export const ROLES_KEY = 'roles';

// Custom decorator
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
