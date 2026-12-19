import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addTodo, listTodos, toggleTodo } from './todos.js';

test('adds and toggles a todo', () => {
  const t = addTodo('  buy milk ');
  assert.equal(t.title, 'buy milk');
  toggleTodo(t.id);
  assert.equal(listTodos()[0].done, true);
});
