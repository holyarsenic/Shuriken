
# Shuriken

> Full-stack social media platform for image discovery and community engagement.

![GitHub stars](https://img.shields.io/github/stars/holyarsenic/Shuriken?style=for-the-badge&logo=github) ![GitHub forks](https://img.shields.io/github/forks/holyarsenic/Shuriken?style=for-the-badge&logo=github) ![GitHub issues](https://img.shields.io/github/issues/holyarsenic/Shuriken?style=for-the-badge&logo=github) ![Last commit](https://img.shields.io/github/last-commit/holyarsenic/Shuriken?style=for-the-badge&logo=github) ![npm version](https://img.shields.io/npm/v/backend?style=for-the-badge&logo=npm&logoColor=white) ![npm downloads](https://img.shields.io/npm/dm/backend?style=for-the-badge&logo=npm&logoColor=white) ![License](https://img.shields.io/badge/license-ISC-green?style=for-the-badge)

## Table of Contents

- [Description](#description)
- [Key Features](#key-features)
- [Use Cases](#use-cases)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Key Dependencies](#key-dependencies)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Development Setup](#development-setup)
- [Contributing](#contributing)
- [License](#license)

## 📝 Description

Shuriken is a full-stack social media platform designed for image discovery, sharing, and community engagement. It features a robust backend powered by Node.js, Express, and MongoDB (via Mongoose), paired with a responsive React frontend built with Vite and Tailwind CSS.

The application supports user authentication, image uploads, social interactions (likes, comments, follows), real-time notifications via Firebase Cloud Messaging (FCM), and an activity analytics dashboard.
## ✨ Key Features

- **🖼️ Image Upload & Post Management** — Seamless media-driven post creation and retrieval using Multer for file uploads and Cloudinary for cloud storage.
- **🤝 Social Graph & Connections** — Follow and unfollow users with dedicated follow list routes and profile relationship management.
- **💬 Community Engagement** — Interactive liking of posts and nested/community comments with dedicated API endpoints and React Context state.
- **📊 Activity Analytics Dashboard** — Visualized user activity metrics (using Line and Pie charts) powered by aggregated backend data.
- **🔔 Real-Time Notifications** — Instant social interaction alerts dispatched via Firebase Cloud Messaging (FCM).
- **🎨 Theme Customization** — Built-in support for theme switching (light/dark mode) managed via React Context.
## Use Cases

- Running a self-hosted image-sharing community and social feed platform.
- Serving as a reference implementation for React and Express applications using Context API state management.
- Prototyping social interaction features such as follower graphs, media uploads, and post engagement.

**Notable libraries:** Mongoose, Multer

## Architecture

A high-level view of how the main pieces fit together:

```mermaid
flowchart TD
    User["👤 User / Browser"]
    API["⚙️ Express API"]
    User --> API
    DB[("🗄️ MongoDB")]
    API --> DB
```

## 🚀 Quick Start

Get the application up and running locally:

bash
# Clone the repository
git clone https://github.com/holyarsenic/Shuriken.git

# Install dependencies for both Backend and Frontend
cd Backend && npm install
cd ../Frontend && npm install

# Start the development servers
# (See the Development Setup section for more details)

# 1. Clone the repository
git clone https://github.com/holyarsenic/Shuriken.git

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

## 📦 Key Dependencies

### Backend
- **express** (`^5.2.1`) - Fast, unopinionated web framework
- **mongoose** (`^9.7.1`) - MongoDB object modeling
- **cloudinary** (`^2.10.0`) - Cloud-based image management
- **multer** (`^2.2.0`) - Middleware for handling multipart/form-data
- **jsonwebtoken** (`^9.0.3`) & **bcrypt** (`^6.0.0`) - Authentication and password hashing
- **firebase-admin** (`^14.2.0`) - Firebase Admin SDK for notifications

### Frontend
- **react** & **react-dom** - UI library
- **axios** - Promise-based HTTP client
- **firebase** - Firebase Client SDK for cloud messaging
## 🛠️ Available Scripts

In the root or respective directories, you can run:

#### Backend
- `npm run dev` — Starts the backend development server using nodemon.
- `npm start` — Starts the production backend server.

#### Frontend
- `npm run dev` — Starts the Vite development server.
- `npm run build` — Builds the frontend application for production.
- `npm run lint` — Lints the codebase using ESLint.
## 📂 Project Structure


.
├── Backend/
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── constants.js
│       ├── controllers/      # Route controllers (users, posts, comments, etc.)
│       ├── db/               # Database connection setup
│       ├── index.js          # Entry point
│       ├── middlewares/      # Auth and upload middlewares
│       ├── models/           # Mongoose schemas
│       ├── routes/           # Express API routes
│       └── utils/            # Helper utilities (Cloudinary, Firebase, etc.)
└── Frontend/
    ├── package.json
    ├── public/               # Static assets & Service Workers
    └── src/
        ├── api/              # Axios configuration
        ├── components/       # Reusable UI components & charts
        ├── context/          # React Context providers for state management
        ├── layout/           # Layout wrappers (Navbar, Protected Routes)
        ├── pages/            # Page views (Home, Dashboard, Profile, etc.)
        └── utils/            # Frontend utility services

## ⚙️ Development Setup

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** instance (local or Atlas)
- **Cloudinary** account (for image uploads)
- **Firebase** project (for cloud messaging)

### Environment Variables

Create a `.env` file in the `Backend` directory:
env
PORT=8000
MONGODB_URI=your_mongodb_uri
ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret


### Installation & Running

1. **Backend Setup**:
   bash
   cd Backend
   npm install
   npm run dev
   

2. **Frontend Setup**:
   bash
   cd Frontend
   npm install
   npm run dev
   
## Contributing

Contributions are welcome! Here's the standard flow:

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/holyarsenic/Shuriken.git`
3. **Branch**: `git checkout -b feature/your-feature`
4. **Commit**: `git commit -m 'feat: add some feature'`
5. **Push**: `git push origin feature/your-feature`
6. **Open** a pull request

Please follow the existing code style and include tests for new behavior where applicable.

## 📜 License

This project is licensed under the **ISC** License.

---
