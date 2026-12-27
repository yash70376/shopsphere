# ShopSphere – MERN Stack E-Commerce Application

ShopSphere is a modern e-commerce web application built with React. It is being developed as a full-stack MERN project with the goal of providing a smooth online shopping experience.

The project currently focuses on the customer-facing frontend, including product browsing, search, filtering, cart management, checkout, and user account pages. Backend development and database integration are planned as the next stages.

## Project Status

**Current Stage:** Frontend Development Completed – Backend Integration Pending

This project is actively being developed. Features are separated into completed frontend functionality and planned full-stack functionality.

## Features Implemented

### Customer Interface
- Responsive e-commerce layout.
- Home and product listing pages.
- Product details page with dynamic product routing.
- Product categories.
- Search products by name.
- Filter products by category.
- Sort products by price.
- Product pagination.

### Shopping Cart
- Add products to cart.
- Remove products from cart.
- Increase or decrease product quantity.
- Automatic subtotal and total calculation.
- Cart data persistence using Local Storage.

### Checkout
- Checkout page with order summary.
- Customer form validation.
- Subtotal, shipping, and grand total calculation.
- Empty cart handling.

### User Interface and Navigation
- Login and Signup pages.
- Forgot Password and Reset Password pages.
- Email Verification page.
- Profile page.
- My Orders page.
- Dynamic Order Details page.
- Protected routes for authenticated sections.
- Custom 404 Not Found page.

> **Note:** Authentication, orders, profile information, and password-related functionality currently use frontend/demo behavior. Real backend integration is planned.

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend development |
| JavaScript | Application logic |
| React Router | Client-side routing |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layouts |
| Vite | Development server and build tool |
| ESLint | Code quality and linting |
| Git & GitHub | Version control |

## Project Structure

```text
shopsphere/
│
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/yash70376/shopsphere.git
```

### 2. Navigate to the Project

```bash
cd shopsphere
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm run lint` | Checks code quality using ESLint |
| `npm run preview` | Previews the production build locally |

## Future Development Roadmap

The following features are planned as the project moves towards a complete MERN Stack application.

### Phase 1 – Frontend Completion
- Complete frontend review and testing.
- Practical HTML and CSS revision.
- Final UI and functionality checks.

### Phase 2 – Backend Development
- Node.js fundamentals.
- Express.js server setup.
- REST API development.
- Frontend and backend integration.

### Phase 3 – Database Integration
- MongoDB setup.
- Mongoose schemas and models.
- Product, user, and order data management.

### Phase 4 – Authentication and Authorization
- User registration and login.
- Secure password handling.
- Authentication and protected API routes.
- Role-based authorization.
- Password reset and email verification.

### Phase 5 – E-Commerce Functionality
- Real product data from the database.
- Database-backed cart and orders.
- Order creation and order history.
- Profile management.
- Admin panel for product and order management.

### Phase 6 – Production Readiness
- Payment gateway integration.
- Security improvements.
- API testing using Postman.
- Error handling and validation.
- Deployment and domain configuration.
- Docker, Linux, and server setup.

### Phase 7 – AI Integration
- AI-powered shopping assistant.
- Natural language product search.
- Product recommendations.
- AI-generated product descriptions.

## Learning Objectives

This project is also a practical learning journey covering:

- JavaScript and React fundamentals.
- Component-based architecture.
- State management and React Hooks.
- Routing and protected routes.
- REST API integration.
- Node.js and Express.js.
- MongoDB and Mongoose.
- Authentication and authorization.
- Git and GitHub.
- Deployment and production concepts.

## Repository

GitHub: https://github.com/yash70376/shopsphere

---

**ShopSphere** – Building an e-commerce application step by step, from frontend development to a complete MERN Stack application.