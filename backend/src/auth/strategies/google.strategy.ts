import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback, Profile } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';

/**
 * Google OAuth 2.0 Strategy using Passport.js
 * 
 * This strategy handles the OAuth flow:
 * 1. Redirects user to Google's consent screen
 * 2. Receives authorization code after user grants permission
 * 3. Exchanges code for access token (handled by passport)
 * 4. Fetches user profile from Google
 * 5. Calls validate() with the profile data
 * 
 * The validate() method should:
 * - Create/update user in database
 * - Return the user object (attached to request)
 */
@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(
        private configService: ConfigService,
        private usersService: UsersService,
    ) {
        super({
            clientID: configService.get('GOOGLE_CLIENT_ID'),
            clientSecret: configService.get('GOOGLE_CLIENT_SECRET'),
            callbackURL: configService.get('GOOGLE_CALLBACK_URL'),
            scope: ['email', 'profile'],
        });
    }

    /**
     * Called after Google returns user profile
     * 
     * @param accessToken - Token to access Google APIs (if needed)
     * @param refreshToken - Token to refresh access token
     * @param profile - User profile from Google
     * @param done - Callback to complete authentication
     */
    async validate(
        accessToken: string,
        refreshToken: string,
        profile: Profile,
        done: VerifyCallback,
    ): Promise<void> {
        // TODO: Implement this method
        //
        // Extract user data from Google profile:
        // const { id, emails, displayName, photos } = profile;
        //
        // Create or update user in database:
        // const user = await this.usersService.findOrCreate({
        //   providerId: id,
        //   email: emails[0].value,
        //   name: displayName,
        //   picture: photos?.[0]?.value,
        // });
        //
        // Call done with user (attaches to req.user):
        // done(null, user);

        done(new Error('Not implemented'), undefined);
    }
}
