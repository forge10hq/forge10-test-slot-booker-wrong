import { createServer } from 'node:http';
import { addTodo, listTodos, toggleTodo } from './todos.js';

createServer(async (req, res) => {
  res.setHeader('content-type', 'application/json');
  if (req.method === 'GET' && req.url === '/todos') return res.end(JSON.stringify(listTodos()));
  if (req.method === 'POST' && req.url === '/todos') {
    let body = '';
    for await (const c of req) body += c;
    const { title } = JSON.parse(body || '{}');
    if (!title) { res.statusCode = 400; return res.end(JSON.stringify({ error: 'title required' })); }
    return res.end(JSON.stringify(addTodo(title)));
  }
  const m = req.url.match(/^\/todos\/(\d+)\/toggle$/);
  if (req.method === 'POST' && m) return res.end(JSON.stringify(toggleTodo(Number(m[1])) ?? { error: 'not found' }));
  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'not found' }));
}).listen(3000, () => console.log('Todo API on :3000'));
