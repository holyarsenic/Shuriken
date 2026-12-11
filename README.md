
<div align="center">

<img src="./Frontend/public/shuriken-192x192.png" width="100" alt="Shuriken Logo"/>

<pre>
███████╗██╗  ██╗██╗   ██╗██████╗ ██╗██╗  ██╗███████╗███╗   ██╗
██╔════╝██║  ██║██║   ██║██╔══██╗██║██║ ██╔╝██╔════╝████╗  ██║
███████╗███████║██║   ██║██████╔╝██║█████╔╝ █████╗  ██╔██╗ ██║
╚════██║██╔══██║██║   ██║██╔══██╗██║██╔═██╗ ██╔══╝  ██║╚██╗██║
███████║██║  ██║╚██████╔╝██║  ██║██║██║  ██╗███████╗██║ ╚████║
╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝
</pre>

<sub>✦ 手裏剣 // THE INTERNET IS YOUR CANVAS ✦</sub>

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Space+Mono&size=18&pause=1000&color=8B5CF6&center=true&vCenter=true&width=435&lines=DISCOVER.+CREATE.+CONNECT.;YOUR+FEED.+YOUR+UNIVERSE.;WELCOME+TO+THE+NEW+WEB." alt="Shuriken"/>

<br/>

![Status](https://img.shields.io/badge/SYSTEM-ONLINE-CCFF00?style=for-the-badge&labelColor=111111)
![Architecture](https://img.shields.io/badge/STACK-MERN-8B5CF6?style=for-the-badge&labelColor=111111)
![License](https://img.shields.io/badge/LICENSE-ISC-ffffff?style=for-the-badge&labelColor=111111)

![Stars](https://img.shields.io/github/stars/holyarsenic/Shuriken?style=flat-square&color=8B5CF6)
![Forks](https://img.shields.io/github/forks/holyarsenic/Shuriken?style=flat-square&color=CCFF00)
![Issues](https://img.shields.io/github/issues/holyarsenic/Shuriken?style=flat-square&color=8B5CF6)
![Last Commit](https://img.shields.io/github/last-commit/holyarsenic/Shuriken?style=flat-square&color=CCFF00)

<br/>

**`[ A SOCIAL NETWORK FOR THE VISUALLY CURIOUS. ]`**

<br/>

[![ENTER SHURIKEN](https://img.shields.io/badge/ENTER_SHURIKEN-↗-8B5CF6?style=for-the-badge&labelColor=111111)](https://shuriken-nine.vercel.app/)

[ABOUT](#01--about) ·
[FEATURES](#02--features) ·
[TECH STACK](#04--tech-stack) ·
[INSTALLATION](#05--installation) ·
[CONTRIBUTE](#09--contributing)

</div>

---

## 01 // ABOUT

> connecting to the visual web...  
> connection established.

**Shuriken (手裏剣)** is a full-stack social discovery
platform designed around visual content, creativity,
and digital communities.

Discover images, share your own creations, connect
with creators, and build your own corner of the internet.

Powered by the MERN stack, Shuriken brings together
media sharing, social interactions, activity analytics,
and real-time push notifications within a modern
web experience.

**Less noise. More discovery.**

The internet is yours to explore.

---

## 02 // FEATURES

| MODULE | DESCRIPTION |
| :--- | :--- |
| `DISCOVERY_FEED` | Explore visual content shared by the community. |
| `MEDIA_UPLOAD` | Create and publish image-based posts. |
| `POST_CONTROL` | Edit and manage your published content. |
| `SOCIAL_GRAPH` | Follow creators and build your network. |
| `ENGAGEMENT` | Interact with posts through likes and comments. |
| `USER_IDENTITY` | Personalize your profile, avatar, and bio. |
| `SEARCH_ENGINE` | Discover content and profiles through search. |
| `ACTIVITY_HISTORY` | Revisit previously viewed content. |
| `LIKED_COLLECTION` | Access your liked posts. |
| `LIVE_ALERTS` | Receive push notifications through Firebase. |
| `ANALYTICS_HUB` | Visualize account activity through interactive charts. |
| `THEME_ENGINE` | Customize the interface appearance. |
| `AUTH_SYSTEM` | JWT-based authentication and token refreshing. |
| `RESPONSIVE_UI` | Interface designed for different screen sizes. |

---

## 03 // SYSTEM ARCHITECTURE

> beneath the interface // system overview

```mermaid
flowchart TD
    U["User / Browser"] --> F["React + Vite"]
    F --> C["Context API"]
    C --> A["Axios HTTP Client"]
    A <-->|REST API| B["Node.js + Express"]

    B --> M["Authentication Middleware"]
    M --> R["Controllers & Routes"]

    R <--> D[("MongoDB")]
    R --> CL["Cloudinary Media Storage"]
    R --> FB["Firebase Admin SDK"]

    FB --> N["Push Notifications"]
    N --> U
    CL --> F

    style F fill:#8B5CF6,color:#fff
    style B fill:#8B5CF6,color:#fff
    style D fill:#CCFF00,color:#000
    style CL fill:#CCFF00,color:#000
    style FB fill:#CCFF00,color:#000
```

### System layers

| LAYER | RESPONSIBILITY |
| :--- | :--- |
| Presentation | React components, pages, layouts and responsive UI. |
| State Management | Dedicated React Context providers. |
| Communication | Axios and versioned REST API. |
| Application | Express routes, controllers and middleware. |
| Persistence | MongoDB and Mongoose schemas. |
| Media | Multer uploads and Cloudinary storage. |
| Notifications | Firebase Cloud Messaging. |
| Authentication | JWT, bcrypt and cookie-based sessions. |

---

## 04 // TECH STACK

<div align="center">

### CLIENT SIDE

![React](https://img.shields.io/badge/React-111111?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-111111?style=for-the-badge&logo=vite&logoColor=646CFF)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-111111?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)
![JavaScript](https://img.shields.io/badge/JavaScript-111111?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![React Router](https://img.shields.io/badge/React_Router-111111?style=for-the-badge&logo=reactrouter&logoColor=CA4245)
![Axios](https://img.shields.io/badge/Axios-111111?style=for-the-badge&logo=axios&logoColor=8B5CF6)
![Recharts](https://img.shields.io/badge/Recharts-111111?style=for-the-badge&logoColor=CCFF00)

### SERVER SIDE

![Node.js](https://img.shields.io/badge/Node.js-111111?style=for-the-badge&logo=nodedotjs&logoColor=5FA04E)
![Express](https://img.shields.io/badge/Express.js-111111?style=for-the-badge&logo=express&logoColor=ffffff)
![MongoDB](https://img.shields.io/badge/MongoDB-111111?style=for-the-badge&logo=mongodb&logoColor=47A248)
![Mongoose](https://img.shields.io/badge/Mongoose-111111?style=for-the-badge&logo=mongoose&logoColor=880000)
![JWT](https://img.shields.io/badge/JWT-111111?style=for-the-badge&logo=jsonwebtokens&logoColor=ffffff)
![Multer](https://img.shields.io/badge/Multer-111111?style=for-the-badge)

### CLOUD INFRASTRUCTURE

![Cloudinary](https://img.shields.io/badge/Cloudinary-111111?style=for-the-badge&logo=cloudinary&logoColor=3448C5)
![Firebase](https://img.shields.io/badge/Firebase-111111?style=for-the-badge&logo=firebase&logoColor=FFCA28)
![Vercel](https://img.shields.io/badge/Vercel-111111?style=for-the-badge&logo=vercel&logoColor=ffffff)

</div>

| TECHNOLOGY | VERSION |
| :--- | :--- |
| React | 19.x |
| Vite | 8.x |
| Tailwind CSS | 4.x |
| Express.js | 5.x |
| Mongoose | 9.x |
| Firebase | 12.x |
| Firebase Admin | 14.x |
| Recharts | 3.x |

---

## 05 // INSTALLATION

> initializing local environment...

### `01` — Prerequisites

- Node.js 22.12+ (or a compatible newer release)
- npm
- MongoDB database
- Cloudinary account
- Firebase project
- Git

### `02` — Clone the repository

```bash
git clone https://github.com/holyarsenic/Shuriken.git
cd Shuriken
```

### `03` — Install backend dependencies

```bash
cd Backend
npm install
```

### `04` — Configure backend environment

Create a `.env` file inside the `Backend` directory.

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_uri
CORS_ORIGIN=http://localhost:5173

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

CLOUDNARY_CLOUD_NAME=your_cloud_name
CLOUDNARY_API_KEY=your_api_key
CLOUDNARY_API_SECRET=your_api_secret

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY="your_private_key"
```

> [!IMPORTANT]
> The `CLOUDNARY_` prefix is intentional and matches
> the current backend implementation.
> Do not change it to `CLOUDINARY_` unless you also
> update the source code.

The backend automatically appends the database name
to `MONGODB_URI`.

Generate strong, independent secrets for access and
refresh tokens.

### `05` — Start the backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:8000
```

### `06` — Install frontend dependencies

Open a separate terminal from the repository root.

```bash
cd Frontend
npm install
```

### `07` — Configure frontend environment

Create a `.env` file inside the `Frontend` directory.

```env
VITE_API_URL=http://localhost:8000

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Configure Firebase Cloud Messaging, web push
credentials and the messaging service worker for
your Firebase project.

> [!NOTE]
> The Axios client automatically appends `/api/v1`
> to `VITE_API_URL`. Do not include it twice.

### `08` — Start the frontend

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

```text
╔════════════════════════════════════╗
║       SHURIKEN // SYSTEM LOG       ║
╠════════════════════════════════════╣
║  [ OK ] DATABASE CONNECTED         ║
║  [ OK ] API INITIALIZED            ║
║  [ OK ] MEDIA SYSTEM READY         ║
║  [ OK ] CLIENT CONNECTED           ║
║  [ OK ] WELCOME TO SHURIKEN        ║
╚════════════════════════════════════╝
```

<sub>Illustrative system startup sequence.</sub>

---

## 06 // API NETWORK

> communication protocol // REST v1

**Base URL**

```text
http://localhost:8000/api/v1
```

| ROUTE PREFIX | RESPONSIBILITY |
| :--- | :--- |
| `/users` | Registration, authentication and profile management. |
| `/posts` | Post creation, retrieval and management. |
| `/follows` | Followers and following relationships. |
| `/comments` | Community discussions and comments. |
| `/likes` | Post engagement and liked content. |
| `/dashboard` | Account activity and analytics. |
| `/notification` | Notification management. |

### Authentication flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant D as MongoDB

    U->>F: Enter credentials
    F->>B: Login request
    B->>D: Validate user
    D-->>B: User record
    B-->>F: Authentication tokens
    F->>B: Authenticated request

    alt Access token expired
        B-->>F: 401 Unauthorized
        F->>B: Refresh token request
        B-->>F: New access token
        F->>B: Retry original request
    end

    B-->>F: API response
```

The Axios client supports automatic token refreshing
and retries eligible requests after authentication
is renewed.

---

## 07 // FILE DIRECTORY

```text
Shuriken/
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── comment.controller.js
│   │   │   ├── dashboard.controller.js
│   │   │   ├── followList.controller.js
│   │   │   ├── like.controller.js
│   │   │   ├── notification.controller.js
│   │   │   ├── post.controller.js
│   │   │   └── user.controller.js
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── constants.js
│   │   └── index.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── firebase-messaging-sw.js
│   │   ├── shuriken-192x192.png
│   │   └── shuriken-512x512.png
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layout/
│   │   ├── pages/
│   │   │   ├── Channel.jsx
│   │   │   ├── Create.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── History.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── PostDetails.jsx
│   │   │   ├── Profile.jsx
│   │   │   ├── Register.jsx
│   │   │   └── Settings.jsx
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── firebase.js
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
│
└── README.md
```

---

## 08 // DEVELOPER TERMINAL

### Backend commands

| COMMAND | DESCRIPTION |
| :--- | :--- |
| `npm install` | Install backend dependencies. |
| `npm run dev` | Start development server with Nodemon. |
| `npm start` | Start the backend server. |

### Frontend commands

| COMMAND | DESCRIPTION |
| :--- | :--- |
| `npm install` | Install frontend dependencies. |
| `npm run dev` | Start Vite development server. |
| `npm run build` | Generate production build. |
| `npm run preview` | Preview the production build. |
| `npm run lint` | Run ESLint checks. |

Run each command from its respective directory.

### Production build

```bash
cd Frontend
npm run build
```

The generated frontend build is available inside
the `dist/` directory.

---

## 09 // CONTRIBUTING

<div align="center">

**`[ THE WEB WAS BUILT TOGETHER. ]`**

<sub>OPEN SOURCE // OPEN MINDS // OPEN INTERNET</sub>

</div>

Contributions, bug reports, feature requests,
design improvements, and new ideas are welcome.

### Contribution workflow

```bash
# Fork the repository on GitHub

# Clone your fork
git clone https://github.com/YOUR_USERNAME/Shuriken.git

cd Shuriken

# Create a feature branch
git checkout -b feature/your-feature

# Stage your changes
git add .

# Commit your changes
git commit -m "feat: add your feature"

# Push your branch
git push origin feature/your-feature
```

Open a pull request explaining your changes.

### Commit conventions

| PREFIX | PURPOSE |
| :--- | :--- |
| `feat:` | New features |
| `fix:` | Bug fixes |
| `docs:` | Documentation |
| `style:` | Formatting changes |
| `refactor:` | Code restructuring |
| `perf:` | Performance improvements |
| `chore:` | Maintenance |

[Report a Bug](https://github.com/holyarsenic/Shuriken/issues) ·
[Request a Feature](https://github.com/holyarsenic/Shuriken/issues) ·
[Pull Requests](https://github.com/holyarsenic/Shuriken/pulls)

---

## 10 // FUTURE TRANSMISSIONS

> possible future upgrades // awaiting deployment

- [ ] Personalized discovery recommendations
- [ ] Direct messaging
- [ ] Saved posts and custom collections
- [ ] Hashtags and trending topics
- [ ] Advanced search filters
- [ ] Creator analytics improvements
- [ ] Content moderation tools
- [ ] Account privacy controls
- [ ] Automated testing and CI/CD
- [ ] Additional accessibility improvements

<sub>Proposed features, not currently implemented.</sub>

---

## 11 // SECURITY & PRIVACY

Shuriken uses authentication and access-control
mechanisms to manage user sessions and protected
application resources.

- Password hashing with bcrypt.
- JWT access and refresh tokens.
- Authentication middleware.
- Configurable CORS origin.
- Protected frontend routes.
- Environment-based credential configuration.

> [!WARNING]
> Never commit `.env` files, database credentials,
> JWT secrets, Cloudinary API secrets, or Firebase
> service account private keys.
>
> Before deploying publicly, review authentication,
> cookie settings, upload validation, rate limiting,
> and content moderation requirements.

---

## 12 // LICENSE

Distributed under the **ISC License**, as declared
in the backend package configuration.

---

<div align="center">

<img src="./Frontend/public/shuriken-192x192.png" width="65" alt="Shuriken"/>

### ✦ THE INTERNET IS WHAT YOU MAKE IT ✦

<sub>DESIGNED & DEVELOPED BY</sub>

**[HOLYARSENIC](https://github.com/holyarsenic)**

[![GitHub](https://img.shields.io/badge/GITHUB-111111?style=for-the-badge&logo=github&logoColor=ffffff)](https://github.com/holyarsenic)
[![Portfolio](https://img.shields.io/badge/PORTFOLIO-8B5CF6?style=for-the-badge&logo=firefoxbrowser&logoColor=ffffff)](https://holyarsenic.my.id)
[![Shuriken](https://img.shields.io/badge/LIVE_DEMO-CCFF00?style=for-the-badge&logo=vercel&logoColor=000000)](https://shuriken-nine.vercel.app/)

<br/>

If you find Shuriken interesting, leave a ★.

<br/>

```text
┌─────────────────────────────────────┐
│ NETWORK STATUS : CONNECTED          │
│ SYSTEM         : SHURIKEN           │
│ TRANSMISSION   : COMPLETE           │
│                                     │
│ STAY CURIOUS. STAY CONNECTED.       │
│ SEE YOU IN CYBERSPACE...             │
└─────────────────────────────────────┘
```

<sub>手裏剣 // SHURIKEN © 2026 // INTERNET FOREVER.</sub>

</div>
