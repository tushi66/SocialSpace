# SocialSpace – Mini Social Media Application

SocialSpace is a full-stack social media application where users can register, log in, share text and image posts, view a public feed, like posts, and comment on posts.

## Features

- **User Authentication:** Register and log in using email and password.
- **Create Posts:** Share text posts, image posts, or both.
- **Public Feed:** View posts shared by all registered users.
- **Image Upload:** Upload images using Cloudinary.
- **Like & Unlike:** Like or remove likes from posts.
- **Comments:** Add comments and view commenter usernames.
- **Pagination:** Load posts in pages for better feed performance.
- **Responsive Design:** Designed for desktop, tablet, and mobile devices.
- **Persistent Data:** Store users and posts in MongoDB Atlas.

## Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Bootstrap
- CSS

## Project Structure

```text
social-app/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd social-app
```

### 2. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

Base URL: `http://localhost:5000`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in a user |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/posts` | Get public posts |
| POST | `/api/posts` | Create a post |
| PUT | `/api/posts/:id/like` | Like or unlike a post |
| POST | `/api/posts/:id/comment` | Add a comment |

Protected endpoints require a valid authentication token.

## Author

**Tushar Patel**

Full Stack Web Development

GitHub: https://github.com/tushi66

LinkedIn: https://www.linkedin.com/in/tusharpatel8066/
