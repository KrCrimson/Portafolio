import Head from 'next/head';

export default function CertificadosMicrosoft() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Certificados Microsoft - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Certificados Microsoft</h1>
        <ul className="list-disc ml-6">
          <li>Aspectos básicos de Microsoft Azure AI: Inteligencia artificial generativa</li>
          <li>Aspectos básicos de Microsoft Azure AI: Procesamiento de lenguaje natural</li>
          <li>Aspectos básicos de Microsoft Azure AI: Computer Vision</li>
          <li>Aspectos básicos de Microsoft Azure AI: Introducción a AI</li>
          <li>Procedimientos recomendados para aplicaciones de Java en Azure</li>
          <li>Ampliación de las capacidades de las aplicaciones de Java en Azure</li>
          <li>Introducción a Java en Azure</li>
          <li>Introducción a Microsoft Fabric</li>
          <li>Implementación de un almacenamiento de datos con Microsoft Fabric</li>
          <li>Implementación de una instancia de Lakehouse con Microsoft Fabric</li>
        </ul>
        <a href="https://learn.microsoft.com/es-es/users/sebastianrodrigoarcebracamonte-6739/" className="text-blue-600 underline" target="_blank" rel="noopener">Ver perfil de Microsoft Learn</a>
      </main>
    </div>
  );
}
