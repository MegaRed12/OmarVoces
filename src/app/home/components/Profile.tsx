import Image from 'next/image'

export const Profile = () => {
  return (
    <section className='py-4 bg-gris-azulado w-full flex-col gap-6 flex justify-center items-center'>
      <div className='w-full px-4 flex flex-col justify-center items-center'>
        <h2 className='text-3xl font-bold mb-10 text-center text-azulRey'>Sobre el Creador</h2>
        <div className='flex flex-col md:flex-row items-center gap-8 max-w-4xl'>
          <div className='w-full md:w-1/3 flex justify-center'>
            <div className='relative w-74 h-74 rounded-full overflow-hidden'>
              <Image
                alt='Voces Creator'
                src='/perfilOmar.webp'
                fill
                className='object-cover'
                loading='lazy'
                decoding='async'
              />
            </div>
          </div>
          <div className='w-full md:w-2/3'>
            <h3 className='text-center text-2xl font-bold mb-4 text-azul-oscuro '>Omar García</h3>
            <p className='text-azul-oscuro mb-4'>
              Omar García es licenciado en Comunicación, egresado de la Universidad Autónoma
              Metropolitana. Actualmente se desempeña como creador de estrategias digitales para
              empresas, integrando su formación académica con una visión creativa y estratégica
            </p>
            <p className='text-azul-oscuro'>
              Es el creador del canal de YouTube “Omar Voces Sin Límite”, un proyecto enfocado en
              dar voz a historias reales, temas sociales y culturales desde una perspectiva humana y
              reflexiva. A través de entrevistas, documentales y charlas inspiradoras, conectar con
              una audiencia que valora la autenticidad, la conciencia social y la transformación.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
