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

## Overview

Shuriken enables users to share images, build follower relationships, and interact with content through likes, comments, and real-time notifications. The platform combines an Express.js backend with a React frontend to deliver a responsive, cross-device experience.

---

## Key Features

- **REST API** with versioned endpoints (`/api/v1`) for user management, posts, comments, likes, and analytics
- **MongoDB** integration via Mongoose for data modeling and persistence
- **Media uploads** using Multer middleware
- **Real-time notifications** powered by Firebase Cloud Messaging (FCM)
- **Frontend state management** using React Context API
- **Interactive analytics dashboard** with visual metrics
- **Responsive design** for desktop and mobile compatibility

---

## Architecture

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

**Components**:
- **Express.js**: Handles API requests, authentication, and business logic
- **MongoDB**: Stores user data, posts, and relationships
- **Firebase Cloud Messaging**: Delivers real-time notifications
- **React**: Manages frontend UI and state with Context API

---

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── controllers/       # API route handlers
│   │   ├── models/            # Mongoose data models
│   │   ├── routes/            # Express route definitions
│   │   ├── middlewares/       # Authentication and file upload middleware
│   │   └── utils/             # Helper functions and error handling
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/        # Reusable UI elements
    │   ├── context/           # React Context providers
    │   ├── pages/             # Page-level components
    │   └── utils/             # API clients and notification services
    └── public/                # Static assets and service workers
```

---

## Setup

### Requirements
- Node.js (v18+ recommended)
- MongoDB instance
- Firebase Cloud Messaging credentials

### Steps
1. Clone the repository:  
   ```bash
   git clone https://github.com/holyarsenic/Shuriken.git
   ```
2. Install dependencies:  
   ```bash
   npm install
   ```
3. Configure environment variables (`.env`)
4. Start the development server:  
   ```bash
   npm run dev
   ```

---

## Deployment

- **Frontend**: Built with Vite and deployed on Vercel
- **Backend**: Hosted on Render.com
- **Database**: MongoDB (self-hosted or cloud)

---

## Contributing

1. Fork the repository
2. Create a feature branch:  
   ```bash
   git checkout -b feature/your-feature
   ```
3. Commit changes:  
   ```bash
   git commit -m 'feat: add feature'
   ```
4. Push to GitHub:  
   ```bash
   git push origin feature/your-feature
   ```
5. Open a pull request

Adhere to existing code conventions and include tests for new features.

---

## License

This project is licensed under the [ISC License](LICENSE).