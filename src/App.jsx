import { useState } from 'react';
import Login from './Login.jsx';
import Dashboard from './Dashboard.jsx';

function parseUser(token) {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return { token, role: payload.role, id: Number(payload.sub) };
    } catch {
        return null;
    }
}

function App() {
    const storedToken = localStorage.getItem('token');
    const [user, setUser] = useState(storedToken ? parseUser(storedToken) : null);

    return user
        ? <Dashboard user={user} onLogout={() => setUser(null)} />
        : <Login onLogin={setUser} />;
}

export default App;
