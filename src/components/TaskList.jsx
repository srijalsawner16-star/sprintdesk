
import { useEffect, useState } from "react";
import AddTask from "./AddTask";
export default function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedStatus, setSelectedStatus] = useState("All");

    const [searchTerm, setSearchTerm] = useState("");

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

    const handleTaskCreated = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);
};

    const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
        selectedStatus === "All" || task.status === selectedStatus;

    const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
});

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <p>Loading tasks...</p>;

if (error) return <p>{error}</p>;

if (tasks.length === 0) return <p>No tasks found.</p>;

return (

    <div className="taskList">
        <input

        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e)=>setSearchTerm(e.target.value)}




        />
        <div>

    <button onClick={() => setSelectedStatus("All")}>All</button>
    <button onClick={() => setSelectedStatus("Backlog")}>Backlog</button>
    <button onClick={() => setSelectedStatus("In Progress")}>In Progress</button>
    <button onClick={() => setSelectedStatus("Code Review")}>Code Review</button>
    <button onClick={() => setSelectedStatus("Completed")}>Completed</button>
    <AddTask onTaskCreated={handleTaskCreated} />
</div>
        {filteredTasks.map((task) => (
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
