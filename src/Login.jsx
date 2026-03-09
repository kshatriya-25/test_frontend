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
    }

    if (loggedIn) return <h2>Logged in successfully!</h2>;

    return <>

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
        <button onClick={login}>Login</button>

    </>
}