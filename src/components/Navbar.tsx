import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white py-4 px-6 flex justify-between items-center">
      <div className="font-bold text-lg">Sebastián Arce</div>
      <div className="space-x-4">
        <Link href="/" className="hover:underline">Inicio</Link>
        <Link href="/sobre-mi" className="hover:underline">Sobre mí</Link>
        <Link href="/sistemas" className="hover:underline">Sistemas</Link>
        <Link href="/conocimientos" className="hover:underline">Conocimientos</Link>
        <Link href="/certificados" className="hover:underline">Certificados</Link>
      </div>
    </nav>
  );
}
