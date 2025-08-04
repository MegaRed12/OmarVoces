import { SectionSocial } from './SectionSocial'
export const Mission = () => {
  return (
    <section className='w-full py-4 bg-white'>
      <div className='container px-4 mx-auto max-w-4xl text-center'>
        <h2 className='text-3xl font-bold mb-6 text-azulRey'>Misión</h2>
        <p className='text-xl text-azul-oscuro leading-relaxed'>
          Videos inspiradores, documentales sociales y charlas auténticas sobre temas como la
          gentrificación, la movilidad urbana, la identidad cultural y más. Nuestro objetivo es
          arrojar luz sobre importantes problemas sociales a través de una narrativa visual
          convincente.
        </p>
      </div>
      <div className='flex items-center justify-center '>
        <SectionSocial />
      </div>
    </section>
  )
}
