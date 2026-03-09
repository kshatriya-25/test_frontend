import { useEffect, useState } from "react";
import api from "./api";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const fetchTasks = async () => {
            const token = localStorage.getItem("token");

            const res = await api.get("/tasks", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            setTasks(res.data);
        };

        fetchTasks();
    }, []);

    return (
        <div>
            <h2>Tasks</h2>

            {tasks.map((task) => (
                <div key={task.id}>
                    {task.title} - {task.status}
                </div>
            ))}
        </div>
    );
}