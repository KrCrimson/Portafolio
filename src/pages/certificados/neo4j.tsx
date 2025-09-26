import Head from 'next/head';

export default function CertificadosNeo4j() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Certificados Neo4j - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Certificados Neo4j</h1>
        <ul className="list-disc ml-6">
          <li>Building Neo4j Applications with Python<br />
            <a href="https://graphacademy.neo4j.com/c/3a23d4b2-eebb-445f-9db7-0ea690d5ec3d/" className="text-blue-600 underline" target="_blank" rel="noopener">Ver certificado</a>
          </li>
        </ul>
      </main>
    </div>
  );
}
