const API_URL = 'http://localhost:3000/tasks';
let allTasks = []; // Global store for tasks
let currentFilter = 'all';

// FETCH: Get tasks and handle errors
const fetchTasks = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error();
        allTasks = await response.json();
        render();
    } catch (error) {
        document.getElementById('task-list').innerHTML = 
            `<div class="error-msg">⚠️ Backend Server is Offline</div>`;
    }
};

// ADD: New task
const addTask = async () => {
    const input = document.getElementById('task-input');
    const title = input.value.trim();
    if (!title) return;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
    });
    input.value = '';
    fetchTasks();
};

// UPDATE/DELETE
const toggleTask = async (id, currentStatus) => {
    const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
    await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
    });
    fetchTasks();
};

const deleteTask = async (id) => {
    if (!confirm("Remove this task?")) return;
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchTasks();
};

// RENDER: The master function that filters and searches
const render = () => {
    const container = document.getElementById('task-list');
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    // Filter tasks based on Status AND Search Term
    const filtered = allTasks.filter(t => {
        const matchesFilter = currentFilter === 'all' || t.status === currentFilter;
        const matchesSearch = t.title.toLowerCase().includes(searchTerm);
        return matchesFilter && matchesSearch;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<p class="empty-msg">No tasks found matching your criteria.</p>`;
        return;
    }

    container.innerHTML = filtered.map(task => `
        <div class="task-card ${task.status === 'completed' ? 'completed' : ''}">
            <div>
                <h3>${task.title}</h3>
                <small>${task.status}</small>
            </div>
            <div class="actions">
                <button class="btn-complete" onclick="toggleTask(${task.id}, '${task.status}')">
                    ${task.status === 'completed' ? 'Undo' : 'Done'}
                </button>
                <button class="btn-delete" onclick="deleteTask(${task.id})">Delete</button>
            </div>
        </div>
    `).join('');
};

// EVENT LISTENERS
document.getElementById('add-btn').addEventListener('click', addTask);

document.getElementById('search-input').addEventListener('input', render);

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        render();
    });
});

// Start the app
fetchTasks();