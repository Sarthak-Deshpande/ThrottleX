# ThrottleX 🏍️

> A full-stack rider community platform where motorcycle enthusiasts can share rides, discover routes, and connect with fellow riders.

---

## Features

- **Ride Posts** — Create, edit, and delete ride stories with images, bike details, location, and ride tags
- **Authentication** — Secure session-based auth via Passport.js with password hashing (salt + hash via passport-local-mongoose)
- **Authorization** — Ownership-based access control; only the post/comment author can edit or delete their content
- **Image Uploads** — Real file uploads via Multer + Cloudinary (stored in cloud, not local disk)
- **Comments** — Nested comments on each post with author attribution and ownership-based delete
- **Likes** — Toggle like/unlike on posts, tied to logged-in user
- **Maps** — Embedded location map on each post so riders can visualize where a ride happened
- **Flash Messages** — Success/error feedback across all user actions
- **Error Handling** — Custom `ExpressError` class, centralized async error middleware, 404/500 pages
- **Input Validation** — Server-side validation using Joi, layered on top of Mongoose schema validation
- **Persistent Sessions** — Sessions stored in MongoDB via connect-mongo (survives server restarts)

---

## Tech Stack

### Backend
- **Node.js** + **Express.js** — REST API and server-side rendering
- **MongoDB** + **Mongoose** — Database and ODM
- **Passport.js** + **passport-local-mongoose** — Authentication
- **Cloudinary** + **Multer** — Cloud image storage and file upload handling
- **Joi** — Server-side request validation
- **express-session** + **connect-mongo** — Persistent session management
- **connect-flash** — Flash messaging

### Frontend
- **EJS** + **ejs-mate** — Templating with shared layouts
- **Bootstrap 5** — Responsive grid and components
- **Custom CSS** — Throttle-orange dark theme built

### Architecture
- **MVC pattern** — Routes, Controllers, Models cleanly separated
- **Middleware layer** — `isLoggedIn`, `isPostAuthor`, `isCommentAuthor`, `validatePost`, `validateComment`
- **Mongoose middleware** — Cascading delete (post deletion auto-removes all associated comments)

---

## Project Structure

```
ThrottleX/
├── controller/          # Route handler logic (MVC controllers)
│   ├── posts.js
│   ├── comment.js
│   ├── user.js
│   └── likes.js
├── models/              # Mongoose schemas
│   ├── posts.js
│   ├── comment.js
│   └── user.js
├── routes/              # Express routers
│   ├── post.js
│   ├── comment.js
│   ├── user.js
│   └── likes.js
├── views/               # EJS templates
│   ├── Posts/
│   ├── users/
│   ├── layouts/
│   └── includes/
├── public/              # Static assets (CSS, JS, favicon)
├── utils/               # ExpressError, wrapAsync
├── init/                # Database seeding scripts
├── middleware.js         # Custom middleware
├── schema.js            # Joi validation schemas
├── cloudConfig.js        # Cloudinary configuration
└── index.js             # App entry point
```