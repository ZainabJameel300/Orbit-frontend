# Orbit Frontend

Orbit is a social media app where users can share posts, follow other profiles, and discover content based on their interests. This repository contains the React frontend.

## Features

- Create an account, sign in, sign out, and reset a password by email.
- Choose interests after signing up to personalize the **For You** feed.
- Browse and search posts, or switch to the **Following** feed.
- Create, edit, and delete your own posts. Posts can include an image.
- Like, bookmark, and comment on posts.
- Edit your profile, upload profile and cover images, and view followers and following lists.
- Switch between light and dark mode. The app remembers the selected theme.
- View user, post, and interest totals in an admin-only dashboard.

## Tech Stack

React, Vite, JavaScript, React Router, Axios, CSS, Font Awesome, and Chart.js.

## Getting Started

Use Node.js 22.12 or later and npm. Start the [Orbit backend](https://github.com/ZainabJameel300/Orbit-backend) before using the frontend.

```bash
git clone https://github.com/ZainabJameel300/Orbit-frontend.git
cd Orbit-frontend
npm install
```

Create a `.env` file in the frontend root with the backend URL.

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

Start the development server.

```bash
npm run dev
```

Open `http://localhost:5173`. If Vite uses a different port, update `CLIENT_URL` in the backend `.env` to match the frontend URL.

## Application Routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home feed | Public |
| `/sign-up` | Create an account | Public |
| `/sign-in` | Sign in | Public |
| `/forgot-password` | Request a password reset email | Public |
| `/reset-password` | Set a new password using the emailed token | Public |
| `/interests` | Select interests | Signed-in users |
| `/post/:postId` | View a post and its comments | Signed-in users |
| `/profile/:profileId` | View a user profile | Signed-in users |
| `/profile/:profileId/following` | View accounts a user follows | Signed-in users |
| `/profile/:profileId/followers` | View a user's followers | Signed-in users |
| `/admin` | View the admin dashboard | Admin only |

## Project Structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Feed, post details, authentication, interests, profiles, and admin pages |
| `src/components/` | Reusable UI, including navigation, post cards, dialogs, and route protection |
| `src/context/AuthContext.jsx` | Shared authentication state |
| `src/services/` | Axios configuration and API requests |
| `src/styles/` | Page and component styles |
| `src/assets/` | Images and branding |
| `src/App.jsx` | Application layout and route definitions |

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
