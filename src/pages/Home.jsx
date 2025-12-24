import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <h1>Welcome to Home Page</h1>
      <p>This page is open to everyone.</p>
      <Link className="btn" to="/login">Go to Login</Link>
    </div>
  );
};

export default Home;