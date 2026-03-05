# Stock Management System

## Overview

This project is a full-stack web application built using **Next.js** and **MongoDB Atlas**.
It allows users to manage product categories and products with full CRUD operations.

## Features

### Category Management

* Add new categories
* View category list
* Delete categories

### Product Management

* Add new products
* Assign products to categories
* View product list
* Delete products

## Technologies Used

Frontend:

* Next.js
* React
* React Hook Form

Backend:

* Next.js API Routes
* Node.js

Database:

* MongoDB Atlas
* Mongoose

## Project Structure

```
src
 ├ app
 │   ├ api
 │   │   ├ category
 │   │   └ product
 │   │
 │   ├ category
 │   ├ product
 │   └ page.js
 │
 ├ lib
 │   └ db.js
 │
 └ models
     ├ Category.js
     └ Product.js
```

## Installation

Clone the repository

```
git clone https://github.com/YOUR_USERNAME/Home_execrise.git
```

Install dependencies

```
npm install
```

Run the development server

```
npm run dev
```

Open the application

```
http://localhost:3000
```

## Environment Variables

Create a `.env.local` file

```
MONGODB_URI=your_mongodb_connection_string
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## Author

Paing Min Thant
Web Application Development – Final Project
