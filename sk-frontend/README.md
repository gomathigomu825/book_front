# BookBank - Complete Library System Frontend

A complete, premium React-based frontend for a Book Bank System featuring three distinct user roles: **Student**, **Librarian**, and **Admin**.

## ✨ Features

- **Role-Based Access Control**: Secure routes for each user role.
- **Premium UI/UX**: Modern glassmorphic design, smooth animations (Framer Motion), and responsive layouts.
- **Student Dashboard**: Quick stats, book requests, and issue tracking.
- **Librarian Dashboard**: Inventory management, book issuance, and return processing.
- **Admin Dashboard**: Comprehensive user management and system oversight.
- **Mock API Service**: Simulated backend calls using Axios with configurable delays.
- **Form Validation**: Clean error handling and loading states for all interactive elements.

## 🛠️ Tech Stack

- **Core**: React 18, Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **API Client**: Axios (Mocked)
- **State Management**: Context API

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. Clone the repository or extract the files.
2. Navigate to the project directory:
   ```bash
   cd sk-frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Accessing the App

Default credentials (Password for all accounts is `password123`):

- **Student**: `student1`
- **Librarian**: `librarian1`
- **Admin**: `admin`

## 📂 Project Structure

- `src/api`: Axios config and mock data.
- `src/components`: Reusable UI components and layouts.
- `src/context`: Authentication and global state.
- `src/pages`: Dedicated pages for each user role.
- `src/hooks`: Custom React hooks (if any).
- `src/utils`: Helper functions.

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## 📝 License

This project is for educational purposes and demonstrates frontend implementation of complex role-based systems.
