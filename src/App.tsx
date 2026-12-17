import HomePage from '@/pages/HomePage';
import MenuPage from '@/pages/MenuPage';
import MobileBookingBar from '@/components/layout/MobileBookingBar';

export default function App() {
  const isMenuRoute = window.location.pathname.replace(/\/$/, '') === '/menu';
  return (
    <div className="grain">
      {isMenuRoute ? <MenuPage /> : <HomePage />}
      <MobileBookingBar />
    </div>
  );
}
