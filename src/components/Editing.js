import { FaEdit, FaExclamation} from "react-icons/fa";

function Editing({ item, dispatch, setEditTask, setEditText }) {
  const startEdit = () => {
    setEditTask(item); setEditText(item.text);
  };

  return (
    <div className="editing-icons">
        <FaExclamation
            onClick={() => dispatch({ type: "IMPORTANT-TASK", payload: item.id })}
            className={item.important ? "icon-important-active" : "icon-important"}

        />
        <FaEdit onClick={startEdit} className="icon-edit"/>
    </div>
  );
}

export default Editing;