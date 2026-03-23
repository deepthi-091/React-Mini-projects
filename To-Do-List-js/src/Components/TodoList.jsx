import React , { useState, useEffect} from "react";
import "../Styles/TodoList.css"
function ToDoList(){
    const [tasks,settasks] =useState(()=>{
        const savedtasks = localStorage.getItem("tasks");
        return savedtasks ? JSON.parse(savedtasks) : [];
    });
    
    const [newTask,setNewTask] = useState("");
    const [filter,setFilter] = useState("all");
    const [editIndex,setEditIndex] = useState(null);
    const [editText,setEditText] = useState("");

    const handleAddTask = ()=>{
        if(newTask.trim() !== ""){
           const updatedtasks=[...tasks,{text:newTask,completed:false}];
            settasks(updatedtasks);
            setNewTask("");
            localStorage.setItem("tasks",JSON.stringify(updatedtasks))
        }
    };
    
    const handleDeletetask = (index) => {
        const updatedtasks=tasks.filter((_,i)=> i!==index);
        settasks(updatedtasks);
        localStorage.setItem("tasks",JSON.stringify(updatedtasks));
    }
    useEffect(()=>{
        localStorage.setItem("tasks",JSON.stringify(tasks));
    },[tasks]);

    const handleEdit=(index)=>{
        setEditIndex(index);
        setEditText(tasks[index].text);
    };

    const handleSave=(index)=>{
       const updatedtasks=[...tasks];
        updatedtasks[index].text = editText;
        settasks(updatedtasks);
        setEditIndex(null);
        setEditText("");
        localStorage.setItem("tasks",JSON.stringify(updatedtasks));

    }
    const toggleComplete=(index)=>{
        const updatedtasks=[...tasks];
        updatedtasks[index].completed = !updatedtasks[index].completed;
        settasks(updatedtasks);
        localStorage.setItem("tasks",JSON.stringify(updatedtasks));
    }
    const filteredtasks=tasks.filter(task => {
        if(filter === "completed") return task.completed;
        if(filter === "pending") return !task.completed;
        return true;
    });

    return(
        <div className="to-do-container">
            <div className="inputbox">
                <input type="text" value={newTask} onChange={(e)=>setNewTask(e.target.value)} placeholder="Enter new Task"/>
                <button onClick={handleAddTask}>Add</button>
            </div>
            <div className="filters">
                <button onClick={()=> setFilter("all")}>All</button>
                <button onClick={()=> setFilter("completed")}>Completed</button>
                <button onClick={()=> setFilter("pending")}>pending</button>
            </div>
            <ul>
                {filteredtasks.map((task,index)=>
                    <li key={index} className={task.completed ? "completed" : ""}>
                        {editIndex === index ? (
                            <>
                                <input type="text" value={editText} onChange={(e)=>
                                    setEditText(e.target.value)
                                }></input>
                                <button onClick={()=>{handleSave(index)}}>save</button>
                            </>
                        ):(
                            <>
                                <input type="checkbox" checked={task.completed} onChange={()=> toggleComplete(index)}></input>
                                {task.text}
                                <div>
                                    <button onClick={()=>handleEdit(index)}>Edit</button>
                                    <button onClick={()=>handleDeletetask(index)}>Delete</button>
                                </div>
                            
                            </>
                        )}
                    </li>
                )}
            </ul>

        </div>
    )

}
export default ToDoList;