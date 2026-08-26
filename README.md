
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

Shuriken is a modern, full-stack social media platform designed for seamless image discovery, sharing, and community interaction. Built with a robust Node.js/Express backend and a dynamic React frontend powered by Vite, Shuriken offers users an immersive experience to share visual content, customize profiles, and engage with others through comments, likes, and real-time notifications.

The backend leverages MongoDB with Mongoose for structured data modeling, Multer for handling media uploads, and Cloudinary for cloud-based image management. On the client side, the application utilizes React's Context API to manage global state efficiently across user profiles, post feeds, comments, and dashboard analytics.
## ✨ Key Features

- **📸 Image Upload & Post Management** — Seamless media-driven post creation and retrieval using Multer and Cloudinary for secure cloud storage.
- **👥 Social Graph & Connections** — Follow and unfollow users with dedicated relationship management and custom follow lists.
- **💬 Interactive Comments & Likes** — Real-time engagement with posts through likes and nested comment sections supported by dedicated API endpoints.
- **📊 Activity Analytics Dashboard** — Interactive charts (Line and Pie) displaying aggregated user activity and post metrics.
- **🔔 Real-Time Notifications** — Push notifications powered by Firebase Cloud Messaging (FCM) to alert users of social interactions instantly.
- **🎨 Theme Customization** — Built-in support for light and dark themes managed via React Context.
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

## ⚡ Quick Start

bash
# 1. Clone the repository
git clone https://github.com/holyarsenic/Shuriken.git

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 1. Clone the repository
git clone https://github.com/holyarsenic/Shuriken.git

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

## 📦 Key Dependencies

### Backend
- **express** (`^5.2.1`) — Fast, unopinionated web framework
- **mongoose** (`^9.7.1`) — MongoDB object modeling
- **cloudinary** (`^2.10.0`) — Cloud image management
- **multer** (`^2.2.0`) — Middleware for handling multipart/form-data
- **jsonwebtoken** (`^9.0.3`) — User authentication
- **bcrypt** (`^6.0.0`) — Password hashing
- **firebase-admin** (`^14.2.0`) — Firebase Admin SDK for notifications

### Frontend
- **react** — Component-based UI library
- **vite** — Frontend build tool
- **axios** — Promise-based HTTP client
- **firebase** — Client-side Firebase SDK
## 🚀 Available Scripts

### Backend Scripts
- `npm run dev` — Starts the backend development server using nodemon.
- `npm run start` — Starts the production backend server.

### Frontend Scripts
- `npm run dev` — Starts the Vite development server.
- `npm run build` — Builds the frontend application for production.
## 📂 Project Structure


.
├── Backend/
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── constants.js
│       ├── controllers/      # Express controllers (users, posts, comments, etc.)
│       ├── db/               # Database connection setup
│       ├── index.js          # Backend entry point
│       ├── middlewares/      # Authentication and file upload middlewares
│       ├── models/           # Mongoose schemas (User, Post, Comment, etc.)
│       ├── routes/           # Express API routes
│       └── utils/            # Helper functions (Cloudinary, Firebase, etc.)
└── Frontend/
    ├── package.json
    ├── vite.config.js
    ├── public/               # Static assets and service workers
    └── src/
        ├── api/              # Axios configuration
        ├── components/       # Reusable UI components (Charts, Navbar, etc.)
        ├── context/          # React Context providers for state management
        ├── layout/           # Layout components (NavbarLayout, ProtectedRoute)
        ├── pages/            # Page views (Home, Profile, Dashboard, etc.)
        └── utils/            # Client-side utility functions

## ⚙️ Development Setup

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** instance (local or Atlas)
- **Cloudinary** account (for image uploads)
- **Firebase** project (for cloud messaging)

### Installation & Configuration

- **Backend Setup:**
  1. Navigate to the `Backend` directory.
  2. Install the backend packages using `npm install`.
  3. Create a `.env` file with your MongoDB URI, JWT Secret, Cloudinary credentials, and Firebase Admin SDK keys.
  4. Start the backend server in development mode using `npm run dev`.

- **Frontend Setup:**
  1. Navigate to the `Frontend` directory.
  2. Install the frontend packages using `npm install`.
  3. Configure your Firebase client credentials in `firebase.js`.
  4. Start the Vite development server using `npm run dev`.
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
