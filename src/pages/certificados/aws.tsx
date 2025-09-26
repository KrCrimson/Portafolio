import Head from 'next/head';

export default function CertificadosAWS() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Certificados AWS - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Certificados AWS Academy</h1>
        <ul className="list-disc ml-6">
          <li>AWS Academy Graduate - AWS Academy Data Engineering<br />
            <a href="https://www.credly.com/badges/33cf287f-f981-4755-86da-c233362cae30/linked_in_profile" className="text-blue-600 underline" target="_blank" rel="noopener">Ver certificado</a>
          </li>
          <li>AWS Academy Graduate - AWS Academy Cloud Data Pipeline Builder<br />
            <a href="https://www.credly.com/badges/02047e6e-c4d1-45fb-a082-d8a7ed2d2708/linked_in_profile" className="text-blue-600 underline" target="_blank" rel="noopener">Ver certificado</a>
          </li>
        </ul>
      </main>
    </div>
  );
}
