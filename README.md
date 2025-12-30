# OAuth 2.0 Tutorial Project

A hands-on tutorial for understanding OAuth 2.0 authentication with Google, using React frontend and NestJS backend.

## Project Structure

```
├── frontend/          # React + TypeScript + Vite
├── backend/           # NestJS + TypeScript (template)
├── docker-compose.yml # PostgreSQL database
└── README.md
```

## Quick Start

### 1. Start the Database

```bash
docker-compose up -d
```

PostgreSQL will be available at `localhost:5433`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

### 3. Backend (after you implement it)

```bash
cd backend
npm install
npm run start:dev
```

## Environment Variables

### Backend (.env)

```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5433
DATABASE_USER=oauth_user
DATABASE_PASSWORD=oauth_password
DATABASE_NAME=oauth_tutorial

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3001/auth/google/callback

# JWT
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRATION=7d

# App
FRONTEND_URL=http://localhost:5173
```

## OAuth 2.0 Flow

```
1. User clicks "Sign in with Google"
2. Frontend redirects to Google OAuth consent screen
3. User grants permission
4. Google redirects to backend callback URL with auth code
5. Backend exchanges code for access token
6. Backend fetches user profile from Google
7. Backend creates/updates user in database
8. Backend generates JWT and redirects to frontend
9. Frontend stores JWT and shows authenticated state
```
