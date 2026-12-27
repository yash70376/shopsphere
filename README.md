# ShopSphere – E-Commerce Web Application

**A modern e-commerce application built with React, with plans to evolve into a complete MERN Stack platform.**

ShopSphere is a customer-focused e-commerce web application designed to provide a smooth and intuitive online shopping experience. The application currently includes product discovery, category filtering, search, sorting, shopping cart management, checkout interfaces, and customer account pages.

The project is being developed with a modular and component-based architecture, with future plans to integrate a Node.js and Express.js backend, MongoDB database, authentication, and complete e-commerce functionality.

---

## Project Status

**Current Stage:** Frontend Development – Final Review and Backend Preparation

| Area | Status |
|---|---|
| React frontend | Implemented |
| Product browsing | Implemented |
| Search and filtering | Implemented |
| Shopping cart | Implemented |
| Checkout interface | Implemented |
| Customer account interfaces | Implemented |
| Frontend code quality checks | Passed |
| Backend integration | Planned |
| Database integration | Planned |
| Production deployment | Planned |

---

## Key Features

### 1. Product Catalogue

- Product listing interface with product cards.
- Individual product details pages.
- Category-based product filtering.
- Product search by name.
- Price-based sorting.
- Pagination for product listings.
- Dynamic product navigation.

### 2. Shopping Cart Management

- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- Automatic subtotal and total calculation.
- Cart persistence using browser Local Storage.
- Cart item count displayed in navigation.

### 3. Checkout

- Checkout page with order summary.
- Customer information form.
- Form validation.
- Shipping cost calculation.
- Automatic grand total calculation.
- Empty cart handling.

### 4. Customer Account Management

- Login interface.
- User registration interface.
- Forgot password page.
- Reset password page.
- Email verification interface.
- Customer profile page.
- Order history page.
- Individual order details page.
- Protected routes for customer pages.

### 5. Application Navigation

- Client-side routing.
- Reusable React components.
- Shared state using React Context API.
- Custom 404 Not Found page.
- Separate pages for major customer operations.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend UI development |
| JavaScript (ES6+) | Application logic |
| React Router 7 | Client-side navigation |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| Vite 8 | Development server and build tool |
| ESLint | Code quality and linting |
| Git | Version control |
| GitHub | Source code management |

---

## Application Architecture

ShopSphere follows a component-based React architecture.

The application is organized into separate layers to maintain code readability, reusability, and easier future development.

**Pages**

Responsible for individual application screens such as Products, Product Details, Cart, Checkout, Login, Profile, and Orders.

**Components**

Reusable UI elements such as Navbar, ProductCard, ProductGrid, SearchBar, ProductFilters, Pagination, and OrderCard.

**Context**

Shared application state is managed through React Context API.

- AuthContext – manages basic frontend authentication state.
- CartContext – manages shopping cart data and operations.

**Data**

Currently contains static product information used by the product catalogue and related pages.

**Routing**

React Router handles navigation between application pages and protected customer routes.

---

## Project Structure

```text
shopsphere/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   ├── ProductCard/
│   │   ├── ProductGrid/
│   │   ├── ProductFilters/
│   │   ├── SearchBar/
│   │   ├── Pagination/
│   │   ├── CartItem/
│   │   ├── OrderCard/
│   │   └── ...
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── pages/
│   │   ├── Products/
│   │   ├── ProductDetails/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   ├── Login/
│   │   ├── Signup/
│   │   ├── Profile/
│   │   ├── MyOrders/
│   │   ├── OrderDetails/
│   │   └── ...
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## Getting Started

Follow these instructions to set up and run ShopSphere locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/yash70376/shopsphere.git
```

**2. Navigate to the project directory**

```bash
cd shopsphere
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local URL displayed in your terminal, usually:

`http://localhost:5173/`

The port may vary depending on availability.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Generates the production build |
| `npm run lint` | Runs ESLint code checks |
| `npm run preview` | Previews the production build locally |

---

## Current Implementation Details

The current version focuses on the customer-facing frontend. Some modules use local or static data and are not yet connected to a production backend.

| Module | Current Implementation |
|---|---|
| Product Catalogue | Static product data |
| Product Search | Functional frontend search |
| Category Filtering | Functional frontend filtering |
| Product Sorting | Functional frontend sorting |
| Pagination | Functional frontend pagination |
| Product Details | Dynamic frontend routing |
| Shopping Cart | Context API and Local Storage |
| Checkout | Frontend form and price calculations |
| Authentication | Demo frontend state |
| Protected Routes | Client-side route protection |
| Profile Management | Static frontend interface |
| Order Management | Sample order data |
| Database | Not integrated |
| Backend APIs | Not integrated |

**Important:** Client-side route protection is not a replacement for server-side authentication and authorization. Real user accounts, secure authentication, database-backed orders, profile updates, and payment processing will be implemented during backend development.

---

## Development Roadmap

The project will progressively evolve from a React frontend into a complete full-stack e-commerce application.

### Phase 1 – Frontend Finalization

- Final review of customer-facing pages.
- HTML and CSS practical revision.
- Responsive layout verification.
- Final frontend functionality checks.

### Phase 2 – API Integration

- Connect frontend with backend APIs.
- Fetch dynamic product information.
- Handle API requests and responses.
- Implement loading and error handling.

### Phase 3 – Backend Development

- Node.js application setup.
- Express.js server configuration.
- REST API development.
- Backend routing and middleware.

### Phase 4 – Database Integration

- MongoDB configuration.
- Mongoose schemas and models.
- Product data management.
- User and order data management.

### Phase 5 – Authentication and Authorization

- User registration and login.
- Secure password hashing.
- Authentication using tokens.
- Protected backend routes.
- Role-based access control.
- Password reset and email verification.

### Phase 6 – Complete E-Commerce Functionality

- Dynamic product management.
- Database-backed shopping cart.
- Order creation and order history.
- Customer profile management.
- Admin dashboard.
- Payment gateway integration.

### Phase 7 – Testing and Security

- API testing with Postman.
- Input validation.
- Error handling.
- Authentication and authorization security.
- Application security improvements.

### Phase 8 – Deployment and Infrastructure

- Frontend and backend deployment.
- Environment configuration.
- Domain, DNS, and HTTPS.
- Docker fundamentals.
- Linux and SSH.
- Nginx server configuration.

### Phase 9 – AI Integration

- AI-powered shopping assistant.
- Natural language product search.
- Personalized product recommendations.
- AI-generated product descriptions.
- Product review summaries.

---

## Future Scope

The long-term vision for ShopSphere is to become a complete e-commerce platform with:

- Full MERN Stack architecture.
- Secure user authentication.
- Dynamic product and inventory management.
- Complete order lifecycle management.
- Admin and customer dashboards.
- Online payment processing.
- AI-powered shopping assistance.
- Personalized shopping recommendations.
- Production deployment and scalable infrastructure.

---

## Development and Quality Checks

The current frontend has successfully passed the following local checks:

- ESLint code quality verification.
- Vite production build.

These checks verify code quality and successful compilation; they do not replace complete application testing or backend security testing.

---

## Repository Information

**Project:** ShopSphere

**Repository:** [github.com/yash70376/shopsphere](https://github.com/yash70376/shopsphere)

**Branch:** master

**Project Type:** E-Commerce Web Application

**Current Stack:** React + JavaScript + Vite

**Planned Stack:** MongoDB + Express.js + React + Node.js

---

## License

A license has not been added to this repository yet.

---

**ShopSphere – Building a modern e-commerce platform from frontend to full-stack, step by step.**