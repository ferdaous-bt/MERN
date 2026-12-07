import { useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import NotificationToast from './components/NotificationToast';
import Cart from './components/Cart';

export default function App() {
  const { theme } = useTheme();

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
