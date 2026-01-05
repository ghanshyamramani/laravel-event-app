# Dynamic Event Management System

A full-stack event management application with a **Laravel** backend and **React** frontend.

## Features
- **Admin Panel**: Manage events (Create, Read, Update, Delete).
- **Frontend SPA**: View events categorized by Today, Future, and Past.
- **Dynamic Updates**: Real-time content updates via API.

## Prerequisites
- PHP 8.2+
- Composer
- Node.js & NPM
- SQLite (enabled in `php.ini`)

## Installation Steps

1.  **Clone/Navigate** to the project directory:
    ```bash
    cd c:\wamp64\www\event-app
    ```

2.  **Install Backend Dependencies**:
    ```bash
    composer install
    ```

3.  **Install Frontend Dependencies**:
    ```bash
    npm install
    ```

4.  **Environment Setup**:
    - Copy `.env.example` to `.env` (if not already done).
    - Generate app key:
        ```bash
        php artisan key:generate
        ```
    - Setup SQLite database:
        - Ensure `database/database.sqlite` exists (create empty file if not).
        - Run migrations:
        ```bash
        php artisan migrate
        ```

## Running the Application

You need to run **two** terminal commands in separate windows:

1.  **Start Laravel Server** (Backend):
    ```bash
    php artisan serve
    ```
    *Server will start at `http://localhost:8000`*

2.  **Start Vite Development Server** (Frontend):
    ```bash
    npm run dev
    ```

## Accessing the App

-   **User Frontend**: [http://localhost:8000](http://localhost:8000)
-   **Admin Panel**: [http://localhost:8000/admin/events](http://localhost:8000/admin/events)

### Default Admin Credentials
- **Email**: `admin@example.com`
- **Password**: `password`
