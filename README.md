# 🛍️ Shopai — Modern E-Commerce Platform

A full-stack e-commerce web application built with React, TypeScript, and Supabase. Shopai provides a complete online shopping experience with a customer-facing storefront and a powerful admin dashboard.

🌐 **Live Demo:** [https://shopai-self.vercel.app](https://shopai-self.vercel.app)

---

## ✨ Features

### 🧑‍💼 Customer Side
- **User Authentication** — Register and log in securely with email & password
- **Product Browsing** — Browse all products with search, filter by category, and sort options
- **Product Detail Page** — View full product info, images, reviews, and ratings
- **Shopping Cart** — Add/remove items, adjust quantities, see live price totals
- **Wishlist** — Save favourite products for later
- **Checkout** — Place orders with delivery details
- **Order History** — View all past orders and their status
- **Profile Management** — Update personal account information

### 🔧 Admin Side
- **Admin Dashboard** — Overview of store stats (sales, users, orders)
- **Product Management** — Add, edit, and delete products with images
- **Order Management** — View and update order statuses
- **User Management** — View all registered users
- **Analytics** — Visual charts and insights on store performance

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript |
| Styling | Tailwind CSS |
| State Management | Redux Toolkit |
| Backend / Database | Supabase (PostgreSQL) |
| Authentication | Supabase Auth |
| Build Tool | Vite |
| Deployment | Vercel |

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js v18+
- A free [Supabase](https://supabase.com) account

### 1. Clone the repository
```bash
git clone https://github.com/Sabbir1476/Shopai.git
cd Shopai
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root folder:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Set up the database

In your Supabase dashboard → SQL Editor, run the migration files in order:
1. `supabase/migrations/001_create_initial_schema.sql`
2. `supabase/migrations/002_seed_data.sql`

### 5. Start the dev server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔐 Admin Access

To grant admin access to a user, run this in your Supabase SQL Editor:

```sql
UPDATE public.user_profiles
SET role = 'admin'
WHERE user_id = (
  SELECT id FROM auth.users WHERE email = 'your@email.com'
);
```

Then visit `/admin` after logging in.

---

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components (Navbar, Footer, ProductCard...)
├── pages/
│   ├── user/          # Customer pages (Home, Products, Cart, Checkout...)
│   ├── admin/         # Admin pages (Dashboard, Products, Orders, Users...)
│   └── auth/          # Login & Register pages
├── redux/             # Redux store and auth slice
├── services/          # Supabase API calls
└── lib/               # Supabase client setup
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built with ❤️ by [Sabbir Ahmed]
