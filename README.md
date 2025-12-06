# CTF Platform

A full-stack Capture The Flag (CTF) challenge platform built with Next.js, PostgreSQL, and Docker.

## Features

### User Features
- User registration and authentication
- Browse available challenges by category
- Submit flags and track progress
- View personal stats (solves, points, rank)
- Leaderboard rankings

### Admin Features
- Full CRUD operations for challenges
- View all user submissions and attempts
- Activate/deactivate challenges
- Monitor platform activity

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes & Server Actions
- **Database**: PostgreSQL (Neon)
- **Authentication**: JWT with secure HttpOnly cookies, bcrypt password hashing
- **Containerization**: Docker & Docker Compose

## Architecture

\`\`\`
┌─────────────────────────────────────────────────────────────┐
│                      Client (Browser)                       │
├─────────────────────────────────────────────────────────────┤
│                     Next.js Frontend                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Pages     │  │ Components  │  │  Client Components  │ │
│  │  (RSC)      │  │  (Server)   │  │  (Interactive UI)   │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                   Server Actions & API                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │   Auth      │  │ Challenges  │  │   Submissions       │ │
│  │  Actions    │  │  Actions    │  │   Actions           │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                      Data Layer                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │  lib/db.ts  │  │ lib/auth.ts │  │  lib/challenges.ts  │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                    PostgreSQL Database                      │
│  ┌─────────┐  ┌────────────┐  ┌───────────┐  ┌──────────┐ │
│  │  users  │  │ challenges │  │submissions│  │  solves  │ │
│  └─────────┘  └────────────┘  └───────────┘  └──────────┘ │
└─────────────────────────────────────────────────────────────┘
\`\`\`

## Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose (for containerized deployment)
- PostgreSQL database (or use the provided Docker setup)

### Environment Variables

Create a `.env` file in the root directory:

\`\`\`env
# Database
DATABASE_URL=postgresql://user:password@host:5432/database

# Authentication
JWT_SECRET=your-super-secret-jwt-key-change-in-production
\`\`\`

### Local Development

1. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Set up the database:**
   Run the SQL scripts in the `scripts/` folder to create tables and seed data.

3. **Start the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Docker Deployment

1. **Build and start containers:**
   \`\`\`bash
   docker-compose up --build
   \`\`\`

2. **Access the application:**
   Navigate to [http://localhost:3000](http://localhost:3000)

3. **Stop containers:**
   \`\`\`bash
   docker-compose down
   \`\`\`

## Database Schema

### Users Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| email | VARCHAR(255) | Unique email |
| password_hash | VARCHAR(255) | Bcrypt hashed password |
| username | VARCHAR(50) | Unique username |
| role | VARCHAR(20) | 'user' or 'admin' |
| created_at | TIMESTAMP | Creation timestamp |

### Challenges Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| title | VARCHAR(255) | Challenge title |
| description | TEXT | Challenge description |
| flag | VARCHAR(255) | The correct flag |
| difficulty | VARCHAR(20) | easy/medium/hard/expert |
| points | INTEGER | Points awarded |
| category | VARCHAR(50) | Challenge category |
| is_active | BOOLEAN | Visibility status |

### Submissions Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to users |
| challenge_id | UUID | Foreign key to challenges |
| submitted_flag | VARCHAR(255) | User's submission |
| is_correct | BOOLEAN | Whether it was correct |
| submitted_at | TIMESTAMP | Submission timestamp |

### Solves Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to users |
| challenge_id | UUID | Foreign key to challenges |
| solved_at | TIMESTAMP | Solve timestamp |

## API Endpoints (Server Actions)

### Authentication
- `register(formData)` - Create new user account
- `login(formData)` - Authenticate user
- `logout()` - Clear session
- `getSession()` - Get current user

### Challenges
- `createChallengeAction(formData)` - Admin: Create challenge
- `updateChallengeAction(id, formData)` - Admin: Update challenge
- `deleteChallengeAction(id)` - Admin: Delete challenge
- `submitFlagAction(challengeId, flag)` - User: Submit flag

## Security Features

- **Password Hashing**: bcrypt with 12 rounds
- **JWT Authentication**: Signed tokens with 7-day expiration
- **HttpOnly Cookies**: Prevents XSS token theft
- **Role-based Access**: Admin routes protected server-side
- **Input Validation**: All inputs validated before processing
- **SQL Injection Prevention**: Parameterized queries via Neon client

## Default Admin Account

After running the seed script:
- **Email**: admin@ctf.local
- **Password**: admin123

**Important**: Change this immediately in production!

## License

MIT
