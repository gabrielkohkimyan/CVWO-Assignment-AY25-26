cat > README.md << 'EOF'

# Gossip with Go

A web forum application built with Go, React, and TypeScript for CVWO Assignment AY2025/26.

## Features

- **Topics:** Create, read, update, and delete discussion topics
- **Posts:** Create posts within topics with full CRUD operations
- **Comments:** Add comments to posts with edit and delete capabilities
- **Authentication:** Simple username-based authentication system
- **Responsive Design:** Mobile-friendly UI using Material-UI

## Tech Stack

### Backend

- **Go 1.21+**
- **Gin** - Web framework
- **GORM** - ORM for database operations
- **PostgreSQL** - Relational database

### Frontend

- **React 18+**
- **TypeScript**
- **Material-UI (MUI)** - UI component library
- **Axios** - HTTP client
- **React Router** - Client-side routing

## Prerequisites

- Go 1.21 or higher
- Node.js 18+ and npm
- PostgreSQL 15+

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:

```bash
   cd backend
```

2. Install dependencies:

```bash
   go mod download
```

3. Create a PostgreSQL database:

```bash
   psql -U postgres
   CREATE DATABASE gossip_forum;
   \q
```

4. Create a `.env` file in the `backend` directory:

```env
   DB_HOST=localhost
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=gossip_forum
   DB_PORT=5432
   PORT=8080
```

5. Run the backend:

```bash
   go run cmd/api/main.go
```

The backend should now be running on `http://localhost:8080`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
   cd frontend
```

2. Install dependencies:

```bash
   npm install
```

3. Start the development server:

```bash
   npm start
```

The frontend should now be running on `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/login` - Login with username

### Topics

- `GET /api/topics` - Get all topics
- `POST /api/topics` - Create new topic
- `GET /api/topics/:topicId` - Get specific topic
- `PUT /api/topics/:topicId` - Update topic
- `DELETE /api/topics/:topicId` - Delete topic

### Posts

- `GET /api/topics/:topicId/posts` - Get all posts in a topic
- `POST /api/topics/:topicId/posts` - Create new post
- `GET /api/posts/:postId` - Get specific post
- `PUT /api/posts/:postId` - Update post
- `DELETE /api/posts/:postId` - Delete post

### Comments

- `GET /api/posts/:postId/comments` - Get all comments for a post
- `POST /api/posts/:postId/comments` - Create new comment
- `GET /api/comments/:commentId` - Get specific comment
- `PUT /api/comments/:commentId` - Update comment
- `DELETE /api/comments/:commentId` - Delete comment

## Project Structure

```
gossip-with-go/
├── backend/
│   ├── cmd/
│   │   └── api/
│   │       └── main.go
│   ├── internal/
│   │   ├── models/
│   │   ├── handlers/
│   │   ├── database/
│   │   └── middleware/
│   ├── go.mod
│   └── go.sum
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── types/
│   │   ├── contexts/
│   │   └── App.tsx
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Development

- Backend runs on port 8080
- Frontend runs on port 3000
- CORS is configured to allow requests from localhost:3000

## License

This project is created for educational purposes as part of the CVWO Assignment AY2025/26.

## Author

Koh Kim Yan Gabriel
A0315277B
EOF
