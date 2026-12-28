export default function MetricCard({title, value, description}) {

    return (
        <div>
            <h3>{title}</h3>
            <h2>{value}</h2>
            <p>{description}</p>
        </div>
    )

}
