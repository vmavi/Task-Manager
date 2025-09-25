document.addEventListener('DOMContentLoaded', function() {
    // DOM elements
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const progressPercent = document.getElementById('progress-percent');
    const progressFill = document.getElementById('progress-fill');
    const remainingTasksList = document.getElementById('remaining-tasks');
    const completedTasksList = document.getElementById('completed-tasks');
    
    // Task data
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    // Initialize the app
    function init() {
        renderTasks();
        updateProgress();
    }
    
    // Add a new task
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;
        
        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };
        
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        updateProgress();
        
        taskInput.value = '';
        taskInput.focus();
    }
    
    // Toggle task completion
    function toggleTaskCompletion(id) {
        tasks = tasks.map(task => {
            if (task.id === id) {
                return {...task, completed: !task.completed};
            }
            return task;
        });
        
        saveTasks();
        renderTasks();
        updateProgress();
    }
    
    // Delete a task
    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
        updateProgress();
    }
    
    // Save tasks to localStorage
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    // Render tasks to the DOM
    function renderTasks() {
        // Clear the lists
        remainingTasksList.innerHTML = '';
        completedTasksList.innerHTML = '';
        
        // Filter tasks
        const remaining = tasks.filter(task => !task.completed);
        const completed = tasks.filter(task => task.completed);
        
        // Render remaining tasks
        if (remaining.length === 0) {
            remainingTasksList.innerHTML = '<li class="empty-state">No tasks to do. Add some tasks!</li>';
        } else {
            remaining.forEach(task => {
                const taskElement = createTaskElement(task);
                remainingTasksList.appendChild(taskElement);
            });
        }
        
        // Render completed tasks
        if (completed.length === 0) {
            completedTasksList.innerHTML = '<li class="empty-state">No tasks completed yet.</li>';
        } else {
            completed.forEach(task => {
                const taskElement = createTaskElement(task);
                completedTasksList.appendChild(taskElement);
            });
        }
    }
    
    // Create a task element
    function createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'task-completed' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span class="task-text">${task.text}</span>
            <button class="delete-btn">Delete</button>
        `;
        
        // Add event listeners
        li.querySelector('.task-checkbox').addEventListener('change', () => toggleTaskCompletion(task.id));
        li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));
        
        return li;
    }
    
    // Update progress bar
    function updateProgress() {
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(task => task.completed).length;
        const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
        
        progressPercent.textContent = `${percent}%`;
        progressFill.style.width = `${percent}%`;
    }
    
    // Event listeners
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    // Initialize the app
    init();
});