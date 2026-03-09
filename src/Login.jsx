import { useState } from "react";
import api from "./api";

export default function Login({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const login = async () => {
        setError("");
        try {
            const form = new URLSearchParams();
            form.append("username", username);
            form.append("password", password);
            const res = await api.post("/users/login", form);
            const token = res.data.access_token;
            localStorage.setItem("token", token);
            const payload = JSON.parse(atob(token.split(".")[1]));
            onLogin({ token, role: payload.role, id: Number(payload.sub) });
        } catch {
            setError("Invalid username or password");
        }
    };

    return (
        <div style={{ maxWidth: 360, margin: "80px auto", fontFamily: "sans-serif" }}>
            <h1>Task Manager</h1>
            <h2>Login</h2>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && login()}
                />
                <button onClick={login}>Login</button>
            </div>
        </div>
    );
}
