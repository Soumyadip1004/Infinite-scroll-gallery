import InfiniteScroll from '@/components/infinite-scroll';
import Navbar from '@/components/navbar';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <InfiniteScroll />
    </main>
  );
}
