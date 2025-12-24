import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const TodoDetails = () => {
  const { todoId } = useParams();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`);
        if (!res.ok) throw new Error('Not found');
        const data = await res.json();
        setTodo(data);
      } catch (err) {
        setError('Failed to load todo details.');
      } finally {
        setLoading(false);
      }
    };
    fetchTodo();
  }, [todoId]);

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;
  if (!todo) return <div className="container"><p>No data.</p></div>;

  return (
    <div className="container">
      <h2>Todo Details</h2>
      <div className="card large">
        <p><strong>Todo ID:</strong> {todo.id}</p>
        <p><strong>Title:</strong> {todo.title}</p>
        <p>
          <strong>Status:</strong>{' '}
          {todo.completed ? 'Completed' : 'Not Completed'}
        </p>
      </div>
      <Link className="btn" to="/todos">Back to Todos</Link>
    </div>
  );
};

export default TodoDetails;