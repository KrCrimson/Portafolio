import Head from 'next/head';

export default function CertificadosMongoDB() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Certificados MongoDB - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Certificados MongoDB</h1>
        <ul className="list-disc ml-6">
          <li>MongoDB Python Developer Path<br />
            <a href="https://learn.mongodb.com/c/1Rie-EOTltqK3vrQAxicXQ" className="text-blue-600 underline" target="_blank" rel="noopener">Ver certificado</a>
          </li>
        </ul>
      </main>
    </div>
  );
}
