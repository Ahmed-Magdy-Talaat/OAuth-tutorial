import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

/**
 * User profile data from OAuth provider
 */
interface OAuthProfile {
    providerId: string;
    email: string;
    name: string;
    picture?: string;
}

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    /**
     * Find a user by their ID
     */
    async findById(id: string): Promise<User | null> {
        // TODO: Implement this method
        // return this.usersRepository.findOne({ where: { id } });
        throw new Error('Not implemented');
    }

    /**
     * Find a user by their email
     */
    async findByEmail(email: string): Promise<User | null> {
        // TODO: Implement this method
        // return this.usersRepository.findOne({ where: { email } });
        throw new Error('Not implemented');
    }

    /**
     * Find a user by their OAuth provider ID
     */
    async findByProviderId(provider: string, providerId: string): Promise<User | null> {
        // TODO: Implement this method
        // return this.usersRepository.findOne({ 
        //   where: { provider, providerId } 
        // });
        throw new Error('Not implemented');
    }

    /**
     * Create or update a user from OAuth profile data
     * 
     * This is called after successful OAuth authentication.
     * If a user with the same provider/providerId exists, update their info.
     * Otherwise, create a new user.
     */
    async findOrCreate(profile: OAuthProfile): Promise<User> {
        // TODO: Implement this method
        // 
        // 1. Try to find existing user by providerId
        // let user = await this.findByProviderId('google', profile.providerId);
        // 
        // 2. If found, update their profile (name, picture might change)
        // if (user) {
        //   user.name = profile.name;
        //   user.picture = profile.picture;
        //   return this.usersRepository.save(user);
        // }
        // 
        // 3. If not found, create new user
        // user = this.usersRepository.create({
        //   email: profile.email,
        //   name: profile.name,
        //   picture: profile.picture,
        //   provider: 'google',
        //   providerId: profile.providerId,
        // });
        // 
        // return this.usersRepository.save(user);

        throw new Error('Not implemented');
    }
}
