import { useRef } from "react";
import { FaCheckCircle } from "react-icons/fa";
import congratulation from "../sound/congratulation.mp3";

function Completed({ item, dispatch, lineIndex, onComplete}) {
  const audioRef = useRef(null);
  const isChecked = item.completedLines?.[lineIndex] || false;

  const completeTask = () => {
    dispatch({ type: "COMPLETE-TASK", payload: { taskId: item.id, lineIndex } });
    if (!isChecked) {
      audioRef.current.play();
      onComplete();
    }
  };

  return (
    <div>
      <audio ref={audioRef} src={congratulation} />
      <FaCheckCircle onClick={completeTask} className={isChecked ? "checked" : "not-checked"} />
    </div>
  );
}

export default Completed;