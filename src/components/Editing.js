import { FaEdit, FaExclamation, FaClock } from "react-icons/fa";

function Editing({ item, dispatch, setEditTask, setEditText }) {
  const startEdit = () => {
    setEditTask(item); setEditText(item.text);
  };

  return (
    <div className="editing-icons">
        <FaClock className="icon-timer" />
        <FaExclamation
            onClick={() => dispatch({ type: "IMPORTANT-TASK", payload: item.id })}
            style={{ cursor: "pointer" }}
        />
        <FaEdit onClick={startEdit} className="icon-edit"/>
    </div>
  );
}

export default Editing;