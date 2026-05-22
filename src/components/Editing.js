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
        {editing ? ( <div> <input value={newText} onChange={(e) => setNewText(e.target.value) }/>
        <button onClick={saveEdit}> Save</button>
        </div> 
        ) : (
        <FaEdit onClick={() => setEditing(true)}/>
        )}
    </div>
  );
}

export default Editing;