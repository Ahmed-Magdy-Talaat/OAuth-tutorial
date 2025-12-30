import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';

/**
 * JWT payload structure
 */
interface JwtPayload {
    sub: string;  // User ID
    email: string;
}

/**
 * JWT Strategy for protected route authentication
 * 
 * This strategy:
 * 1. Extracts JWT from Authorization header (Bearer token)
 * 2. Verifies the token signature
 * 3. Decodes the payload
 * 4. Calls validate() with the payload
 * 
 * The validate() method should:
 * - Look up the user by ID from the token
 * - Return the user object (attached to request)
 * - Throw UnauthorizedException if user not found
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        private configService: ConfigService,
        private usersService: UsersService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET'),
        });
    }

    /**
     * Called after JWT is verified
     * 
     * @param payload - Decoded JWT payload
     * @returns User object or throws UnauthorizedException
     */
    async validate(payload: JwtPayload) {
        // TODO: Implement this method
        //
        // Look up user by ID from token payload:
        // const user = await this.usersService.findById(payload.sub);
        //
        // If user not found, throw unauthorized:
        // if (!user) {
        //   throw new UnauthorizedException();
        // }
        //
        // Return user (attaches to req.user):
        // return user;

        throw new UnauthorizedException('Not implemented');
    }
}
