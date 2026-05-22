import { useState } from "react";

function Creating({ dispatch }) {
    const [task, setTask] = useState("");
    const [subTask, setSubTask] = useState("");
    const [timer, setTimer] = useState("");
    const addTask = () => { if (task === "") return;
    const newTask = { id: Date.now(), text: task, subTask: subTask, timer: timer, completed: false, date: new Date().toLocaleString()};

    dispatch({ type: "ADD-TASK", payload: newTask,});
    
    setTask("");
    setSubTask("");
    setTimer("");
    };

  return (
    <div className="creating">
        <h1>Welcome to TO-DO APP</h1>
        <input type="text" placeholder="Enter task here..." value={task} onChange={(e) => setTask(e.target.value) }/>
        <button onClick={addTask}> Add</button>
    </div>
  );
}

export default Creating;



//useReducer to manage the tasks, useEffect to localStorage, useRef to play the sound