# Secure User Authentication System

A robust, full-stack user authentication system built with Node.js, Express, and MongoDB. This project implements secure account management with industry-standard security practices.

## 🚀 Features

- **User Registration & Login**: Functional user sign-up and sign-in processes.
- **Secure Hashing**: Multi-stage password hashing using `bcryptjs`.
- **JWT Authentication**: Stateless session management with JSON Web Tokens.
- **Role-Based Access Control (RBAC)**: Protected routes for `user` and `admin` roles.
- **Static Frontend**: Clean, responsive UI built with HTML/CSS and Vanilla JS.
- **Environment Management**: Secure configuration using `.env` files.

## 🛠️ Tech Stack

- **Backend**: Node.js, Express (v4 Stable)
- **Database**: MongoDB (Mongoose v9)
- **Security**: JWT, BcryptJS
- **Frontend**: HTML5, CSS3, JavaScript

## 🔧 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone [your-repo-url]
   cd PRODIGY_FS_01
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   JWT_EXPIRE=30d
   ```

4. **Start the server**:
   ```bash
   node server.js
   ```

## 🛡️ Security Fixes Implemented

This project includes several critical compatibility and security patches:
- **Mongoose 9 Migration**: Updated connection logic to remove deprecated `useNewUrlParser` and `useUnifiedTopology` options.
- **Express Stability**: Pinned `express@4` to resolve `next` callback conflicts with Mongoose async hooks.
- **Async Middleware Patches**: Optimized `pre-save` hooks to correctly handle `async/await` without leaking callbacks.

## 📄 License

This project is licensed under the ISC License.
