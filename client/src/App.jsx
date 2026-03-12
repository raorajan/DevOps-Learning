import { useTodoLogic } from './features/useTodoLogic';
import './App.css'; // Keep this but rely on index.css

function App() {
  const {
    todos,
    status,
    error,
    title,
    setTitle,
    handleSubmit,
    handleToggle,
    handleDelete
  } = useTodoLogic();

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>DevOps Tasks</h1>
        <p>Simple MERN Todo List</p>
      </header>

      <main className="main-content">
        <section className="todo-container">
          
          <form onSubmit={handleSubmit} className="todo-form">
            <input
              type="text"
              className="todo-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              required
            />
            <button type="submit" className="add-btn" disabled={status === 'loading'}>
              {status === 'loading' ? '...' : 'Add'}
            </button>
          </form>

          {status === 'loading' && <p className="status-message">Loading tasks...</p>}
          {status === 'failed' && <p className="error-message">Error: {error}</p>}
          
          <ul className="todo-list">
            {todos && todos.length > 0 ? (
              todos.map((todo) => (
                <li key={todo._id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  <label className="checkbox-container">
                    <input 
                      type="checkbox" 
                      checked={todo.completed} 
                      onChange={() => handleToggle(todo)}
                    />
                    <span className="checkmark"></span>
                  </label>
                  
                  <span className="todo-text">{todo.title}</span>
                  
                  <button 
                    className="delete-btn"
                    onClick={() => handleDelete(todo._id)}
                    aria-label="Delete task"
                  >
                    ×
                  </button>
                </li>
              ))
            ) : (
              status !== 'loading' && <li className="empty-state">No tasks pending! 🎉</li>
            )}
          </ul>

        </section>
      </main>
    </div>
  );
}

export default App;
