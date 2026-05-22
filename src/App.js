import { useReducer, useEffect} from 'react';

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
      return state.map((task) => task.id === action.payload.id ? { ...task, text: action.payload.text,
        date: new Date().toLocaleDateString(),
      } : task);
      default: return state;
  }
};

function App() {
  const [tasks, dispatch] = useReducer(
    reducer, JSON.parse(localStorage.getItem("tasks")) || []
  );
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
   <div>
      <Creating dispatch={dispatch} />
      {tasks.map((item) => (
        <div key={item.id}>
          <h3>{item.text}</h3>
          <p>{item.subTask}</p>
          <p>{item.timer}</p>
          <p>{item.date}</p>
      <Completed item={item} dispatch={dispatch}/>
      <Editing item={item}  dispatch={dispatch}/>
      <Delete item={item} dispatch={dispatch}/>
        </div>
      ))}
   </div>
  );
}

export default App;
