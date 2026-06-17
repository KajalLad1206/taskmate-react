export const ShowTask = ({tasklist, setTasklist, task, setTask }) => {

const handleEdit = (id) => {
    const selectedTask = tasklist.find(val => val.id === id )
    setTask(selectedTask)
    
}
const handleDelete = (id) => {   
    const updatedTaskList = tasklist.filter(val => val.id !== id)    
    setTasklist(updatedTaskList)
}

  return (
    <section className="showTask">
        <div className="head">
            <div>
                <span className="title">Todo</span>
                <span className="count">{tasklist.length}</span>
            </div>
            <button className="clearAll" onClick={() => setTasklist([])}>Clear All</button>
        </div>
        <ul>
            { tasklist.map((val) => (
                <li key = {val.id} >
                    <p>
                        <span className="name">{val.name}</span>
                        <span className="time" >{val.time}</span>
                    </p>
                    <i onClick={ () =>handleEdit(val.id) } className="bi bi-pencil-square"></i>
                    <i onClick={ () =>handleDelete(val.id) } className="bi bi-trash"></i>
                </li>
            )) }            
        </ul>
    </section>
  )
}
