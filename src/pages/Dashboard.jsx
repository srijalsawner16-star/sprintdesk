
import Header from "../components/Header";
import MetricCard from "../components/MetricCard";
import Sidebar from "../components/Sidebar";
import TaskList from "../components/TaskList";
export default function Dashboard() {
    const metrics = [
        {
            id: 1,
            title: "Total Tasks",
            value: 24,
            description: "All assigned tasks"
        },
        {
            id: 2,
            title: "In Progress",
            value: 8,
            description: "Tasks currently being worked on"
        },
        {
            id: 3,
            title: "Completed",
            value: 16,
            description: "Successfully completed tasks"
        }
    ];

    return (
        <div className="dashboard-layout">
            <div className="dashboard-sidebar">
                <Sidebar />
            </div>

            <main className="dashboard-content">
                <Header />

                <div className="metrics-grid">
                    {metrics.map((metric) => (
                        <MetricCard
                            key={metric.id}
                            title={metric.title}
                            value={metric.value}
                            description={metric.description}
                        />
                    ))}
                    <TaskList />
                </div>
            </main>
        </div>
    );
}
