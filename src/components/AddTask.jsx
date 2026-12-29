import { useState } from "react";

export default function AddTask({onTaskCreated}) {

    const [title, setTitle] = useState('')
    const [assignee, setAssignee] = useState("");
    const [priority, setPriority] = useState("Medium");
    const [status, setStatus] = useState("Backlog")

    const handleSubmit = async (e) => {
    e.preventDefault();

    const newTask = {
        title,
        assignee,
        priority,
        status
    };
    if (!title.trim() || !assignee.trim()) {
    alert("Please enter both task title and assignee.");
    return;
}

    try{

        const response = await fetch("http://localhost:3000/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newTask)
        })

        if(!response.ok) {
            throw new Error("Failed")
        }
        const savedTask = await response.json();
        console.log("Task created", savedTask)
        onTaskCreated(savedTask);
        setTitle("");
setAssignee("");
setPriority("Medium");
setStatus("Backlog");
    }

    catch(error) {
        console.log(error)
    }
};
    return (
        <form onSubmit={handleSubmit}>
            <label>Task Title</label>
            <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
            />

            <label>Assignee</label>
            <input
                type="text"
                placeholder="Enter assignee name"
                value={assignee}
                onChange={(e)=>setAssignee(e.target.value)}
            />

            <label>Priority</label>
            <select
                value={priority}
                onChange={(e)=>setPriority(e.target.value)}

            >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>

            <label>Status</label>
            <select
             value={status}
             onChange={(e)=>setStatus(e.target.value)}

            >
                <option value="Backlog">Backlog</option>
                <option value="In Progress">In Progress</option>
                <option value="Code Review">Code Review</option>
                <option value="Completed">Completed</option>
            </select>

            <button type="submit">Add Task</button>
        </form>
    );
}
