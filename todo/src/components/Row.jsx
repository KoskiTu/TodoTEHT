export default function Row({ task, onDelete }) {
    return (
        <li>
        {task.description}
        <button className= 'delete-button' onClick={() => onDelete(task.id)}>
            delete
        </button>
        </li>
    )
}
<ul>
    {
        TaskSignal.map(task => (
            <Row task={task} key={task.id} onDelete={deleteTask} />
        ))
    }
</ul>