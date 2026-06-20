# 🌟 AuraStore - Modern E-Commerce Application

AuraStore is a modern, creative, and fully-functional full-stack e-commerce web application. It features a stunning **Dark Glassmorphic Aura Theme** (deep space dark background, vibrant indigo-to-purple gradients, glowing border states, and smooth micro-animations).

It includes product catalog filters, an active shopping cart, shipping checkouts (cash on delivery), user order status tracking timelines, and an admin management dashboard.

---

## 📸 Screenshots

### 1. Catalog Homepage (Aura Theme)
Displays a modern glassmorphic product layout with glowing product cards, department sidebars, search functionality, and real-time stock alert badges.
![AuraStore Catalog](screenshots/homepage.png)

### 2. Sleek Authentication
A glassmorphic registration card utilizing modern CSS validations for real-time feedback.
![AuraStore Auth](screenshots/auth.png)

### 3. Product Details View
Detailed product view featuring warranty badges, item summaries, and quantity selection cart actions.
![AuraStore Product Details](screenshots/product_detail.png)

---

## 🛠 Tech Stack

- **Frontend:** React, Vite (JavaScript), Vanilla CSS (Glassmorphism & Neon Shadows), Lucide React (Icons).
- **Backend:** Node.js, Express.js.
- **ORM:** Sequelize (SQL injection protection, database schemas, table sync).
- **Database:** MySQL.

---

## 🚀 Getting Started & Installation

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **MySQL** server running on port 3306

### 1. Database Setup
Ensure your MySQL server is running. The backend script will automatically create the database `ecommerce_db` and sync the tables using Sequelize.

To seed the initial products and test user credentials, run:
```bash
cd backend
npm install
node src/config/seed.js
```
*Seeded user accounts:*
- **Admin:** `admin@amazon.com` / `admin123`
- **Customer:** `user@amazon.com` / `user123`

### 2. Configure Environment Variables
Create a `.env` file in the `backend/` folder:
```env
PORT=5001
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=root
DB_NAME=ecommerce_db
JWT_SECRET=super_secret_key_amazon_clone
```
*(Note: We run the backend on port `5001` to avoid macOS AirPlay Receiver port conflicts on port `5000`).*

### 3. Run Backend API Server
```bash
cd backend
npm start
```

### 4. Run Frontend Client
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to access the AuraStore.

---

## 🌟 Key Features
- **Department Browsing:** Sidebar filters to navigate by departments (Electronics, Books, Apparel, Home & Kitchen).
- **Global Search:** Find items by name with the header search bar.
- **Persistent Cart:** Adding items is saved directly to your MySQL account.
- **Secure Checkout:** Placings shipping info and checkout orders using a MySQL database transaction (locks stock and clears cart).
- **Visual Order Tracking:** View order histories and timelines (Ordered ➔ Processing ➔ Shipped ➔ Delivered) in real-time.
- **Admin Management Panel:** Admin users can view global store revenue stats, create/edit/delete products in the catalog, and modify order delivery stages.
