import { useReducer, useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import { FaTrash, FaEdit, FaCheckCircle, FaStar, FaClock, } from "react-icons/fa";
import celebrationSound from "../sound/celebration.mp3";
import { jsx } from "react/jsx-runtime";

const reducer = (state, action) => {
    switch (action.type) {
        case "ADD-TASK":
            return [...state, action.payload];
        case "DELETE-TASK":
            return state.filter((task) => task.id !== action.payload);
        case "COMPLETE-TASK":
            return state.map((task) =>
                task.id === action.payload ? {...task, completed: !task.completed, } : task);
        case "IMPORTANT-TASK":
            return state.map((task) =>
                task.id === action.payload ? {...task, important: !task.important,} : task);
        case "EDIT-TASK":
            return state.map((task) =>
                task.id === action.payload.id ? {...task, text: action.payload.text, date: new Date().toLocaleString(),}: task);
    default:
      return state;
    }
};

function Creating () {
    const [task, setTask] = useState('');
    const [subTask, setSubTask] = useState('');
    const [timer, setTimer] = useState('');
    const [showConfetti, setShowConfetti] = useState(false);
    const audioRef = useRef(null);

    const [tasks, dispatch] = useReducer (
        reducer, JSON.parse(localStorage.getItem("tasks")) || []
    );

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = () => {
        if (task === "") return;

        const newTask = {
            id: Date.now(),
            text: task,
            subTask: subTask,
            timer: timer,
            completed: false,
            important: false,
            date: new Date().toLocaleString()
        };
         dispatch ({
            type: "ADD-TASK",
            payload:newTask,
        });
        setTask("");
        setSubTask("");
        setTimer("");
    };

    const completeTask = (id) => {
        dispatch({ type: "COMPLETE-TASK", payload: id,});
        setShowConfetti(true);
        audioRef.current.play();

        setTimeout(() => {
        setShowConfetti(false);
        }, 3000);
    };

    return (
        <div className="create">
            {showConfetti && <Confetti/>}
            <audio ref={audioRef} src={celebrationSound}/>
            <input type="text" placeholder="Enter task here" value={task} onChange={(e) => setTask(e.target.value)}/>
            <input type="text" placeholder="Enter subtasks" value={subTask} onChange={(e) => setSubTask(e.target.value)}/>  
            <button onClick={addTask}> Task </button>
            {tasks.map((item) => (<div key={item.id}>
            <FaCheckCircle onClick={() => completeTask(item.id)}/>
            <input type="time"  max="02:00" value={timer} onChange={(e) => setTimer(e.target.value)}/>      
            <h2>Welcome to TO-DO APP</h2>
            <h3>A QUOTE</h3>
            <p>Action will destory your procrastination. Act now!</p>
        </div>
    );
}

export default Creating;



//useReducer to manage the tasks, useEffect to localStorage, useRef to play the sound