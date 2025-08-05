class TaskManager {
    constructor() {
        this.tasks = [];
        this.taskIdCounter = 0;
        this.initializeElements();
        this.bindEvents();
        this.updateUI();
    }

    initializeElements() {
        this.taskInputField = document.getElementById('taskInputField');
        this.addTaskButton = document.getElementById('addTaskButton');
        this.taskListContainer = document.getElementById('taskListContainer');
        this.totalTaskCount = document.getElementById('totalTaskCount');
        this.completedTaskCount = document.getElementById('completedTaskCount');
        this.remainingTaskCount = document.getElementById('remainingTaskCount');
    }

    bindEvents() {
        this.addTaskButton.addEventListener('click', () => this.addTask());
        this.taskInputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });
        this.taskInputField.focus();
    }

    addTask() {
        const taskText = this.taskInputField.value.trim();
        if (taskText === '') {
            this.showInputError();
            return;
        }

        const newTask = {
            id: ++this.taskIdCounter,
            text: taskText,
            completed: false,
            createdAt: new Date()
        };

        this.tasks.push(newTask);
        this.taskInputField.value = '';
        this.updateUI();
        this.showSuccessAnimation();
    }

    showInputError() {
        this.taskInputField.style.borderColor = '#ff4757';
        this.taskInputField.placeholder = 'Please enter a task!';
        setTimeout(() => {
            this.taskInputField.style.borderColor = '#e1e8ed';
            this.taskInputField.placeholder = 'Enter a new task...';
        }, 2000);
    }

    showSuccessAnimation() {
        this.addTaskButton.style.background = '#2ed573';
        this.addTaskButton.textContent = 'Added!';
        setTimeout(() => {
            this.addTaskButton.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
            this.addTaskButton.textContent = 'Add Task';
        }, 1000);
    }

    toggleTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.updateUI();
        }
    }

    deleteTask(taskId) {
        const taskIndex = this.tasks.findIndex(t => t.id === taskId);
        if (taskIndex > -1) {
            const taskElement = document.querySelector(`[data-task-id="${taskId}"]`);
            if (taskElement) {
                taskElement.style.animation = 'fadeOut 0.3s ease-out';
                setTimeout(() => {
                    this.tasks.splice(taskIndex, 1);
                    this.updateUI();
                }, 300);
            }
        }
    }

    updateUI() {
        this.renderTasks();
        this.updateStats();
    }

    renderTasks() {
        if (this.tasks.length === 0) {
            this.taskListContainer.innerHTML = `
                <div class="emptyTaskState">
                    No tasks yet. Add one above to get started!
                </div>
            `;
            return;
        }

        this.taskListContainer.innerHTML = this.tasks
            .map(task => this.createTaskHTML(task))
            .join('');
        this.bindTaskEvents();
    }

    createTaskHTML(task) {
        return `
            <li class="taskItem ${task.completed ? 'taskCompleted' : ''}" data-task-id="${task.id}">
                <input type="checkbox" class="taskCheckbox" ${task.completed ? 'checked' : ''}>
                <span class="taskDescription">${this.escapeHtml(task.text)}</span>
                <button class="deleteTaskButton">Delete</button>
            </li>
        `;
    }

    bindTaskEvents() {
        document.querySelectorAll('.taskCheckbox').forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const taskId = parseInt(e.target.closest('.taskItem').dataset.taskId);
                this.toggleTask(taskId);
            });
        });

        document.querySelectorAll('.deleteTaskButton').forEach(deleteBtn => {
            deleteBtn.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.closest('.taskItem').dataset.taskId);
                this.deleteTask(taskId);
            });
        });
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const remaining = total - completed;

        this.totalTaskCount.textContent = total;
        this.completedTaskCount.textContent = completed;
        this.remainingTaskCount.textContent = remaining;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-20px);
        }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});