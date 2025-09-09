import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import HomePage from './HomePage';
import NotFound from './NotFound';

function CustomLink() {
  const location = useLocation();
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
  };

  const isValidPath = location.pathname === '/home-page';

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <Link
        to="/home-page"
        onClick={handleClick}
        style={{
          fontWeight: 'bold',
          color: '#007bff',
          textDecoration: 'none',
          padding: '0.5rem 1rem',
          border: '2px solid #007bff',
          borderRadius: '4px',
          display: 'inline-block',
        }}
      >
        Go to Home Page
      </Link>

      {clicked && (
        <div style={{ marginTop: '2rem' }}>
          {isValidPath ? <HomePage /> : <NotFound />}
        </div>
      )}
    </div>
  );
}

export default CustomLink;
