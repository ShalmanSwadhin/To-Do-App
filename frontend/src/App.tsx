import { useState, useEffect } from 'react';
import axios from 'axios';
import Confetti from 'react-confetti';
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes, FaListUl } from 'react-icons/fa';
import './App.css';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const API_BASE_URL = 'http://localhost:5000/api/todos';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const addTodo = async () => {
    if (newTodo.trim() === '') return;
    try {
      const response = await axios.post(API_BASE_URL, { text: newTodo });
      setTodos([...todos, response.data]);
      setNewTodo('');
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const toggleTodo = async (id: string) => {
    try {
      const todo = todos.find(t => t.id === id);
      if (!todo) return;
      const wasCompleted = todo.completed;
      const response = await axios.put(`${API_BASE_URL}/${id}`, { completed: !todo.completed });
      setTodos(todos.map(t => t.id === id ? response.data : t));
      if (!wasCompleted && response.data.completed) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      await axios.delete(`${API_BASE_URL}/${id}`);
      setTodos(todos.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const startEdit = (id: string, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = async () => {
    if (!editingId || editText.trim() === '') return;
    try {
      const response = await axios.put(`${API_BASE_URL}/${editingId}`, { text: editText });
      setTodos(todos.map(t => t.id === editingId ? response.data : t));
      setEditingId(null);
      setEditText('');
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="app">
      {showConfetti && <Confetti />}
      <div className="container">
        <header className="header">
          <div className="header-content">
            <FaListUl className="header-icon" />
            <h1>My Tasks</h1>
          </div>
          <div className="stats">
            {completedCount} of {totalCount} tasks completed
          </div>
        </header>

        <div className="add-section">
          <div className="add-input-container">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a task"
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              className="add-input"
            />
            <button onClick={addTodo} className="add-button" disabled={!newTodo.trim()}>
              <FaPlus />
            </button>
          </div>
        </div>

        <div className="tasks-section">
          {todos.length === 0 ? (
            <div className="empty-state">
              <FaListUl className="empty-icon" />
              <h3>No tasks yet</h3>
              <p>Add a task above to get started</p>
            </div>
          ) : (
            <div className="tasks-list">
              {todos.map(todo => (
                <div key={todo.id} className={`task-item ${todo.completed ? 'completed' : ''}`}>
                  <div className="task-content">
                    <button
                      className={`checkbox ${todo.completed ? 'checked' : ''}`}
                      onClick={() => toggleTodo(todo.id)}
                    >
                      {todo.completed && <FaCheck className="check-icon" />}
                    </button>

                    {editingId === todo.id ? (
                      <div className="edit-container">
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                          className="edit-input"
                          autoFocus
                        />
                        <button onClick={saveEdit} className="save-button">
                          <FaCheck />
                        </button>
                        <button onClick={cancelEdit} className="cancel-button">
                          <FaTimes />
                        </button>
                      </div>
                    ) : (
                      <span className="task-text">{todo.text}</span>
                    )}
                  </div>

                  {!todo.completed && editingId !== todo.id && (
                    <div className="task-actions">
                      <button onClick={() => startEdit(todo.id, todo.text)} className="edit-button">
                        <FaEdit />
                      </button>
                      <button onClick={() => deleteTodo(todo.id)} className="delete-button">
                        <FaTrash />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
