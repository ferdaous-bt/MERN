import { useSelector } from 'react-redux';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  const totalCount = useSelector(state => state.cart.totalCount);

  return (
    <nav className="navbar">
      <h1>TechStore</h1>
      <button onClick={toggleTheme}>
        {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
      </button>
      <span className="badge">Panier : {totalCount}</span>
    </nav>
  );
}
