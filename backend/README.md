# NestJS OAuth Backend Template

This is a template for the NestJS backend with Google OAuth 2.0 authentication.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Then edit `.env` with your values:
- Get Google OAuth credentials from [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
- Generate a secure JWT secret: `openssl rand -base64 32`

### 3. Start the database

```bash
# From project root
docker-compose up -d
```

### 4. Start the server

```bash
npm run start:dev
```

## Implementation Guide

You need to implement the following methods marked with `TODO`:

### 1. `UsersService` (`src/users/users.service.ts`)

- `findById()` - Find user by ID
- `findByEmail()` - Find user by email  
- `findByProviderId()` - Find user by OAuth provider ID
- `findOrCreate()` - Create or update user from OAuth profile

### 2. `GoogleStrategy` (`src/auth/strategies/google.strategy.ts`)

- `validate()` - Process Google OAuth profile and create/update user

### 3. `JwtStrategy` (`src/auth/strategies/jwt.strategy.ts`)

- `validate()` - Verify JWT payload and return user

### 4. `AuthService` (`src/auth/auth.service.ts`)

- `generateToken()` - Generate JWT for authenticated user

### 5. `AuthController` (`src/auth/auth.controller.ts`)

- `googleAuthCallback()` - Handle OAuth callback and redirect with token
- `getProfile()` - Return current user profile
- `logout()` - Handle user logout

## OAuth Flow Diagram

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  User    │     │ Frontend │     │ Backend  │     │  Google  │
└────┬─────┘     └────┬─────┘     └────┬─────┘     └────┬─────┘
     │                │                │                │
     │  Click Login   │                │                │
     │───────────────>│                │                │
     │                │                │                │
     │                │  GET /auth/google              │
     │                │───────────────>│                │
     │                │                │                │
     │                │                │  Redirect      │
     │                │                │───────────────>│
     │                │                │                │
     │     Show consent screen         │<───────────────│
     │<────────────────────────────────────────────────│
     │                │                │                │
     │  Grant access  │                │                │
     │────────────────────────────────────────────────>│
     │                │                │                │
     │                │                │  Auth code     │
     │                │                │<───────────────│
     │                │                │                │
     │                │                │  Exchange code │
     │                │                │───────────────>│
     │                │                │                │
     │                │                │  Access token  │
     │                │                │<───────────────│
     │                │                │                │
     │                │                │  Fetch profile │
     │                │                │───────────────>│
     │                │                │                │
     │                │                │  User profile  │
     │                │                │<───────────────│
     │                │                │                │
     │                │  Redirect + JWT│                │
     │                │<───────────────│                │
     │                │                │                │
     │   Show dashboard                │                │
     │<───────────────│                │                │
     │                │                │                │
```

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/auth/google` | Initiates Google OAuth | No |
| GET | `/auth/google/callback` | OAuth callback | No |
| GET | `/auth/me` | Get current user | JWT |
| GET | `/auth/logout` | Logout user | JWT |
