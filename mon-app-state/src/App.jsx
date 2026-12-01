import { useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import NotificationToast from './components/NotificationToast';
import Cart from './components/Cart';

export default function App() {
  const { theme } = useTheme();

  // La classe "light" ou "dark" choisit les couleurs définies dans index.css
  return (
    <div className={`app ${theme}`}>
      <Navbar />
      <NotificationToast />
      <main className="page">
        <ProductList />
        <Cart />
      </main>
    </div>
  );
}
