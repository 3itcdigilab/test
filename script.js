// Get DOM elements
const taskInput = document.getElementById('taskInput');
const todoList = document.getElementById('todoList');
const doneList = document.getElementById('doneList');

// Add new task
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    const task = createTaskElement(taskText);
    todoList.appendChild(task);
    taskInput.value = '';
}

// Create task element
function createTaskElement(text) {
    const task = document.createElement('div');
    task.className = 'task';
    task.draggable = true;
    task.textContent = text;

    // Add event listeners for drag and drop
    task.addEventListener('dragstart', dragStart);
    task.addEventListener('dragend', dragEnd);

    return task;
}

// Drag and drop functions
function dragStart(e) {
    e.target.classList.add('dragging');
}

function dragEnd(e) {
    e.target.classList.remove('dragging');
}

function allowDrop(e) {
    e.preventDefault();
}

function drop(e) {
    e.preventDefault();
    const task = document.querySelector('.dragging');
    const list = e.target.closest('.tasks');
    if (list) {
        list.appendChild(task);
    }
}

// Add task when Enter key is pressed
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});