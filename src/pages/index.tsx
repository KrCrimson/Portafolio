import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Portafolio - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-4xl font-bold mb-6">Bienvenido a mi portafolio</h1>
        <nav className="space-x-4 mb-8">
          <Link href="/sobre-mi" className="text-blue-600 hover:underline">Sobre mí</Link>
          <Link href="/sistemas" className="text-blue-600 hover:underline">Sistemas</Link>
          <Link href="/conocimientos" className="text-blue-600 hover:underline">Conocimientos</Link>
          <Link href="/certificados" className="text-blue-600 hover:underline">Certificados</Link>
        </nav>
        <p className="mb-4">Puedes descargar mi CV aquí:</p>
        <a href="/Curriculum_Vitae_Sebastian_Arce.pdf" target="_blank" rel="noopener" className="text-green-600 underline">Descargar CV (PDF)</a>
      </main>
    </div>
  );
}
