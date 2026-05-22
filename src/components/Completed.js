import { useState, useRef } from "react";
import Confetti from "react-confetti";
import { FaCheckCircle } from "react-icons/fa";
import celebrationSound from "../sound/celebration.mp3";

function Completed({
  item,
  dispatch,
}) {
    const [showConfetti, setShowConfetti] = useState(false);
    const audioRef = useRef(null);
    const completeTask = () => {dispatch({type: "COMPLETE-TASK", payload: item.id,});
    setShowConfetti(true);
    audioRef.current.play();
    setTimeout(() => { setShowConfetti(false); }, 3000);
    };
  return (
    <div>
        {showConfetti && <Confetti />}
        <audio ref={audioRef} src={celebrationSound}/>
        <FaCheckCircle onClick={completeTask}/>
        {item.completed && (<h2>Congratulations!</h2> )}
    </div>
  );
}

export default Completed;