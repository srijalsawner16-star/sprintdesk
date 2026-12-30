
import { useEffect, useState } from "react";
import AddTask from "./AddTask";
export default function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingTask, setEditingTask] = useState(null);

    const [editTitle, setEditTitle] = useState("");
const [editAssignee, setEditAssignee] = useState("");
const [editPriority, setEditPriority] = useState("Medium");
const [editStatus, setEditStatus] = useState("Backlog");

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
const handleSave = async (taskId) => {
    const updatedTask = {
        title: editTitle,
        assignee: editAssignee,
        priority: editPriority,
        status: editStatus
    };

    console.log("Task ID:", taskId);
    console.log("Updated Task:", updatedTask);
    const response = await fetch(`http://localhost:3000/tasks/${taskId}`, {
    method: "PATCH",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(updatedTask)

});
   if (!response.ok) {
    throw new Error("Failed to update task");
}

const savedTask = await response.json();

setTasks((prevTasks) =>
    prevTasks.map((task) =>
        task.id === savedTask.id ? savedTask : task
    )
);

setEditingTask(null);
};
const handleEdit = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditAssignee(task.assignee);
    setEditPriority(task.priority);
    setEditStatus(task.status);
};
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
        { filteredTasks.map((task) => (
            <div key={task.id}>
                {editingTask?.id === task.id ? (
    <div>
        <h3>Edit Task</h3>

<input
    type="text"
    value={editTitle}
    onChange={(e) => setEditTitle(e.target.value)}
/>

<input
    type="text"
    value={editAssignee}
    onChange={(e) => setEditAssignee(e.target.value)}
/>

<select
    value={editPriority}
    onChange={(e) => setEditPriority(e.target.value)}
>
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>
</select>

<select
    value={editStatus}
    onChange={(e) => setEditStatus(e.target.value)}
>
    <option value="Backlog">Backlog</option>
    <option value="In Progress">In Progress</option>
    <option value="Code Review">Code Review</option>
    <option value="Completed">Completed</option>
</select>
<button
    type="button"
    onClick={() => setEditingTask(null)}
>
    Cancel
</button>
<button
    type="button"
    onClick={() => handleSave(task.id)}
>
    Save
</button>
    </div>
) : (
    <div>
        <h3>{task.title}</h3>
        <p>{task.assignee}</p>
        <p>{task.priority}</p>
        <p>{task.status}</p>

        <button
            type="button"
            onClick={() => handleEdit(task)}
        >
            Edit
        </button>
    </div>
)}
            </div>
        ))}
    </div>
);
}
