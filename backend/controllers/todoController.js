const Todo = require('../models/Todo');

exports.getTodos = (req, res) => {
  try {
    const todos = Todo.getAll();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

exports.createTodo = (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }
    const newTodo = Todo.create(text);
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
};

exports.updateTodo = (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const updatedTodo = Todo.update(id, updates);
    if (updatedTodo) {
      res.json(updatedTodo);
    } else {
      res.status(404).json({ error: 'Todo not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

exports.deleteTodo = (req, res) => {
  try {
    const { id } = req.params;
    const deleted = Todo.delete(id);
    if (deleted) {
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Todo not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
};