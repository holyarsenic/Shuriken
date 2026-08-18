# Shuriken

> Full-stack social media platform for image discovery and community interaction.

<div align="center">
  <img src="https://img.shields.io/badge/GitHub_stars-3B0764?style=for-the-badge&logo=github&logoColor=white&labelColor=0a0a0a" alt="stars"/>
  <img src="https://img.shields.io/github/forks/holyarsenic/Shuriken?style=for-the-badge&logo=github&logoColor=white&labelColor=0a0a0a&color=3B0764" alt="forks"/>
  <img src="https://img.shields.io/github/issues/holyarsenic/Shuriken?style=for-the-badge&logo=github&logoColor=white&labelColor=0a0a0a&color=3B0764" alt="issues"/>
  <img src="https://img.shields.io/github/last-commit/holyarsenic/Shuriken?style=for-the-badge&logo=github&logoColor=white&labelColor=0a0a0a&color=3B0764" alt="last commit"/>
  
  <img src="https://img.shields.io/npm/v/backend?style=for-the-badge&logo=npm&logoColor=white&labelColor=0a0a0a&color=3B0764" alt="npm version"/>
  <img src="https://img.shields.io/badge/license-ISC-3B0764?style=for-the-badge&labelColor=0a0a0a" alt="license"/>
</div>

---

## Table of Contents

- [Description](#description)
- [Core Features](#core-features)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development Setup](#development-setup)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Description

Shuriken is a full-stack social media platform enabling users to share images, build follower relationships, and engage with content through comments, likes, and real-time notifications. The system combines a RESTful API backend with a modern React frontend to deliver a cohesive user experience.

---

## Core Features

### Backend (Express.js)
- **REST API** with versioned endpoints (`/api/v1`) for user management, posts, comments, likes, and analytics
- **MongoDB integration** using Mongoose for data modeling and persistence
- **File upload support** via Multer middleware for media content
- **Real-time notifications** using Firebase Cloud Messaging (FCM)

### Frontend (React)
- **Context-based state management** for user profiles, posts, comments, and notifications
- **Dashboard analytics** with interactive charts and metrics
- **Responsive UI components** for cross-device compatibility

---

## Architecture

A high-level view of the system components:

```mermaid
flowchart TD
    User["👤 User / Browser"]
    API["⚙️ Express API"]
    DB[("🗄️ MongoDB")]
    FCM["🛰️ Firebase Cloud Messaging"] 

    User --> API
    API --> DB
    API --> FCM
```

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/holyarsenic/Shuriken.git

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## Project Structure

```
.
├── Backend
│   ├── src/
│   │   ├── controllers/       # API route handlers
│   │   ├── models/            # Mongoose data models
│   │   ├── routes/            # Express route definitions
│   │   ├── middlewares/       # Authentication and file upload middleware
│   │   └── utils/             # Helper functions and error handling
│   └── package.json
└── Frontend
    ├── src/
    │   ├── components/        # Reusable UI components
    │   ├── context/           # React Context providers
    │   ├── pages/             # Page-level components
    │   └── utils/             # API clients and notification services
    └── public/              # Static assets and service workers
```

---

## Development Setup

### Requirements
- Node.js (v18+ recommended)
- MongoDB instance
- Firebase Cloud Messaging credentials

### Steps
1. Clone the repository
2. Install dependencies: `npm install`
3. Configure environment variables (`.env`)
4. Start the development server: `npm run dev`

---

## Deployment

- **Frontend**: Deployed on Vercel using Vite
- **Backend**: Hosted on Render.com
- **Database**: MongoDB (self-hosted or cloud)

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'feat: add feature'`
4. Push to GitHub: `git push origin feature/your-feature`
5. Open a pull request

Follow existing code style and include tests for new features.

---

## License

This project is licensed under the [ISC License](LICENSE).