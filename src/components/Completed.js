import { useState, useRef } from "react";
import Confetti from "react-confetti";
import { FaCheckCircle } from "react-icons/fa";
import congratulation from "../sound/congratulation.mp3";

function Completed({ item, dispatch, lineIndex }) {
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);

  const isChecked = item.completedLines?.[lineIndex] || false;

  const completeTask = () => {
    dispatch({ type: "COMPLETE-TASK", payload: { taskId: item.id, lineIndex } });
    if (!isChecked) {
      setShowConfetti(true);
      audioRef.current.play();
      setTimeout(() => setShowConfetti(false), 9000);
    }
  };

  return (
    <div>
      {showConfetti && <Confetti />}
      {showConfetti && <div className="congrats-message">CONGRATULATIONS!</div>}
      <audio ref={audioRef} src={congratulation} />
      <FaCheckCircle onClick={completeTask} className={isChecked ? "checked" : "not-checked"} />
    </div>
  );
}

export default Completed;