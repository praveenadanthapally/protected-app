import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../auth';

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos');
        const data = await res.json();
        setTodos(data.slice(0, 10));
      } catch (err) {
        setError('Failed to load todos. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;

  return (
    <div className="container">
      <div className="header-row">
        <h2>Todos</h2>
        <button className="btn outline" onClick={handleLogout}>Logout</button>
      </div>

      <div className="grid">
        {todos.map((todo) => (
          <Link
            key={todo.id}
            to={`/todos/${todo.id}`}
            className={`card ${todo.completed ? 'done' : ''}`}
          >
            <h3>#{todo.id}</h3>
            <p>{todo.title}</p>
            <span className="badge">
              {todo.completed ? 'Completed' : 'Not Completed'}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Todos;