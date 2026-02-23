const STORAGE_KEY = 'todo-app-todos';

let todos = [];
let currentFilter = 'all'; // all | active | completed

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const todoCount = document.getElementById('todo-count');

function loadTodos() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    todos = stored ? JSON.parse(stored) : [];
  } catch {
    todos = [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (e) {
    // QuotaExceededError is the usual failure mode.
    console.warn('Failed to save todos to localStorage:', e);
    alert('保存失败：浏览器存储空间不足（localStorage 已满）。');
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function getVisibleTodos() {
  if (currentFilter === 'active') return todos.filter(t => !t.completed);
  if (currentFilter === 'completed') return todos.filter(t => t.completed);
  return todos;
}

function updateFilterUI() {
  filterButtons.forEach(btn => {
    const isActive = btn.dataset.filter === currentFilter;
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

function render() {
  todoList.innerHTML = '';

  const visible = getVisibleTodos();

  // Count shows total items (not filtered)
  todoCount.textContent = String(todos.length);

  if (todos.length === 0) {
    emptyState.textContent = 'No todos yet. Add one above!';
    emptyState.hidden = false;
    updateFilterUI();
    return;
  }

  if (visible.length === 0) {
    emptyState.textContent = 'No matching todos in this filter.';
    emptyState.hidden = false;
    updateFilterUI();
    return;
  }

  emptyState.hidden = true;
  updateFilterUI();

  visible.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', 'Mark as ' + (todo.completed ? 'incomplete' : 'complete'));
    checkbox.addEventListener('change', () => toggleTodo(todo.id));

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', 'Delete todo: ' + todo.text);
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

function addTodo(text) {
  const todo = {
    id: generateId(),
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };
  todos.unshift(todo);
  saveTodos();
  render();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  render();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    addTodo(text);
    input.value = '';
    input.focus();
  }
});

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter || 'all';
    render();
  });
});

loadTodos();
render();
