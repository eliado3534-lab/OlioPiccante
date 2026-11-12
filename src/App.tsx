import HomePage from '@/pages/HomePage';
import MenuPage from '@/pages/MenuPage';

export default function App() {
  const isMenuRoute = window.location.pathname.replace(/\/$/, '') === '/menu';
  return isMenuRoute ? <MenuPage /> : <HomePage />;
}
