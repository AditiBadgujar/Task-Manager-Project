const API_URL = 'http://127.0.0.1:5000/api/tasks';
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');

taskForm.addEventListener('submit', async e => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const status = document.getElementById('status').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ title, description, status })
    });

    taskForm.reset();
    loadTasks();
});

async function loadTasks() {
    const res = await fetch(API_URL, { credentials: 'include' });
    const tasks = await res.json();
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = `task ${task.status === 'Completed' ? 'completed' : ''}`;
        div.innerHTML = `
            <div class="task-content">
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <p>Status: ${task.status}</p>
            </div>
            <div class="task-buttons">
                <button onclick="editTask(${task.id})"><i class="fas fa-edit"></i></button>
                <button onclick="deleteTask(${task.id})"><i class="fas fa-trash"></i></button>
            </div>
        `;
        taskList.appendChild(div);
    });
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE', credentials: 'include' });
    loadTasks();
}

async function editTask(id) {
    const title = prompt('Enter new title');
    const description = prompt('Enter new description');
    const status = prompt('Enter new status (Pending, In Progress, Completed)');
    if(title && description && status){
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({ title, description, status }),
            credentials: 'include'
        });
        loadTasks();
    }
}

loadTasks();
