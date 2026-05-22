import {FaEdit, FaExclamation} from "react-icons/fa";

function Editing({item, setEditTask, setEditText,}) {
    const startEdit = () => {setEditTask(item);
         setEditText(item.text);
        };
    
    return (
        <div>
            <FaExclamation />
            <FaEdit onClick={startEdit} />
        </div>
    );
}

export default Editing;