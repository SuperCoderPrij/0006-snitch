# Snitch Backend

REST API for the Snitch shopping project. It provides user authentication, seller-managed product listings, image uploads, and shopping carts.

## Features

- User registration and login with hashed passwords
- JWT access tokens and rotating refresh tokens
- Seller-protected product creation and listing controls
- Product image uploads through ImageKit
- Cart items with product size and stock validation
- MongoDB persistence with Mongoose

## Tech stack

- Node.js (ES modules)
- Express
- MongoDB and Mongoose
- JSON Web Tokens and bcryptjs
- ImageKit

## Getting started

### Requirements

- Node.js and npm
- A MongoDB instance
- An ImageKit private key for product image uploads

### Install and configure

```bash
cd server
npm install
```

Create a `server/.env` file:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/snitch
ACCESS_TOKEN_SECRET=replace_with_a_long_random_secret
REFRESH_TOKEN_SECRET=replace_with_another_long_random_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Keep `.env` private; it is excluded from Git. Product creation requires a valid ImageKit private key.

### Run the server

```bash
npm run dev
```

The API is available at `http://localhost:3000` when `PORT=3000`.

## API

All routes are prefixed with `/api`. Protected routes expect an access token in the `Authorization` header:

```http
Authorization: Bearer <access-token>
```

Access tokens expire after 15 minutes. Registration and login set an HTTP-only `refreshToken` cookie; use that cookie when refreshing tokens. Refresh tokens expire after 7 days.

### Authentication — `/api/auth`

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/register` | Public | Register with `email`, `name`, and `password` |
| `POST` | `/login` | Public | Log in with `email` and `password` |
| `POST` | `/refresh` | Refresh cookie | Rotate tokens |
| `GET` | `/me` | Access token | Get the authenticated user's profile |

New users have the `user` role by default. Product management endpoints require the `seller` role; registration does not currently accept a role.

### Products — `/api/products`

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/` | Seller | Create a product |
| `GET` | `/` | Access token | Get published products |
| `GET` | `/seller` | Seller | Get products |
| `PATCH` | `/unlist/:id` | Seller | Unpublish a product |
| `PATCH` | `/list/:id` | Seller | Publish a product |

Create a product using `multipart/form-data`. Include up to five files under the `images` field. Send `price` and `sizes` as JSON-encoded form fields, for example:

```json
{
  "price": "{\"amount\":1999,\"currency\":\"INR\"}",
  "sizes": "[{\"size\":\"M\",\"stock\":10}]"
}
```

The product title and description are also required. Supported currencies are `INR` and `USD`; supported sizes include `XS`, `S`, `M`, `L`, `XL`, and `XXL`.

### Cart — `/api/cart`

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/` | Access token | Add a product size and quantity to the cart |
| `GET` | `/` | Access token | Get the authenticated user's cart |

Example request for `POST /api/cart`:

```json
{
  "productId": "<product-id>",
  "quantity": 1,
  "size": "M"
}
```

## Project structure

```text
server/
  src/
    app/           # Express app and route mounting
    config/        # Environment and database configuration
    controllers/   # Request handlers
    middlewares/   # Authentication and seller authorization
    models/        # Mongoose schemas
    routes/        # API route definitions
    services/      # External services such as ImageKit
    utils/         # Authentication utilities
    validators/    # Request validation
```
