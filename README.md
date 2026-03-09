# React Frontend (Vite) – Login Demo

This document explains how to build the **minimal React frontend** for the Task Manager project.

The frontend will:

* Take username and password input
* Send login request to FastAPI backend
* Receive JWT token
* Store token in the browser

---

# 1. Create React Project

Use **Vite** to create a React project.

Run:

```bash
npm create vite@latest frontend
```

Choose:

```
Framework: React
Variant: JavaScript
```

Move into the project folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

---

# 2. Install Axios

Axios is used to communicate with the FastAPI backend API.

Install it using:

```bash
npm install axios
```

---

# 3. Minimal Project Structure

Your frontend project should look like this:

```
frontend
│
├── src
│   ├── api.js
│   ├── Login.jsx
│   └── main.jsx
│
├── package.json
└── index.html
```

---

# 4. API Configuration

Create the file:

```
src/api.js
```

This configures Axios to communicate with the FastAPI backend.

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000"
});

export default api;
```

Now all API calls will automatically go to the backend server.

Example:

```
http://localhost:8000/login
http://localhost:8000/tasks
```

---

# 5. Login Component

Create file:

```
src/Login.jsx
```

This component will:

* Take **username and password input**
* Send a **login request to the backend**
* Receive the **JWT token**
* Store the token in **localStorage**
* Update the UI after login

```javascript
import { useState } from "react";
import api from "./api";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const login = async () => {

    const form = new URLSearchParams();

    form.append("username", username);
    form.append("password", password);

    const res = await api.post("/users/login", form);

    localStorage.setItem("token", res.data.access_token);

    setLoggedIn(true);
  };

  if (loggedIn) return <h2>Logged in successfully!</h2>;

  return (
    <>
      <h1>Login</h1>

      <input
        placeholder="username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <br />

      <input
        placeholder="password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br />

      <button onClick={login}>Login</button>
    </>
  );
}
```

---

# 6. Render the Component

Update the file:

```
src/main.jsx
```

```javascript
import React from "react";
import ReactDOM from "react-dom/client";
import Login from "./Login";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Login />
  </React.StrictMode>
);
```

This tells React to render the **Login component** inside the HTML page.

---

# 7. Run the React App

Start the development server:

```bash
npm run dev
```

You should see something like:

```
Local: http://localhost:5173
```

Open the application in your browser:

```
http://localhost:5173
```

---

# 8. Application Flow

The frontend communicates with the backend like this:

```
User enters credentials
        ↓
React sends request to FastAPI
        ↓
FastAPI verifies credentials
        ↓
FastAPI returns JWT token
        ↓
React stores token in localStorage
```

Example request sent to backend:

```
POST http://localhost:8000/users/login
```

Example response:

```json
{
  "access_token": "jwt_token_here"
}
```

---

# 9. Where the Token is Stored

The token is saved in the browser using:

```javascript
localStorage.setItem("token", token);
```

This allows the frontend to send the token with future API requests.

Example header:

```
Authorization: Bearer <token>
```

---

# 10. Next Steps (Extensions)

Students can extend this frontend by adding:

* Task creation page
* Task list page
* Logout button
* Protected routes
* Token validation
* UI frameworks (Tailwind / Material UI)

Example future flow:

```
Login Page
   ↓
Dashboard
   ↓
Create Task
   ↓
View Tasks
```

---

# 11. Full Stack Architecture

Final system architecture:

```
React (Frontend)
        ↓
FastAPI (Backend)
        ↓
PostgreSQL (Database)
```

Frontend runs on:

```
http://localhost:5173
```

Backend runs on:

```
http://localhost:8000
```

---

# End of Guide
