import Head from 'next/head';

export default function CertificadosDatacamp() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Certificados Datacamp - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Certificados Datacamp</h1>
        <ul className="list-disc ml-6">
          <li>Power BI Fundamentals<br />
            <a href="https://www.datacamp.com/statement-of-accomplishment/track/44778f0dc7d180fbec86ac848089a7475b4cdd?raw=1" className="text-blue-600 underline" target="_blank" rel="noopener">Ver certificado</a>
          </li>
        </ul>
      </main>
    </div>
  );
}
