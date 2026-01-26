# 🛍️ Tuck Shop Management System

A full-stack **Tuck Shop Management System** built with **ASP.NET Core Web API**, **SQL Server**, and **React + Material UI**.

This project is a full-stack Tuck Shop Management System that lets you manage products, categories, users, and orders. It’s built to showcase a clean API structure and easy-to-understand full-stack development.

---

## 🚀 Features

- **User Management** — Admin and Customer roles
- **Product & Category Management** — Full CRUD operations
- **Order Management** — Orders with individual order items
- **Frontend** — React 18, Material UI, Axios
- **Database** — SQL Server with EF Core and migrations
- The API is RESTful and comes with Swagger documentation for easy testing.
- The project uses a clean architecture with separate Domain, Application, and Infrastructure layers.
- The database comes with some default data, including roles, categories, and sample products, so you can start testing immediately."

---

## 🔐 Authentication

This project uses **JWT-based authentication with role-based access** (manual implementation, no ASP.NET Identity).

### How It Works

- **AuthController** handles registration and login.
- **Database-stored users** with **custom password hashing**.
- **JWT tokens** include user ID, email, and role.
- **Roles** are enforced via `[Authorize(Roles = "...")]`.

### Endpoints

- **Register** (`POST /register`) — Creates a new user with default "Customer" role.
- **Login** (`POST /login`) — Returns a JWT for stateless authentication.
- **JWT** — Used by frontend (Axios) to authorize API requests.

✅ **Summary:**  
I implemented JWT authentication myself, including role-based access control. I didn’t use ASP.NET Identity, so the system remains simple and fully stateless.

---

## 🎥 Project Demo

▶️ **Watch the full demo video:**  
https://www.youtube.com/watch?v=mXMulD0hbfs

The demo walks through the system, showing how the backend API works with Swagger, the SQL Server database, and the React frontend. You can try creating, updating, and deleting products, categories, and orders live.

---

## 🛠️ Tech Stack

- **Backend:** ASP.NET Core 8 with EF Core and SQL Server
- **Frontend:** React 18 with Material UI and Axios
- **Tools:** Swagger, Vite, and either Visual Studio or VS Code"

---

## 📁 Project Structure

TuckShopSolution/
├── backend/
│   ├── TuckShop.API
│   ├── TuckShop.Application
│   ├── TuckShop.Domain
│   └── TuckShop.Infrastructure
└── frontend/
    └── tuckshop-ui

---

## ⚡ Getting Started

### Prerequisites

- .NET 8 SDK
- SQL Server
- Node.js & npm
- Visual Studio or VS Code (recommended)

---

### 🔧 Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/murendeni242/tuck-shop-app.git
   cd tuck-shop-app/backend


2. Restore dependencies
    dotnet restore

3. Update connection string
    Edit TuckShop.API/appsettings.json:
        "ConnectionStrings": {
            "DefaultConnection": "Server=localhost;Database=TuckShopDb;Trusted_Connection=True;TrustServerCertificate=True"
        }

4. Apply migrations and seed database:
    dotnet ef database update --project TuckShop.Infrastructure --startup-project TuckShop.API
    dotnet run --project TuckShop.API


5. Open Swagger to test endpoints:
    https://localhost:{port}/swagger

---

### 🎨 Frontend Setup

1. Navigate to frontend:
    cd ../frontend/tuckshop-ui

2. Install dependencies
    npm install

3. Start the React app:
    npm run dev

4. Open in browser:
    http://localhost:5173

---

## ⚠️ Important Notes

Ensure the backend API is running before starting the frontend

Confirm the Axios baseURL matches the backend port:
**src/api/axiosClient.js**

---

## 📄 License

This project is licensed under the MIT License.

---
## 📌 Repository

GitHub Repository:
https://github.com/murendeni242/tuck-shop-app
