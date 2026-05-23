import { FaTrash } from "react-icons/fa";

function Delete({
  item, dispatch, }) {
        return (
        <FaTrash onClick={() => dispatch({type: "DELETE-TASK", payload: item.id })} className="icon-delete" />
    );
}

export default Delete;