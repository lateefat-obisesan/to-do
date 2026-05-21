import { useReducer, useState, useEffect, useRef } from "react";

import Confetti from "react-confetti";
import { FaTrash, FaEdit, FaCheckCircle, FaStar, FaClock, } from "react-icons/fa";

import celebrationSound from "../sound/celebration.mp3";

function Creating () {
    return (
        <div className="create">
            <h2>Welcome to TO-DO APP</h2>
            <h3>A QUOTE</h3>
            <p>Action will destory your procrastination. Act now!</p>
        </div>
    );
}

export default Creating;



