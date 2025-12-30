import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { User } from '../users/entities/user.entity';

/**
 * Request type with authenticated user
 */
interface AuthenticatedRequest extends Request {
    user: User;
}

/**
 * Authentication controller
 * 
 * Endpoints:
 * - GET /auth/google - Initiates Google OAuth flow
 * - GET /auth/google/callback - Handles OAuth callback
 * - GET /auth/me - Returns current user (requires JWT)
 * - POST /auth/logout - Logs out user
 */
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    /**
     * Initiates Google OAuth flow
     * 
     * The GoogleAuthGuard automatically redirects to Google's
     * consent screen. No implementation needed here.
     */
    @Get('google')
    @UseGuards(GoogleAuthGuard)
    async googleAuth() {
        // Guard handles redirect to Google
    }

    /**
     * Handles OAuth callback from Google
     * 
     * After user grants permission, Google redirects here with an auth code.
     * The GoogleAuthGuard exchanges the code for tokens and fetches the profile.
     * The user is attached to req.user by the GoogleStrategy.
     * 
     * We then:
     * 1. Generate a JWT for the user
     * 2. Redirect to frontend with the token
     */
    @Get('google/callback')
    @UseGuards(GoogleAuthGuard)
    async googleAuthCallback(
        @Req() req: AuthenticatedRequest,
        @Res() res: Response,
    ) {
        // TODO: Implement this method
        //
        // Generate JWT for the authenticated user:
        // const token = this.authService.generateToken(req.user);
        //
        // Redirect to frontend with token in query params:
        // const frontendUrl = this.authService.getFrontendUrl();
        // res.redirect(`${frontendUrl}?token=${token}`);

        res.status(501).send('Not implemented');
    }

    /**
     * Returns the current authenticated user's profile
     * 
     * Requires a valid JWT in the Authorization header.
     * The JwtAuthGuard verifies the token and attaches user to req.user.
     */
    @Get('me')
    @UseGuards(JwtAuthGuard)
    async getProfile(@Req() req: AuthenticatedRequest) {
        // TODO: Implement this method
        //
        // Return the user from the request (attached by JwtStrategy):
        // return req.user;

        throw new Error('Not implemented');
    }

    /**
     * Logs out the user
     * 
     * With JWT auth, logout is typically handled client-side by
     * removing the token. This endpoint can be used for:
     * - Invalidating refresh tokens (if implemented)
     * - Logging the logout event
     * - Revoking OAuth provider tokens
     */
    @Get('logout')
    @UseGuards(JwtAuthGuard)
    async logout(@Req() req: AuthenticatedRequest) {
        // TODO: Implement this method (optional)
        //
        // For basic JWT auth, just return success:
        // return { message: 'Logged out successfully' };
        //
        // For more advanced logout:
        // - Add token to a blocklist
        // - Revoke refresh tokens
        // - Revoke OAuth provider tokens

        return { message: 'Not implemented' };
    }
}
