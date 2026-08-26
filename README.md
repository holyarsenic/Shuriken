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

## Description

Shuriken is a full-stack social media application tailored for image discovery and community interaction. It provides developers and users with a complete system for sharing visual content, establishing user profiles, and managing social interactions such as likes, follows, and comments.

The backend is built with Node.js and Express, using Mongoose for MongoDB schema modeling and Multer to handle multipart media uploads. On the client side, the application utilizes React bundled with Vite, structuring client-side state across dedicated Context API providers for user profiles, post feeds, comments, and dashboard statistics.

## Key Features

- ** Image Upload and Post Management** — Handles media-driven post creation and retrieval using Multer for file uploads and Express REST routing.
- ** Followers and Social Graph** — Enables user connections through dedicated follow list routes and profile relationship management.
- ** Community Comments and Likes** — Provides dedicated API endpoints and frontend context providers for liking posts and submitting comments.
- ** Activity Analytics Dashboard** — Calculates and serves aggregated user activity metrics through dedicated dashboard endpoints and client state.
- ** Real-Time Notification Delivery** — Integrates Firebase Cloud Messaging (FCM) to dispatch social interaction alerts to users.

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

## Quick Start

```bash

# 1. Clone the repository
git clone https://github.com/holyarsenic/Shuriken.git

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

## Key Dependencies

```
bcrypt: ^6.0.0
cloudinary: ^2.10.0
cookie-parser: ^1.4.7
cors: ^2.8.6
dotenv: ^17.4.2
express: ^5.2.1
firebase-admin: ^14.2.0
jsonwebtoken: ^9.0.3
mongoose: ^9.7.1
mongoose-aggregate-paginate-v2: ^1.1.4
multer: ^2.2.0
```

## Available Scripts

- **dev** — `npm run dev`
- **start** — `npm run start`

## Project Structure

```
.
├── Backend
│   ├── package.json
│   └── src
│       ├── app.js
│       ├── constants.js
│       ├── controllers
│       │   ├── comment.controller.js
│       │   ├── dashboard.controller.js
│       │   ├── followList.controller.js
│       │   ├── like.controller.js
│       │   ├── notification.controller.js
│       │   ├── post.controller.js
│       │   └── user.controller.js
│       ├── db
│       │   └── index.js
│       ├── index.js
│       ├── middlewares
│       │   ├── auth.middleware.js
│       │   └── multer.middleware.js
│       ├── models
│       │   ├── comment.models.js
│       │   ├── followList.models.js
│       │   ├── like.models.js
│       │   ├── notification.models.js
│       │   ├── post.models.js
│       │   ├── postView.models.js
│       │   └── user.models.js
│       ├── routes
│       │   ├── comment.routes.js
│       │   ├── dashboard.routes.js
│       │   ├── followList.routes.js
│       │   ├── like.routes.js
│       │   ├── notification.routes.js
│       │   ├── post.routes.js
│       │   └── user.routes.js
│       └── utils
│           ├── ApiError.js
│           ├── ApiResponse.js
│           ├── asynchandler.js
│           ├── cloudnary.js
│           ├── firebase.config.js
│           └── sendNotification.js
└── Frontend
    ├── eslint.config.js
    ├── firebase.js
    ├── index.html
    ├── package.json
    ├── public
    │   ├── favicon.svg
    │   ├── firebase-messaging-sw.js
    │   ├── icons.svg
    │   ├── shuriken-192x192.png
    │   └── shuriken-512x512.png
    ├── src
    │   ├── App.jsx
    │   ├── api
    │   │   └── axios.js
    │   ├── assets
    │   │   └── Logo.jpeg
    │   ├── components
    │   │   ├── Comments.component.jsx
    │   │   ├── DashboardCharts
    │   │   │   ├── LineChart.jsx
    │   │   │   └── PieChart.jsx
    │   │   ├── EditPostPage.jsx
    │   │   ├── EditProfilePage.jsx
    │   │   ├── Followers.jsx
    │   │   ├── Following.jsx
    │   │   ├── LikedPosts.component.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── NotificationPage.jsx
    │   │   ├── ResponsiveComponents
    │   │   │   └── RespCommentBox.jsx
    │   │   └── SearchBar.component.jsx
    │   ├── context
    │   │   ├── channelProfile.jsx
    │   │   ├── commentPage.jsx
    │   │   ├── dashboardStats.jsx
    │   │   ├── editPost.jsx
    │   │   ├── followList.jsx
    │   │   ├── homePost.jsx
    │   │   ├── likedPosts.jsx
    │   │   ├── notification.jsx
    │   │   ├── specificPost.jsx
    │   │   ├── theme.jsx
    │   │   ├── user.jsx
    │   │   └── userProfile.jsx
    │   ├── index.css
    │   ├── layout
    │   │   ├── NavbarLayout.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── main.jsx
    │   ├── pages
    │   │   ├── Channel.jsx
    │   │   ├── Create.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── History.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── PostDetails.jsx
    │   │   ├── Profile.jsx
    │   │   ├── Register.jsx
    │   │   └── Settings.jsx
    │   └── utils
    │       └── NotificationService.js
    ├── vercel.json
    └── vite.config.js
```

## Development Setup

### Node.js / JavaScript
1. Install Node.js (v18+ recommended)
2. Install dependencies: `npm install` (or `yarn` / `pnpm install` / `bun install`)
3. Start the dev server: see the **Quick Start** above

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
