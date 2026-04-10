const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/todos.json');

class Todo {
  constructor(id, text, completed = false) {
    this.id = id;
    this.text = text;
    this.completed = completed;
  }

  static getAll() {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  }

  static saveAll(todos) {
    fs.writeFileSync(dataPath, JSON.stringify(todos, null, 2));
  }

  static findById(id) {
    const todos = this.getAll();
    return todos.find(todo => todo.id === id);
  }

  static create(text) {
    const todos = this.getAll();
    const id = Date.now().toString();
    const newTodo = new Todo(id, text);
    todos.push(newTodo);
    this.saveAll(todos);
    return newTodo;
  }

  static update(id, updates) {
    const todos = this.getAll();
    const index = todos.findIndex(todo => todo.id === id);
    if (index !== -1) {
      todos[index] = { ...todos[index], ...updates };
      this.saveAll(todos);
      return todos[index];
    }
    return null;
  }

  static delete(id) {
    const todos = this.getAll();
    const filtered = todos.filter(todo => todo.id !== id);
    this.saveAll(filtered);
    return filtered.length < todos.length;
  }
}

module.exports = Todo;