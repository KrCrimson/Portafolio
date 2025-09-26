import Head from 'next/head';

export default function SobreMi() {
  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Sobre mí - Sebastián Arce</title>
      </Head>
      <main className="max-w-2xl mx-auto py-10 px-4">
        <h1 className="text-3xl font-bold mb-6">Sebastián Arce Bracamonte</h1>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Perfil</h2>
          <p>
            Soy una persona que disfruta colaborar con otros para alcanzar objetivos comunes. Mi capacidad para escuchar y comunicarme claramente me permite integrarme fácilmente en equipos multidisciplinarios, aportando ideas y soluciones innovadoras. Mi enfoque en el trabajo en equipo permite una integración fluida de las diferentes partes del proyecto, asegurando que todos los miembros del equipo estén alineados y comprometidos con los objetivos.
          </p>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Contacto</h2>
          <ul className="list-disc ml-6">
            <li>Calle Callao #261, Tacna, 23001</li>
            <li>983389899</li>
            <li>sa.2019062986@virtual.upt.pe</li>
            <li><a href="https://www.linkedin.com/in/sebastian-rodrigo-arce-bracamonte-872524299/" className="text-blue-600 underline" target="_blank" rel="noopener">LinkedIn</a></li>
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Idiomas</h2>
          <ul className="list-disc ml-6">
            <li>Español nativo</li>
            <li>Inglés intermedio</li>
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Información adicional</h2>
          <ul className="list-disc ml-6">
            <li>Disponibilidad inmediata</li>
            <li>Movilidad geográfica</li>
            <li>Flexibilidad horaria</li>
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Hobby</h2>
          <ul className="list-disc ml-6">
            <li>Tenis</li>
          </ul>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Adaptabilidad</h2>
          <p>
            Me adapto rápidamente a nuevos entornos y desafíos. Mi flexibilidad y disposición para aprender nuevas habilidades me han permitido sobresalir en proyectos con requisitos cambiantes y tecnologías emergentes. Durante mi práctica profesional, me enfrenté a un cambio de tecnología en mitad del proyecto. Mi capacidad para adaptarme rápidamente me permitió aprender y aplicar nuevas herramientas, cumpliendo con los plazos establecidos y entregando resultados de alta calidad.
          </p>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Empatía</h2>
          <p>
            Soy una persona empática, capaz de comprender y conectar con las necesidades y emociones de los demás. Esta habilidad me permite trabajar de manera efectiva en equipos y construir relaciones sólidas con clientes y colegas. En proyectos como el desarrollo de un sistema de reservas para un estacionamiento, mi empatía me permitió entender las necesidades de los usuarios finales, lo que se tradujo en una solución más centrada en el usuario y eficiente.
          </p>
        </section>
        <section className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Responsabilidad</h2>
          <p>
            Soy una persona responsable y comprometida con mis tareas y proyectos. Mi enfoque en la responsabilidad me ha permitido cumplir con los plazos y entregar resultados de alta calidad en todos los proyectos en los que he trabajado. En un proyecto de desarrollo de un sistema de reservas para un restaurante, mi responsabilidad aseguró que todas las funcionalidades se implementaran correctamente y que el sistema se entregara a tiempo.
          </p>
        </section>
      </main>
    </div>
  );
}
