import { useReducer, useEffect} from 'react';

import Creating from './components/Creating';
import Completed from './components/Completed';
import Delete from './components/Delete';
import Editing from './components/Editing';

const reducer = (state, action) => {
  switch(action.type) {
    case "ADD-TASK": 
    return [...state, action.payload];
  }
}

function App() {
  return (
   <></>
  );
}

export default App;
