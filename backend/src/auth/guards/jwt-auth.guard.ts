import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Guard that requires a valid JWT token
 * 
 * When applied to a route, this guard:
 * 1. Extracts JWT from Authorization header
 * 2. Verifies the token signature and expiration
 * 3. Calls JwtStrategy's validate() method
 * 4. User is attached to req.user
 * 
 * If token is invalid or missing, returns 401 Unauthorized
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') { }
