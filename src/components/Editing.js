import { useState } from "react";
import { FaEdit,  FaExclamation } from "react-icons/fa";

function Editing({
  item,dispatch,
}) {

  const [editing, setEditing] = useState(false);

  const [newText, setNewText] = useState(item.text);

  const saveEdit = () => { dispatch({type: "EDIT-TASK", payload: { id: item.id, text: newText,}, });
    setEditing(false);
  };

  return (
    <div>
        <FaExclamation onClick={() => dispatch({ type: "IMPORTANT-TASK", payload: item.id })
        }/>
        {editing ? ( <div> <textarea value={newText} onChange={(e) => setNewText(e.target.value) }/>
        <button onClick={saveEdit}> Update</button>
        </div> 
        ) : (
        <FaEdit onClick={() => setEditing(true)}/>
        )}
    </div>
  );
}

export default Editing;