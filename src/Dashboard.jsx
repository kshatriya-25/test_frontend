import { useEffect, useState } from "react";
import api from "./api";

const STATUSES = ["pending", "in_progress", "done"];

export default function Dashboard({ user, onLogout }) {
    const [tasks, setTasks] = useState([]);
    const [users, setUsers] = useState([]);
    const [title, setTitle] = useState("");
    const [assignedTo, setAssignedTo] = useState("");
    const [error, setError] = useState("");
    const [newUser, setNewUser] = useState({ username: "", password: "", role: "user" });
    const [userError, setUserError] = useState("");
    const [userSuccess, setUserSuccess] = useState("");

    const isAdmin = user.role === "admin";

    const fetchTasks = async () => {
        const res = await api.get("/tasks/");
        setTasks(res.data);
    };

    const fetchUsers = async () => {
        const res = await api.get("/users/");
        setUsers(res.data);
    };

    useEffect(() => {
        fetchTasks();
        if (isAdmin) fetchUsers();
    }, []);

    const createTask = async () => {
        if (!title.trim()) return;
        setError("");
        try {
            await api.post("/tasks/", {
                title,
                assigned_to: isAdmin ? Number(assignedTo) : user.id,
            });
            setTitle("");
            setAssignedTo("");
            fetchTasks();
        } catch (e) {
            setError(e.response?.data?.detail || "Failed to create task");
        }
    };

    const updateStatus = async (taskId, status) => {
        await api.patch(`/tasks/${taskId}/status`, { status });
        fetchTasks();
    };

    const deleteTask = async (taskId) => {
        await api.delete(`/tasks/${taskId}`);
        fetchTasks();
    };

    const createUser = async () => {
        if (!newUser.username.trim() || !newUser.password.trim()) return;
        setUserError("");
        setUserSuccess("");
        try {
            await api.post("/users/register", newUser);
            setUserSuccess(`User "${newUser.username}" created.`);
            setNewUser({ username: "", password: "", role: "user" });
            fetchUsers();
        } catch (e) {
            setUserError(e.response?.data?.detail || "Failed to create user");
        }
    };

    const deleteUser = async (userId) => {
        await api.delete(`/users/${userId}`);
        fetchUsers();
    };

    const logout = () => {
        localStorage.removeItem("token");
        onLogout();
    };

    return (
        <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "sans-serif" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2>Task Manager — <span style={{ color: "#888" }}>{user.role}</span></h2>
                <button onClick={logout}>Logout</button>
            </div>

            {/* Create task */}
            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
                <input
                    placeholder="Task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={{ flex: 1 }}
                />
                {isAdmin && (
                    <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}>
                        <option value="">Assign to…</option>
                        {users.map((u) => (
                            <option key={u.id} value={u.id}>{u.username} ({u.role})</option>
                        ))}
                    </select>
                )}
                <button onClick={createTask}>Add Task</button>
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}

            {/* Admin: Create user */}
            {isAdmin && (
                <div style={{ marginBottom: 32 }}>
                    <h3 style={{ marginBottom: 8 }}>Manage Users</h3>
                    <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                        <input
                            placeholder="Username"
                            value={newUser.username}
                            onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                        />
                        <input
                            placeholder="Password"
                            type="password"
                            value={newUser.password}
                            onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                        />
                        <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
                            <option value="user">user</option>
                            <option value="admin">admin</option>
                        </select>
                        <button onClick={createUser}>Create User</button>
                    </div>
                    {userError && <p style={{ color: "red", margin: 0 }}>{userError}</p>}
                    {userSuccess && <p style={{ color: "green", margin: 0 }}>{userSuccess}</p>}
                    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 8 }}>
                        <thead>
                            <tr style={{ borderBottom: "2px solid #ccc", textAlign: "left" }}>
                                <th style={{ padding: "6px 8px" }}>Username</th>
                                <th style={{ padding: "6px 8px" }}>Role</th>
                                <th style={{ padding: "6px 8px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => (
                                <tr key={u.id} style={{ borderBottom: "1px solid #eee" }}>
                                    <td style={{ padding: "6px 8px" }}>{u.username}</td>
                                    <td style={{ padding: "6px 8px" }}>{u.role}</td>
                                    <td style={{ padding: "6px 8px" }}>
                                        {u.id !== user.id && (
                                            <button
                                                onClick={() => deleteUser(u.id)}
                                                style={{ color: "red", background: "none", border: "none", cursor: "pointer" }}
                                            >
                                                Delete
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Task list */}
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                    <tr style={{ borderBottom: "2px solid #ccc", textAlign: "left" }}>
                        <th style={{ padding: "6px 8px" }}>Title</th>
                        <th style={{ padding: "6px 8px" }}>Status</th>
                        {isAdmin && <th style={{ padding: "6px 8px" }}>Assigned To</th>}
                        <th style={{ padding: "6px 8px" }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.length === 0 && (
                        <tr><td colSpan={isAdmin ? 4 : 3} style={{ padding: 12, color: "#888" }}>No tasks.</td></tr>
                    )}
                    {tasks.map((task) => (
                        <tr key={task.id} style={{ borderBottom: "1px solid #eee" }}>
                            <td style={{ padding: "6px 8px" }}>{task.title}</td>
                            <td style={{ padding: "6px 8px" }}>
                                <select
                                    value={task.status}
                                    onChange={(e) => updateStatus(task.id, e.target.value)}
                                >
                                    {STATUSES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                            </td>
                            {isAdmin && (
                                <td style={{ padding: "6px 8px" }}>
                                    {users.find((u) => u.id === task.assigned_to)?.username ?? task.assigned_to}
                                </td>
                            )}
                            <td style={{ padding: "6px 8px" }}>
                                {isAdmin && (
                                    <button
                                        onClick={() => deleteTask(task.id)}
                                        style={{ color: "red", background: "none", border: "none", cursor: "pointer" }}
                                    >
                                        Delete
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
