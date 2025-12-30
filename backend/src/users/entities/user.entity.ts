import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

/**
 * User entity stored in PostgreSQL
 * 
 * This entity stores user data obtained from OAuth providers.
 * The providerId field stores the unique ID from the OAuth provider
 * to identify users across sessions.
 */
@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ unique: true })
    email: string;

    @Column()
    name: string;

    @Column({ nullable: true })
    picture: string;

    @Column({ default: 'google' })
    provider: string;

    @Column()
    providerId: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
