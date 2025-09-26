import Head from 'next/head';
import Link from 'next/link';

export default function Certificados() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Certificados - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Certificados</h1>
        <p>Aquí puedes ver mis certificados agrupados por empresa:</p>
        <ul className="list-disc ml-6 mt-4">
          <li><Link href="/certificados/aws" className="text-blue-600 hover:underline">AWS Academy</Link></li>
          <li><Link href="/certificados/datacamp" className="text-blue-600 hover:underline">Datacamp</Link></li>
          <li><Link href="/certificados/neo4j" className="text-blue-600 hover:underline">Neo4j</Link></li>
          <li><Link href="/certificados/mongodb" className="text-blue-600 hover:underline">MongoDB</Link></li>
          <li><Link href="/certificados/microsoft" className="text-blue-600 hover:underline">Microsoft</Link></li>
        </ul>
      </main>
    </div>
  );
}
