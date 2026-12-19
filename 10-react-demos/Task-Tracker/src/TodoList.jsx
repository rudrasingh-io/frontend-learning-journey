import { useState, useEffect } from 'react';

function TodoList() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { 
        id: Date.now(), 
        text: newTask, 
        completed: false,
        priority: 'medium',
        category: category || 'general'
      }]);
      setNewTask('');
      setCategory('');
    }
  };

  const toggleTaskCompletion = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'incomplete') return !task.completed;
    return true;
  });
  const moveTaskUp = (id) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index > 0) {
      const newTasks = [...tasks];
      const [movedTask] = newTasks.splice(index, 1);
      newTasks.splice(index - 1, 0, movedTask);
      setTasks(newTasks);
    }
  };

  const moveTaskDown = (id) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index < tasks.length - 1) {
      const newTasks = [...tasks];
      const [movedTask] = newTasks.splice(index, 1);
      newTasks.splice(index + 1, 0, movedTask);
      setTasks(newTasks);
    }
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, text: editText } : task
    ));
    setEditingId(null);
    setEditText('');
  };

  const changePriority = (id, priority) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, priority } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  return (
    <div className="todo-container">
      <h1>Enhanced Todo List</h1>
      <div className="input-section">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter new task"
        />
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Enter category"
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
        <button onClick={() => setFilter('incomplete')}>Incomplete</button>
        <button onClick={clearCompleted}>Clear Completed</button>
      </div>

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id} className={`priority-${task.priority}`}>
            {editingId === task.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(task.id)}>Save</button>
              </>
            ) : (
              <>
                <span style={{
                  textDecoration: task.completed ? 'line-through' : 'none',
                }}>
                  {task.text}
                </span>
                <span className="category-tag">{task.category}</span>
                <select
                  value={task.priority}
                  onChange={(e) => changePriority(task.id, e.target.value)}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <button onClick={() => startEditing(task)}>Edit</button>
                <button onClick={() => toggleTaskCompletion(task.id)}>
                  {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button onClick={() => deleteTask(task.id)}>Delete</button>
                <button onClick={() => moveTaskUp(task.id)}>↑</button>
                <button onClick={() => moveTaskDown(task.id)}>↓</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
