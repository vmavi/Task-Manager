document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const progressPercent = document.getElementById('progress-percent');
    const progressFill = document.getElementById('progress-fill');
    const remainingTasksList = document.getElementById('remaining-tasks');
    const completedTasksList = document.getElementById('completed-tasks');
    
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    function init() {
        renderTasks();
        updateProgress();
    }
    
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
    
    function deleteTask(id) {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
        updateProgress();
    }
    
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
    function renderTasks() {
        remainingTasksList.innerHTML = '';
        completedTasksList.innerHTML = '';
        
        const remaining = tasks.filter(task => !task.completed);
        const completed = tasks.filter(task => task.completed);
        
        if (remaining.length === 0) {
            remainingTasksList.innerHTML = '<li class="empty-state">No tasks to do. Add some tasks!</li>';
        } else {
            remaining.forEach(task => {
                const taskElement = createTaskElement(task);
                remainingTasksList.appendChild(taskElement);
            });
        }
        
        if (completed.length === 0) {
            completedTasksList.innerHTML = '<li class="empty-state">No tasks completed yet.</li>';
        } else {
            completed.forEach(task => {
                const taskElement = createTaskElement(task);
                completedTasksList.appendChild(taskElement);
            });
        }
    }
    
    function createTaskElement(task) {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'task-completed' : ''}`;
        
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
            <span class="task-text">${task.text}</span>
            <button class="delete-btn">Delete</button>
        `;
        
        li.querySelector('.task-checkbox').addEventListener('change', () => toggleTaskCompletion(task.id));
        li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));
        
        return li;
    }
    
    function updateProgress() {
        const totalTasks = tasks.length;
        const completedTasks = tasks.filter(task => task.completed).length;
        const percent = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
        
        progressPercent.textContent = `${percent}%`;
        progressFill.style.width = `${percent}%`;
    }
    
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    
    init();
});