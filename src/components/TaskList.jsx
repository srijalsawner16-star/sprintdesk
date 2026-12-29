
import { useEffect, useState } from "react";

export default function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchData = async () => {
        setError(true);
        setError("");
        try {
            const response = await fetch("http://localhost:3000/tasks");

            if (!response.ok) {
                throw new Error("Data is not fetching...");
            }

            const result = await response.json();
            setTasks(result);

        } catch (error) {
            console.error("Error fetching tasks:", error);
            setError(error.message)
        } finally{
            setLoading(false)
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <p>Loading tasks...</p>;

if (error) return <p>{error}</p>;

if (tasks.length === 0) return <p>No tasks found.</p>;

return (
    <div className="taskList">
        {tasks.map((task) => (
            <div key={task.id}>
                <h3>{task.title}</h3>
                <h4>{task.assignee}</h4>
                <p>{task.priority}</p>
                <i>{task.status}</i>
            </div>
        ))}
    </div>
);
}
