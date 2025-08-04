import { IMAGES_1, IMAGES_2 } from '@/app/const/images'
import { ScenesSlider } from './ScenesSlider'

export const BehindTheScenes = () => {
  return (
    <section className='py-4 bg-gris-azulado w-full flex justify-center items-center'>
      <div className='container px-4 mx-auto max-w-6xl text-center'>
        <h2 className='text-3xl font-bold mb-6 text-azulRey'>
          Instantes inolvidables de Voces sin límite
        </h2>
        <p className='text-azul-oscuro text-center max-w-3xl mx-auto mb-10'>
          Conoce parte de nuestro proceso de producción y al talentoso equipo detrás de cámaras.
          Desde scouting hasta la edición final, cada historia está hecha con pasión.
        </p>
        <div className='relative overflow-hidden'>
          <div className='pointer-events-none absolute left-0 top-0 h-full w-12 bg-gradient-to-r from-gris-azulado to-transparent z-10' />
          <div className='pointer-events-none absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-gris-azulado to-transparent z-10' />

          <ScenesSlider images={IMAGES_1} direction='rtl' className='mb-4' />
          <ScenesSlider images={IMAGES_2} direction='ltr' />
        </div>
      </div>
    </section>
  )
}
