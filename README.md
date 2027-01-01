
# Zayto – Food Ordering and Delivery Platform

Zayto is a full-stack MERN application where customers order food, admins manage the menu and orders, and delivery partners deliver them with live location tracking.

**Live demo (customer app):** https://zayto-frontend.onrender.com/

## Features

### Customer app (`Frontend`)
- Sign up and log in with JWT authentication
- Browse food by category, with pagination
- Rate food items
- Add items to the cart and place orders
- Pay online with Stripe Checkout
- View past orders and track the delivery partner on a map

### Admin panel (`admin`)
- Add, edit and remove food items, with image upload
- View all orders and update their status

### Delivery partner app (`Deliveryboy`)
- Register and log in
- View paid, unassigned orders and accept them
- Share live location and view the route on a map
- Confirm delivery with an OTP emailed to the customer

## Tech Stack

| Layer | Technologies |
|---|---|
| Customer app | React 19, React Router, Axios |
| Admin and delivery apps | React 19, Vite, React Router, Axios |
| Backend | Node.js, Express 5, Socket.IO |
| Database | MongoDB with Mongoose |
| Auth | JWT, bcrypt |
| Services | Stripe, Geoapify, MapLibre GL, Nodemailer (Gmail), Multer |

## Project Structure

```
Zayto/
├── Frontend/      # Customer website
├── admin/         # Admin panel
├── Deliveryboy/   # Delivery partner website
└── backend/       # REST API and Socket.IO server
```

## Getting Started

### Prerequisites
- Node.js 20.19 or later
- A MongoDB database (local or Atlas)
- A Stripe test secret key
- A Geoapify API key
- A Gmail address with an App Password (for delivery OTPs)

### 1. Clone the repository
```bash
git clone https://github.com/Shivam-pro/Zayto.git
cd Zayto
```

### 2. Add environment variables

`backend/.env`
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
FRONTEND_URL=http://localhost:3001
EMAIL_ADDRESS=your_gmail_address
APP_PASS=your_gmail_app_password
```

`Frontend/.env`
```env
REACT_APP_BACKEND_URL=http://localhost:3000
REACT_APP_GEOAPI=your_geoapify_key
```

`admin/.env`
```env
VITE_BACKEND_URL=http://localhost:3000
```

`Deliveryboy/.env`
```env
VITE_BACKEND_URL=http://localhost:3000
VITE_GEOAPI=your_geoapify_key
```

### 3. Install and run
Use a separate terminal for each app, starting from the `Zayto` folder.

```bash
cd backend && npm install && npm run server    # http://localhost:3000
cd Frontend && npm install && npm start        # http://localhost:3001
cd admin && npm install && npm run dev         # Vite prints the URL
cd Deliveryboy && npm install && npm run dev   # Vite prints the URL
```

## API Overview

| Base route | Purpose |
|---|---|
| `/api/user` | Customer registration and login |
| `/api/food` | List, add, update, remove and rate food |
| `/api/cart` | Add, remove and fetch cart items |
| `/api/order` | Place, verify, list and update orders |
| `/api/delivery` | Delivery partner accounts, order assignment and OTP |

## How Live Tracking Works
The customer and delivery apps join a shared Socket.IO room. The delivery app sends `locationUpdate` events, and the server forwards them to the others in that room.


## Author
**Shivam Prakash**
[GitHub](https://github.com/Shivam-pro) · [LinkedIn](https://www.linkedin.com/in/shivam-prakash-a7603834a/) · [Portfolio](https://my-portfolio-ten-woad-4jshrao7aa.vercel.app)
