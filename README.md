# Shuriken

> Full-stack social media platform for image discovery and community interaction.

<div align="center">
  <img src="https://img.shields.io/badge/GitHub_stars-3B0764?style=for-the-badge&logo=github&logoColor=white&labelColor=0a0a0a" alt="GitHub stars"/>
  <img src="https://img.shields.io/github/forks/holyarsenic/Shuriken?style=for-the-badge&logo=github&logoColor=white&labelColor=0a0a0a&color=3B0764" alt="GitHub forks"/>
  <img src="https://img.shields.io/github/issues/holyarsenic/Shuriken?style=for-the-badge&logo=github&logoColor=white&labelColor=0a0a0a&color=3B0764" alt="GitHub issues"/>
  <img src="https://img.shields.io/github/last-commit/holyarsenic/Shuriken?style=for-the-badge&logo=github&logoColor=white&labelColor=0a0a0a&color=3B0764" alt="Last commit"/>
  <img src="https://img.shields.io/npm/v/backend?style=for-the-badge&logo=npm&logoColor=white&labelColor=0a0a0a&color=3B0764" alt="NPM version"/>
  <img src="https://img.shields.io/badge/license-ISC-3B0764?style=for-the-badge&labelColor=0a0a0a" alt="License"/>
</div>

---

## Key Features

- **Image sharing** with user-generated content and media uploads
- **Social interactions** including followers, likes, and comments
- **Real-time notifications** via Firebase Cloud Messaging (FCM)
- **Analytics dashboard** with visual metrics for user activity
- **Responsive design** for seamless desktop and mobile use

---

## Architecture

```mermaid
flowchart TD
    User["User / Browser"] --> API["Express API"]
    API --> DB[("MongoDB")]
    API --> FCM["Firebase Cloud Messaging"]
```

**Core Components**:
- **Backend**: Express.js with REST API endpoints, Multer for media uploads, and Mongoose for MongoDB integration
- **Database**: MongoDB for storing user data, posts, and relationships
- **Notifications**: Firebase Cloud Messaging for real-time delivery
- **Frontend**: React with Context API for state management and Vite for build optimization

---

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── controllers/       # API route handlers
│   │   ├── models/            # Mongoose data models
│   │   ├── routes/            # Versioned REST API routes
│   │   ├── middlewares/       # Authentication and file upload logic
│   │   └── utils/             # Shared helpers and error handling
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/        # Reusable UI elements
    │   ├── context/           # State management providers
    │   ├── pages/             # Page-level components
    │   └── utils/             # API clients and notification services
    └── public/                # Static assets and service workers
```

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB instance
- Firebase Cloud Messaging credentials

### Installation
1. Clone the repository:  
   ```bash
   git clone https://github.com/holyarsenic/Shuriken.git
   ```
2. Install dependencies:  
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`
4. Start development:  
   ```bash
   npm run dev
   ```

---

## Deployment

- **Frontend**: Built with Vite and deployed on [Vercel](https://vercel.com)
- **Backend**: Hosted on [Render.com](https://render.com)
- **Database**: MongoDB (self-hosted or cloud)

---

## Contributing

1. Fork the repository
2. Create a feature branch:  
   ```bash
   git checkout -b feature/your-feature
   ```
3. Commit changes using conventional commits:  
   ```bash
   git commit -m 'feat: add feature'
   ```
4. Push to GitHub:  
   ```bash
   git push origin feature/your-feature
   ```
5. Submit a pull request

Follow existing code conventions and include tests for new functionality.

---

## License

Distributed under the [ISC License](LICENSE).