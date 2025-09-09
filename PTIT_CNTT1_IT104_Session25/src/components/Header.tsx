import { NavLink } from 'react-router-dom';

function Header() {
  const baseStyle = {
    marginRight: '1rem',
    padding: '0.5rem',
    fontWeight: 'bold',
    color: '#333',
    textDecoration: 'none',
    fontFamily: 'sans-serif',
    display: 'inline-block',
  };

  const activeStyle = {
    marginRight: '1rem',
    padding: '0.5rem',
    fontWeight: 'bold',
    textDecoration: 'none',
    fontFamily: 'sans-serif',
    display: 'inline-block',
    backgroundColor: 'red',
    color: 'white',
  };

  return (
    <nav style={{ marginBottom: '2rem', fontFamily: 'sans-serif' }}>
      <NavLink to="/bai6home" end style={({ isActive }) => isActive ? activeStyle : baseStyle}>
        Home
      </NavLink>
      <NavLink to="/product" style={({ isActive }) => isActive ? activeStyle : baseStyle}>
        Product
      </NavLink>
      <NavLink to="/detail" style={({ isActive }) => isActive ? activeStyle : baseStyle}>
        Detail
      </NavLink>
    </nav>
  );
}

export default Header;
