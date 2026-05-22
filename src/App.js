import { useReducer, useEffect, useState} from 'react';

import { FaChevronDown } from "react-icons/fa";

import Creating from './components/Creating';
import Completed from './components/Completed';
import Delete from './components/Delete';
import Editing from './components/Editing';

const reducer = (state, action) => {
  switch(action.type) {
    case "ADD-TASK": 
      return [...state, action.payload];
    case "DELETE-TASK":
      return state.filter((task) => task.id !== action.payload);
    case "COMPLETE-TASK" :
      return state.map((task) =>
      task.id ===action.payload ? { ...task, completed: !task.completed,} : task);
    case "EDIT-TASK": 
      return state.map((task) => task.id === action.payload.id 
        ? {...task,
            text: action.payload.text,
            date: action.payload.date,
            time: action.payload.time
          } : task );
    case "IMPORTANT-TASK":
      return state.map((task) => task.id === action.payload ? {...task,
          important: !task.important}: task);
    case "SHOW-MENU":
      return state.map((task) => task.id === action.payload ? {...task,
        showMenu: !task.showMenu }: task);
    default: 
      return state;
  }
};

function App() {
  const [tasks, dispatch] = useReducer(
    reducer, JSON.parse(localStorage.getItem("tasks")) || []
  );
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [editTask, setEditTask] = useState(null);
  const [editText, setEditText] = useState("");

  return (
    <div className="app">
    <div className="quote-section">
      <h2>Quote</h2>
      <p>Action destroys procrastination. Act now.</p>
    </div>
    <div className="main-section">
      <Creating dispatch={dispatch} editTask={editTask} setEditTask={setEditTask}
        editText={editText} setEditText={setEditText}/>
      <div className="task-container">
        {tasks.map((item) => (<div className={item.completed ? "task completed-task"
          : "task" }key={item.id} >
        <div className="task-top">
          <Completed item={item} dispatch={dispatch}/>
         <div>{item.text.map((task, index) => (
            <p key={index}>○ {task}</p> 
          ))}
          <p>{item.time}</p>
          </div>
          </div>
          <div className="task-bottom">
            <p>{item.date}</p>
            <div className="icons">
              <FaChevronDown onClick={() => dispatch({type: "SHOW-MENU", payload: item.id})
               }/>
              {item.showMenu && (<div className="dropdown">
              <Editing item={item} dispatch={dispatch} setEditTask={setEditTask}
                setEditText={setEditText}/>
              <Delete item={item} dispatch={dispatch}/>
              </div>)}
              </div>
          </div>
          {item.important && (
            <h3>❗</h3>
          )}
        </div>
      ))}
    </div>
    </div>
  </div>
  );
}

export default App;
