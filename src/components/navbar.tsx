import Link from 'next/link';

export default function Navbar() {
  return (
    <header className='fixed top-0 z-50 w-full bg-black/15 py-4 backdrop-blur-md'>
      <div className='container mx-auto'>
        <nav className='flex items-center justify-between'>
          {['Home', 'Projects', 'Showreel'].map(link => (
            <Link key={link} href={`#${link}`}>
              {link}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
