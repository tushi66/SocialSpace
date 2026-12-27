# SocialSpace – Mini Social Media Application

A full-stack social media application where users can register, log in, create posts, upload images, like posts, and comment on posts.

## Features

- **User Authentication:** Register and log in using email and password.
- **Create Posts:** Share text posts, image posts, or both.
- **Public Feed:** View posts shared by all users.
- **Image Upload:** Upload and store images using Cloudinary.
- **Like & Unlike:** Like or remove likes from posts.
- **Comments:** Add comments and display commenter usernames.
- **Responsive Design:** Works on desktop, tablet, and mobile devices.
- **Persistent Data:** Store users and posts in MongoDB Atlas.

## Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Bootstrap
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Multer
- Cloudinary

## Project Structure

```text
social-app/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd social-app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend:

```bash
npm start
```

Backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in an existing user |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/posts` | Get all posts |
| POST | `/api/posts` | Create a post |
| PUT | `/api/posts/:id/like` | Like or unlike a post |
| POST | `/api/posts/:id/comment` | Add a comment |

Protected endpoints require a valid JWT authentication token.

## Database

MongoDB Atlas is used to store application data.

The application uses exactly two collections:

- **users:** Stores user account information.
- **posts:** Stores posts, image URLs, likes, and comments.

Likes and comments are embedded within their respective post documents.

## Image Storage

Cloudinary is used to upload and store post images. The resulting image URL is saved in MongoDB.

## Author

**Tushar Patel**

Full Stack Development Intern Candidate

## License

This project was created for educational and internship assignment purposes.