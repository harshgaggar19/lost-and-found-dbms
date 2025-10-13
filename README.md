# Lost & Found 📍

A full-stack web application designed to help communities reconnect with their lost belongings. This platform allows users to post items they've found and browse listings for items they've lost, creating a central hub for misplaced property.

---

**[🚀 View Live Project](https://lost-and-found-dbms.vercel.app/)** ---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

* Node.js (v18 or later)
* `pnpm` (or `npm`/`yarn`)
* Docker and Docker Compose

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/harshgaggar19/lost-and-found-dbms.git
    cd lost-and-found-app
    ```

2.  **Database Setup (Docker):**
    * Ensure Docker Desktop is running.
    * Start the PostgreSQL and pgAdmin containers:
        ```sh
        docker compose up -d
        ```
    * Connect to the database (using pgAdmin at `http://localhost:5050` or another tool) and run the complete SQL script provided in the project to create all tables, functions, triggers, and procedures.

3.  **Backend Setup:**
    * Navigate to the server directory: `cd server`
    * Install dependencies: `pnpm install`
    * Create a `.env` file and add your environment variables (see `.env.example`).
        ```env
        DATABASE_URL="postgresql://myuser:mysecretpassword@localhost:5432/lost_and_found_db"
        CLERK_SECRET_KEY="sk_test_..."
        CLERK_PUBLISHABLE_KEY="pk_test_..."
        CLIENT_URL="http://localhost:5173"
        ```
    * Start the server: `pnpm run dev`

4.  **Frontend Setup:**
    * Navigate to the client directory: `cd ../client`
    * Install dependencies: `pnpm install`
    * Create a `.env.local` file and add your environment variables.
        ```env
        VITE_CLERK_PUBLISHABLE_KEY="pk_test_..."
        VITE_API_URL="http://localhost:5001"
        VITE_CLOUDINARY_CLOUD_NAME="your_cloud_name"
        VITE_CLOUDINARY_UPLOAD_PRESET="your_preset_name"
        ```
    * Start the client: `pnpm run dev`

---

### Entity-Relationship (ER) Diagram

![ER Diagram of the Lost & Found Database](https://i.imgur.com/k2H57Wd.png)

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📧 Contact

Harsh Gaggar - [LinkedIn](https://www.linkedin.com/in/harsh-gaggar-444358281/) - [GitHub](https://github.com/harshgaggar19)