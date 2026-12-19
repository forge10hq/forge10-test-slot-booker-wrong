// Farah Qureshi
const todos = [];
let nextId = 1;

export function addTodo(title) {
  const todo = { id: nextId++, title: title.trim(), done: false, createdAt: new Date().toISOString() };
  todos.push(todo);
  return todo;
}

export function listTodos() {
  return [...todos].sort((a, b) => Number(a.done) - Number(b.done));
}

export function toggleTodo(id) {
  const t = todos.find((x) => x.id === id);
  if (!t) return null;
  t.done = !t.done;
  return t;
}
