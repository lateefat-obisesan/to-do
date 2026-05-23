# React To-Do Application

A TO-DO application built with React. This project replaces state hooks with a powerful central **useReducer** engine, persists data seamlessly via **localStorage**, and features an interactive user experience with sound effects and confetti celebrations.

##  Features
*   **Centralized State (`useReducer`)**: Implements a clean reducer pattern to handle complex task states seamlessly.
*   **Persistent Storage**: Automatic data persistence using `localStorage` to keep tasks safe across page reloads.
*   **Modular Component Architecture**: Clean separation of concerns with isolated component files.
*   **Rich Interactive Experience**:
    * **Confetti Blast**: Triggered dynamically on task completion.
    * **Audio Feedback**: Plays a congratulatory audio track upon checking off items.
    * **Priority Engine**: Mark critical tasks as "Important" with instant visual styling.
*   **Line-by-Line Task Tracking**: Supports multi-line inputs, allowing you to check off individual lines within a single task block.
*   **Inline Editing**: Keeps tasks in their original position while updating their time and date tags on modification.

### Technologies Used
* React
* JavaScript
* CSS3
* React Icons
* React Confetti

### How to Use
* Enter your tasks into the input box (press enter for multi-line lists)
* Click the Add button to create the task card
* Click the menu icon on any task card to edit or delete it
* Toggle the exclamation icon to mark a task as high-priority
* Click the check circle icon next to any line to mark it complete

### Concepts Demonstrated
* useReducer Hooks for state routing
* useEffect Hooks for automated data persistence
* useRef Hooks for direct media asset control
* Conditional layout rendering
* Event payload broadcasting
* Array mapping and sub-object updating
* Component communication via prop forwarding

### Author
* Lateefat Obisesan

### Live Demo
Click [**here**](https://lateefat-obisesan.github.io/to-do/) to view the application live