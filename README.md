# ShopEase – Mini E-Commerce Website

A mini e-commerce website developed as part of my **IncodeVision Full Stack Development Internship – Task 04**.

## Features

- Browse and view products
- Individual product details
- User registration and login
- Secure password hashing and JWT authentication
- Add products to cart
- Update product quantities and remove items
- Cart total calculation
- Basic checkout (no real payment)

## Technologies Used

**Frontend:** React.js, Vite, HTML, CSS, JavaScript

**Backend:** Node.js, Express.js

**Database:** MongoDB, Mongoose

**Authentication:** JSON Web Token (JWT), bcryptjs

## Project Structure

```text
IncodeVision_Task4/
├── frontend/
└── backend/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── .env
    ├── seed.js
    └── server.js
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/rajamakshaya2-commits/IncodeVision_Task4.git
cd IncodeVision_Task4
```

### 2. Start MongoDB

Make sure MongoDB is running locally.

### 3. Configure the backend

Go to the backend folder:

```bash
cd backend
npm install
```

Create a `.env` file inside `backend`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=your_secret_key
```

### 4. Add sample products

```bash
node seed.js
```

### 5. Start the backend

```bash
npm run dev
```

### 6. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

## Learning Outcomes

- Understanding React frontend development
- Building REST APIs using Express.js
- Connecting MongoDB with Mongoose
- Implementing user authentication
- Managing shopping cart operations
- Understanding a basic online shopping workflow

## Internship

**Organization:** IncodeVision  
**Task:** Task 04 – Mini E-Commerce Website

