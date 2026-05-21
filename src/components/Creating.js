import { useReducer, useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import { FaTrash, FaEdit, FaCheckCircle, FaStar, FaClock, } from "react-icons/fa";
import celebrationSound from "../sound/celebration.mp3";

const reducer = (state, action) => {
    switch (action.type) {
        case "ADD TASK":
            return [...state, action.payload];
        case "DELETE TASK":
            return state.filter((task) => task.id !== action.payload);
        case "COMPLETE TASK":
            return state.map((task) =>
                task.id === action.payload ? {...task, completed: !task.completed, } : task);
        case "IMPORTANT_TASK":
            return state.map((task) =>
                task.id === action.payload ? {...task, important: !task.important,} : task);
        case "EDIT_TASK":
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
    return (
        <div className="create">
            <h2>Welcome to TO-DO APP</h2>
            <h3>A QUOTE</h3>
            <p>Action will destory your procrastination. Act now!</p>
        </div>
    );
}

export default Creating;



//useReducer to manage the tasks, useEffect to localStorage, useRef to play the sound