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
        <input type="text" placeholder="Enter task" value={task} onChange={(e) => setTask(e.target.value) }/>
        <input type="text" placeholder="Enter subtask" value={subTask} onChange={(e) => setSubTask(e.target.value)}/>
        <input type="time" max="02:00" value={timer} onChange={(e) => setTimer(e.target.value)}/>
        <button onClick={addTask}> Add</button>
    </div>
  );
}

export default Creating;



//useReducer to manage the tasks, useEffect to localStorage, useRef to play the sound