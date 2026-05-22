import { FaEdit, FaExclamation } from "react-icons/fa";

function Editing({ item, dispatch, setEditTask, setEditText }) {
  const startEdit = () => {
    setEditTask(item); setEditText(item.text);
  };

  return (
    <div>
      <FaExclamation
        onClick={() => dispatch({ type: "IMPORTANT-TASK", payload: item.id })}
        style={{ cursor: "pointer", color: item.important ? "green" : "gray" }}
      />
      <FaEdit onClick={startEdit} style={{ cursor: "pointer" }} />
    </div>
  );
}

export default Editing;