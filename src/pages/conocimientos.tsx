import Head from 'next/head';

export default function Conocimientos() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Conocimientos - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Conocimientos Técnicos</h1>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Lenguajes y Programas</h2>
          <ul className="list-disc ml-6">
            <li>C++</li>
            <li>C#</li>
            <li>Java
              <ul className="list-disc ml-6">
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>Jsp</li>
              </ul>
            </li>
            <li>Matlab</li>
            <li>Python</li>
            <li>PowerBI</li>
            <li>Terraform</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
