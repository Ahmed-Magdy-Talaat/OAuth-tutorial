import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Guard that triggers Google OAuth authentication
 * 
 * When applied to a route, this guard:
 * 1. Redirects to Google's OAuth consent screen
 * 2. After user grants permission, Google redirects back
 * 3. The GoogleStrategy's validate() method is called
 * 4. User is attached to req.user
 */
@Injectable()
export class GoogleAuthGuard extends AuthGuard('google') { }
