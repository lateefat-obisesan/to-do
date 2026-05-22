import { useState, useEffect } from "react";

function Creating({ dispatch, editTask, setEditTask, editText }) {
  const [task, setTask] = useState("");

  useEffect(() => {
    if (editTask) {setTask(editText);}
  }, [editTask, editText]);

  const addTask = () => {
    if (task === "")
      return;
    if (editTask) {
      dispatch({type: "EDIT-TASK", payload: {id: editTask.id,text: task,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",minute: "2-digit",
        }),
      },
      });
      setEditTask(null);
    } else {
      const newTask = {id: Date.now(),text: task.split("\n"),
        completed: false, important: false, showMenu: false, timer: "",
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit", minute: "2-digit",
        }),
      };
      dispatch({ type: "ADD-TASK", payload: newTask });
    }

    setTask(""); 
  }; 

  return (
    <div className="creating">
      <h1>Welcome to TO-DO APP</h1>
      <div className="input-box">
        <textarea placeholder="Enter task here..."
          value={task}  onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>
          {editTask ? "Update" : "Add"}
        </button>
      </div>
    </div>
  );
}

export default Creating;


//slice(0, 5) is not reliable.
//useReducer to manage the tasks, useEffect to localStorage, useRef to play the sound