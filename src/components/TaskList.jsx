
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

    // FETCH TASKS
    const fetchData = async () => {
        setError("");

        try {
            const response = await fetch(
                "http://localhost:3000/tasks"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch tasks");
            }

            const result = await response.json();
            setTasks(result);

        } catch (error) {
            console.error("Error fetching tasks:", error);
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // ADD TASK
    const handleTaskCreated = (newTask) => {
        setTasks((prevTasks) => [
            ...prevTasks,
            newTask
        ]);
    };

    // SEARCH AND FILTER TASKS
    const filteredTasks = tasks.filter((task) => {
        const matchesStatus =
            selectedStatus === "All" ||
            task.status === selectedStatus;

        const matchesSearch =
            task.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

        return matchesStatus && matchesSearch;
    });

    // EDIT TASK
    const handleEdit = (task) => {
        setEditingTask(task);

        setEditTitle(task.title);
        setEditAssignee(task.assignee);
        setEditPriority(task.priority);
        setEditStatus(task.status);
    };

    // SAVE UPDATED TASK
    const handleSave = async (taskId) => {
        try {
            const updatedTask = {
                title: editTitle,
                assignee: editAssignee,
                priority: editPriority,
                status: editStatus
            };

            const response = await fetch(
                `http://localhost:3000/tasks/${taskId}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedTask)
                }
            );

            if (!response.ok) {
                throw new Error("Failed to update task");
            }

            const savedTask = await response.json();

            setTasks((prevTasks) =>
                prevTasks.map((task) =>
                    task.id === savedTask.id
                        ? savedTask
                        : task
                )
            );

            setEditingTask(null);

        } catch (error) {
            console.error("Error updating task:", error);
            setError(error.message);
        }
    };

    // DELETE TASK
    const handleDelete = async (taskId) => {
        try {
            const confirmed = window.confirm(
                "Are you sure you want to delete this task?"
            );

            if (!confirmed) return;

            const response = await fetch(
                `http://localhost:3000/tasks/${taskId}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete task");
            }

            setTasks((prevTasks) =>
                prevTasks.filter(
                    (task) => task.id !== taskId
                )
            );

        } catch (error) {
            console.error("Error deleting task:", error);
            setError(error.message);
        }
    };

    // LOADING
    if (loading) {
        return <p>Loading tasks...</p>;
    }

    // ERROR
    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="taskList">

            <h2>Task Management</h2>

            {/* SEARCH */}
            <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) =>
                    setSearchTerm(e.target.value)
                }
            />

            {/* STATUS FILTER */}
            <div>
                <button
                    onClick={() => setSelectedStatus("All")}
                >
                    All
                </button>

                <button
                    onClick={() => setSelectedStatus("Backlog")}
                >
                    Backlog
                </button>

                <button
                    onClick={() => setSelectedStatus("In Progress")}
                >
                    In Progress
                </button>

                <button
                    onClick={() => setSelectedStatus("Code Review")}
                >
                    Code Review
                </button>

                <button
                    onClick={() => setSelectedStatus("Completed")}
                >
                    Completed
                </button>
            </div>

            {/* ADD TASK */}
            <AddTask
                onTaskCreated={handleTaskCreated}
            />

            <hr />

            {/* TASK LIST */}
            {filteredTasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                filteredTasks.map((task) => (

                    <div key={task.id} className="taskCard">

                        {editingTask?.id === task.id ? (

                            // EDIT FORM
                            <div>

                                <h3>Edit Task</h3>

                                <input
                                    type="text"
                                    value={editTitle}
                                    onChange={(e) =>
                                        setEditTitle(e.target.value)
                                    }
                                    placeholder="Task title"
                                />

                                <input
                                    type="text"
                                    value={editAssignee}
                                    onChange={(e) =>
                                        setEditAssignee(e.target.value)
                                    }
                                    placeholder="Assignee"
                                />

                                <select
                                    value={editPriority}
                                    onChange={(e) =>
                                        setEditPriority(e.target.value)
                                    }
                                >
                                    <option value="High">
                                        High
                                    </option>

                                    <option value="Medium">
                                        Medium
                                    </option>

                                    <option value="Low">
                                        Low
                                    </option>
                                </select>

                                <select
                                    value={editStatus}
                                    onChange={(e) =>
                                        setEditStatus(e.target.value)
                                    }
                                >
                                    <option value="Backlog">
                                        Backlog
                                    </option>

                                    <option value="In Progress">
                                        In Progress
                                    </option>

                                    <option value="Code Review">
                                        Code Review
                                    </option>

                                    <option value="Completed">
                                        Completed
                                    </option>
                                </select>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setEditingTask(null)
                                    }
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleSave(task.id)
                                    }
                                >
                                    Save
                                </button>

                            </div>

                        ) : (

                            // DISPLAY TASK
                            <div>

                                <h3>{task.title}</h3>

                                <p>
                                    Assignee: {task.assignee}
                                </p>

                                <p>
                                    Priority: {task.priority}
                                </p>

                                <p>
                                    Status: {task.status}
                                </p>

                                {/* EDIT BUTTON */}
                                <button
                                    type="button"
                                    onClick={() =>
                                        handleEdit(task)
                                    }
                                >
                                    Edit
                                </button>

                                {/* DELETE BUTTON */}
                                <button
                                    type="button"
                                    onClick={() =>
                                        handleDelete(task.id)
                                    }
                                >
                                    Delete
                                </button>

                            </div>
                        )}

                    </div>

                ))
            )}

        </div>
    );
}
