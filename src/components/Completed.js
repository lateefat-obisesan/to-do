import { useState, useRef } from "react";
import Confetti from "react-confetti";
import { FaCheckCircle } from "react-icons/fa";
import congratulation from "../sound/congratulation.mp3";

function Completed({
  item,
  dispatch,
}) {
    const [showConfetti, setShowConfetti] = useState(false);
    const audioRef = useRef(null);
    const completeTask = () => {dispatch({type: "COMPLETE-TASK", payload: item.id,});
    setShowConfetti(true);
    audioRef.current.play();
    setTimeout(() => { setShowConfetti(false); }, 9000);
    };
  return (
    <div>
        {showConfetti && <Confetti />}
        <audio ref={audioRef} src={congratulation}/>
        <FaCheckCircle onClick={completeTask}  style={{
          color: item.completed ? "green" : "gray", cursor: "pointer",
          fontSize: "20px",
        }}
      />
       {item.completed && (<div className="congrats-message">
          CONGRATULATIONS! 
        </div>
        )}
    </div>
  );
}

export default Completed;