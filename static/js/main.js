let currentDate = new Date();
const taskList = document.getElementById('task-list');
const efficiencyPercent = document.getElementById('efficiency-percent');
const efficiencySummary = document.getElementById('efficiency-summary');
const headerDate = document.getElementById('header-date');
const currentDisplayDate = document.getElementById('current-display-date');
const taskCountText = document.getElementById('task-count');
const taskModal = document.getElementById('task-modal');
const taskForm = document.getElementById('task-form');
const progressCircle = document.querySelector('.progress-ring__circle');
const radius = progressCircle.r.baseVal.value;
const circumference = radius * 2 * Math.PI;

progressCircle.style.strokeDasharray = `${circumference} ${circumference}`;
progressCircle.style.strokeDashoffset = circumference;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    feather.replace();
});

// Event Listeners
document.getElementById('prev-date').addEventListener('click', () => {
    currentDate.setDate(currentDate.getDate() - 1);
    updateUI();
});

document.getElementById('next-date').addEventListener('click', () => {
    currentDate.setDate(currentDate.getDate() + 1);
    updateUI();
});

document.getElementById('open-modal').addEventListener('click', () => {
    openModal();
});

document.querySelector('.close-modal').addEventListener('click', closeModal);

taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const taskId = document.getElementById('task-id').value;
    const title = document.getElementById('task-input').value;
    const date = document.getElementById('task-date').value;

    const taskData = { title, date };
    
    if (taskId) {
        await fetch(`/api/tasks/${taskId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskData)
        });
    } else {
        await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(taskData)
        });
    }

    closeModal();
    updateUI();
});

// Helper Functions
function formatDate(date) {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
}

async function updateUI() {
    const dateStr = formatDate(currentDate);
    const todayStr = formatDate(new Date());
    
    currentDisplayDate.textContent = dateStr === todayStr ? 'Today' : dateStr;
    headerDate.textContent = dateStr;
    
    const response = await fetch(`/api/tasks?date=${dateStr}`);
    const tasks = await response.json();
    
    renderTasks(tasks);
    updateEfficiency(tasks);
    feather.replace();
}

function renderTasks(tasks) {
    taskList.innerHTML = '';
    taskCountText.textContent = `${tasks.length} tasks`;

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <i data-feather="clipboard"></i>
                <p>No tasks for this day. Relax or add a new one!</p>
            </div>`;
        return;
    }

    tasks.forEach(task => {
        const card = document.createElement('div');
        card.className = `task-card ${task.completed ? 'completed' : ''}`;
        card.innerHTML = `
            <label class="checkbox-container">
                <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${task.id}, this.checked)">
                <span class="checkmark"></span>
            </label>
            <div class="task-info">
                <h4 class="task-title">${task.title}</h4>
            </div>
            <div class="task-actions">
                <button class="btn-icon btn-edit" onclick="editTask(${task.id}, '${task.title}', '${task.date}')">
                    <i data-feather="edit-2"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteTask(${task.id})">
                    <i data-feather="trash-2"></i>
                </button>
            </div>
        `;
        taskList.appendChild(card);
    });
}

async function toggleTask(id, completed) {
    await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed })
    });
    updateUI();
}

async function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
        updateUI();
    }
}

function editTask(id, title, date) {
    openModal(true);
    document.getElementById('task-id').value = id;
    document.getElementById('task-input').value = title;
    document.getElementById('task-date').value = date;
    document.getElementById('modal-title').textContent = 'Edit Task';
}

function openModal(isEdit = false) {
    taskModal.style.display = 'flex';
    if (!isEdit) {
        taskForm.reset();
        document.getElementById('task-id').value = '';
        document.getElementById('task-date').value = formatDate(currentDate);
        document.getElementById('modal-title').textContent = 'New Task';
    }
}

function closeModal() {
    taskModal.style.display = 'none';
}

function updateEfficiency(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    efficiencyPercent.textContent = `${percent}%`;
    setProgress(percent);

    if (total === 0) {
        efficiencySummary.textContent = "Start your day!";
    } else if (percent === 100) {
        efficiencySummary.textContent = "Incredible! 100% done.";
    } else if (percent > 50) {
        efficiencySummary.textContent = "You're crushing it!";
    } else {
        efficiencySummary.textContent = "Keep going, you can do it!";
    }
}

function setProgress(percent) {
    const offset = circumference - (percent / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target == taskModal) {
        closeModal();
    }
}
