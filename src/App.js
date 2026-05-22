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
      task.id ===action.payload ? { ...task, Completed: !task.Completed,} : task);
    case "EDIT-TASK": 
      return state.map((task) => task.id === action.payload.id ? { ...task, text: action.payload.text,
        date: new Date().toLocaleDateString(),
      } : task);
      default: return state;
  }
};

function App() {
  const [task, dispatch] = useReducer(
    reducer, JSON.parse(localStorage.getItem("tasks")) || []
  );

  return (
   <></>
  );
}

export default App;
