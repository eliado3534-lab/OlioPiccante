import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import Story from '@/components/home/Story';
import MenuPreview from '@/components/home/MenuPreview';
import Restaurant from '@/components/home/Restaurant';
import Booking from '@/components/home/Booking';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <MenuPreview />
        <Restaurant />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
