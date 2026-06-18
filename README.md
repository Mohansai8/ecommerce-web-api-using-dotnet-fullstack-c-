# ecommerce-web-api-using-dotnet-fullstack-c-
it was an Ecommerce web api project ,and it was made using dotnet fullstack,C# is used for backend and HTML,CSS,JS for frontend,and SQLITE database with ASP.NET CORE API
# Product Requirements Document
## E-Commerce API

**Version:** 1.0  
**Date:** June 19, 2026  

---

## Overview

A simple online shopping platform where users can register, browse products, add items to a cart, and place orders. Built with ASP.NET Core 10.0 backend and SQLite database.

---

## Features

### Authentication
- User registration (email & password)
- User login
- Password hashing & security

### Products
- View all products
- Search products by name
- Filter by category
- Manage stock levels

### Shopping Cart
- Add/remove items
- Update quantities
- View cart total

### Orders
- Create orders from cart
- View order history
- Track order status

---

## Requirements

**Must Have:**
- User registration & login
- Product listing & search
- Shopping cart functionality
- Order creation & history
- Product categories

**Nice to Have:**
- JWT authentication
- Product reviews & ratings
- Email notifications
- Admin dashboard
- Order status tracking

**Later:**
- Payment gateway integration
- Mobile app
- Wishlist
- AI recommendations

---

## User Workflows

**Customer Journey:**
1. Register account → Login → Browse products → Search/filter → Add to cart → Checkout → Order placed → View history

**Admin Workflow:**
1. Login → Add products → Manage stock → View orders → Update status

---

## Database Models

**User**
- UserId, Name, Email, Password (hashed), CreatedAt

**Product**
- ProductId, Name, Description, Price, Stock, Category, ImageUrl

**Category**
- CategoryId, Name, Description

**CartItem**
- CartItemId, UserId, ProductId, Quantity, AddedAt

**Order**
- OrderId, UserId, OrderDate, Status, TotalAmount, ShippingAddress

**OrderItem**
- OrderItemId, OrderId, ProductId, Quantity, Price

---

## API Endpoints

**Auth:**
- `POST /api/auth/register` - Sign up
- `POST /api/auth/login` - Sign in

**Products:**
- `GET /api/product` - List all
- `GET /api/product/{id}` - Get one
- `POST /api/product` - Add (admin)
- `GET /api/product/search?keyword=` - Search
- `GET /api/product/category/{cat}` - Filter by category

**Cart:**
- `GET /api/cart` - View cart
- `POST /api/cart/items` - Add item
- `PUT /api/cart/items/{id}` - Update quantity
- `DELETE /api/cart/items/{id}` - Remove item

**Orders:**
- `POST /api/order` - Create order
- `GET /api/order` - View orders
- `GET /api/order/{id}` - Order details

---

## Pages

- **Home** - Featured products, categories
- **Products** - Browse, search, filter
- **Product Detail** - Info, images, add to cart
- **Cart** - Items, total, checkout
- **Checkout** - Shipping, payment, order review
- **Auth** - Register, login
- **Orders** - Order history

---

## Timeline

- **Week 1-2:** Fix bugs, improve current features
- **Week 3-4:** Add JWT auth, order status tracking
- **Week 5-6:** Payment integration, email notifications
- **Week 7-8:** Admin dashboard, product reviews

---

## Success Metrics

- 99% uptime
- Response time < 500ms
- Conversion rate > 2%
- Customer satisfaction > 4.5/5

---

**Tech Stack:** ASP.NET Core 10.0, SQLite, HTML/CSS/JavaScript, Swagger

**Status:** In Development
