# NexaShop API 🛒

A robust and scalable **E-Commerce REST API** built with Node.js, Express, and MongoDB. Features full authentication, product management, and user management with security best practices.

---

## 🚀 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** bcrypt, custom middleware
- **Validation:** Custom validators

---

## ✨ Features

- 🔐 **Authentication** — Secure signup & login with hashed passwords
- 👤 **User Management** — Full CRUD for users
- 📦 **Product Management** — Full CRUD for products with soft delete
- 🛡️ **Middleware** — JWT auth guard, global error handler, request validation
- 🗂️ **MVC Architecture** — Clean and scalable folder structure

---

## 📁 Project Structure

```
NexaShop-API/
├── config/
│   └── dbConnect.js
├── controller/
│   ├── authControllers.js
│   ├── ProductsControllers.js
│   └── UsersControllers.js
├── middleware/
│   ├── auth.js
│   ├── custom.js
│   ├── globalError.js
│   ├── restrictTo.js
│   └── validator.js
├── model/
│   ├── productModel.js
│   └── userModel.js
├── routes/
│   ├── authRouts.js
│   ├── ProductsRouts.js
│   └── UsersRoutes.js
├── utils/
│   ├── asyncCatch.js
│   ├── classError.js
│   └── features.js
├── validators/
│   ├── login.js
│   └── register.js
├── app.js
├── server.js
└── package.json
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/nexashop-api.git
cd nexashop-api

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

### Run the Server

```bash
# Development
npm run dev

# Production
npm start
```

Server runs on `http://localhost:5000`

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login & get token |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

---

## 🔒 Security

- Passwords hashed with **bcrypt**
- Routes protected with **JWT middleware**
- Soft delete pattern to preserve data integrity
- Global error handling middleware

---

## 👨‍💻 Author

Built with ❤️ using Node.js & MongoDB
