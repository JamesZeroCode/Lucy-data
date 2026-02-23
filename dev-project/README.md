# Todo List MVP

A simple, accessible todo list app built with plain HTML, CSS, and vanilla JavaScript.

## Run Instructions

### Option 1: Open directly
Double-click `index.html` or open it in your browser.

### Option 2: Static server
```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve
```
Then visit `http://localhost:8000`

## Features

- Add new todos
- Toggle complete/incomplete
- Delete todos
- Persists to localStorage
- Keyboard accessible
- Screen reader friendly

## Data Structure

Todos are stored as:
```js
{
  id: string,
  text: string,
  completed: boolean,
  createdAt: string // ISO timestamp
}
```

Storage key: `todo-app-todos`
