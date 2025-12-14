# 💰 FinSight - Personal Finance Dashboard 



**FinSight** is a secure, full-stack personal finance platform designed to help users take control of their money. It allows individuals to track expenses, set monthly budgets for specific categories, and visualize spending habits through interactive charts. The application features robust JWT authentication, a responsive modern UI with Dark Mode, and a powerful analytics engine.

## ✨ Features

* **🔐 Secure Authentication:** User registration and login with secure **HttpOnly cookie sessions** backed by JSON Web Tokens (JWT).
* **💸 Expense Tracking:** Effortlessly add, view, edit, and delete daily expenses with category and date details.
* **📊 Interactive Dashboard:** Visualize spending trends with dynamic **pie charts** and insightful monthly breakdowns using **Chart.js**.
* **💰 Budget Management:** Set spending limits for categories (e.g., Food, Travel) and track compliance to stay on top of your financial goals.
* **⚡ Demo Mode:** Pre-configured accounts are available for instant testing without the need for manual registration.

---

## 💻 Tech Stack

FinSight is a full-stack application leveraging the following technologies:

### Frontend
| Technology | Description |
| :--- | :--- |
| **Next.js** | React framework utilizing the **App Router** for modern web development. |
| **React** | Building the user interface components. |
| **TypeScript** | Enhanced code quality and scalability with static typing. |
| **Tailwind CSS** | Utility-first CSS framework for a fast and responsive design. |
| **Chart.js** | Library for creating the dynamic and interactive charts. |

### Backend
| Technology | Description |
| :--- | :--- |
| **Node.js** | JavaScript runtime environment for the server. |
| **Express.js** | Minimalist web application framework for Node.js. |
| **TypeScript** | Static typing for robust server-side code. |
| **MongoDB (Mongoose)** | NoSQL database for flexible and scalable data storage. |

### Authentication & Tools
* **Authentication:** JSON Web Tokens (JWT), Bcrypt for password hashing, and HttpOnly Cookies for secure session management.
* **Tools:** Axios (HTTP client), Postman (API testing), VS Code.

---

## 🛠️ Installation and Setup

Follow these steps to get the project running on your local machine.

### 1. Clone the Repository

Open your terminal and clone the project:

```bash
git clone [https://github.com/YOUR_USERNAME/finsight-app.git]
cd finsight-app
````

### 2\. Setup Backend

Navigate to the `backend` directory, install dependencies, and configure environment variables.

```bash
cd backend
npm install
```

**Create a `.env` file** in the `backend` folder and add the following configuration:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
NODE_ENV=development
```

> **Note:** Replace `your_mongodb_connection_string` with your actual MongoDB connection string (e.g., from MongoDB Atlas or a local instance) and `your_secret_key` with a long, random string.

### 3\. Setup Frontend

Navigate to the `frontend` directory and install its dependencies.

```bash
cd ../frontend
npm install
```

-----

## 🚀 Usage

You need to run the backend and frontend servers simultaneously in two separate terminals.

### 1\. Start the Backend Server (Terminal 1)

```bash
cd backend
npm run dev
```

> **Server Status:** The API server will start on `http://localhost:5000`.

### 2\. Start the Frontend Server (Terminal 2)

```bash
cd frontend
npm run dev
```

> **App Status:** The FinSight application will run on `http://localhost:3000`.

### 3\. Seed Demo Data (Optional)

To instantly populate your database with test users and expenses for a quick start:

```bash
cd backend
npm run seedData
```

| Account Type | Email | Password |
| :--- | :--- | :--- |
| **Demo User** | `demo@finsight.com` | `SecPass@123` |
| **Recruiter View** | `guest@finsight.com` | `GuesPass@123` |

### 4\. Admin Utility Scripts

The backend folder includes utility scripts for database management:

| Script | Command | Description |
| :--- | :--- | :--- |
| **View Users** | `npm run db:list` | View all registered users in the terminal. |
| **Wipe Data** | `npm run db:wipe` | **Permanently Delete** all data (users and expenses) from the database. **Use with caution\!** |

-----
