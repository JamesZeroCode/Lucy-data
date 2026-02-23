# Todo List (Web) — MVP + Filters

A simple, accessible todo list app built with plain HTML/CSS/vanilla JS.

## Run

### Option 1: Open directly
Open `index.html` in your browser.

### Option 2: Static server
```bash
# Python 3
python -m http.server 8000
```
Then visit: http://localhost:8000

## Features

- Add todo
- Toggle complete/incomplete
- Delete todo
- Filter: All / Active / Completed
- Persists to `localStorage`

## Data

Stored under localStorage key: `todo-app-todos`

```js
{ id: string, text: string, completed: boolean, createdAt: string }
```
