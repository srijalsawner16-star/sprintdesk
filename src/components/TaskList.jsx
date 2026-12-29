if (loading) return <p>Loading tasks...</p>;

if (error) return <p>{error}</p>;

if (tasks.length === 0) return <p>No tasks found.</p>;

return (
    <div>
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
