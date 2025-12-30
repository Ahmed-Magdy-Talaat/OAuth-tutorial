import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { User } from '../users/entities/user.entity';

/**
 * Authentication service for handling JWT operations
 */
@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        private configService: ConfigService,
    ) { }

    /**
     * Generate a JWT token for an authenticated user
     * 
     * This is called after successful OAuth authentication.
     * The token contains the user ID and email as payload.
     * 
     * @param user - The authenticated user
     * @returns JWT token string
     */
    generateToken(user: User): string {
        // TODO: Implement this method
        //
        // Create payload with user info:
        // const payload = {
        //   sub: user.id,    // Standard JWT claim for subject (user ID)
        //   email: user.email,
        // };
        //
        // Sign and return the token:
        // return this.jwtService.sign(payload);

        throw new Error('Not implemented');
    }

    /**
     * Get the frontend URL for redirecting after OAuth
     */
    getFrontendUrl(): string {
        return this.configService.get('FRONTEND_URL') || 'http://localhost:5173';
    }
}
