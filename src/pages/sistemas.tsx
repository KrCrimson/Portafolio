import Head from 'next/head';

export default function Sistemas() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Sistemas - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Sistemas y Experiencia</h1>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Experiencia Universitaria</h2>
          <ul className="list-disc ml-6">
            <li>
              <strong>15/03/2024 - 14/07/2024</strong><br />
              Proyectos Universitarios – Universidad Privada de Tacna<br />
              Especialista web • Desarrollador web • Sistema de Parking
            </li>
            <li>
              <strong>15/08/2024 - 12/12/2024</strong><br />
              Proyectos Universitarios – Universidad Privada de Tacna<br />
              Analista de datos • Desarrollador • Proyecto “Tu Opinión Cuenta”
            </li>
            <li>
              <strong>15/03/2024 - 14/07/2024</strong><br />
              Proyectos Universitarios – Universidad Privada de Tacna<br />
              Especialista web • Desarrollador web • Sistema de Reservas de mesas
            </li>
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Formación</h2>
          <ul className="list-disc ml-6">
            <li>
              <strong>Universidad Privada de Tacna, Tacna, Tacna</strong>
              <ul className="list-disc ml-6">
                <li>Actualmente estoy cursando mi carrera en ingeniería de sistemas</li>
                <li>He participado en proyectos académicos y extracurriculares que me han permitido desarrollar habilidades relevantes en programación y análisis de datos</li>
                <li>He recibido reconocimientos por mi desempeño académico y mi participación activa en actividades universitarias</li>
              </ul>
            </li>
            <li>
              <strong>San Agustín, Tacna, Tacna</strong>
              <ul className="list-disc ml-6">
                <li>Completé mis estudios de primaria y secundaria con una calificación académica sobresaliente</li>
                <li>Recibí diplomas y una placa por haber estudiado de inicio a fin en el colegio, destacando por mi compromiso y dedicación académica</li>
                <li>Participé en diversas actividades extracurriculares</li>
              </ul>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
