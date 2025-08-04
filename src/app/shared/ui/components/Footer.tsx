'use client'

import { YouTubeIcon } from '../icons'
import { InstagramIcon } from '../icons'
import { TikTokIcon } from '../icons'
import { FacebookIcon } from '../icons'

export const Footer = () => {
  return (
    <footer className='py-10 gap-4 bg-azul-oscuro' id='prueba'>
      <div className='container px-4 mx-auto'>
        <div className='flex flex-col md:flex-row justify-between items-center'>
          <div className='mb-6 md:mb-0'>
            <h2 className='text-2xl font-bold text-white'>Voces Sin Límite</h2>
          </div>
          <div className='flex space-x-6 text-[#D9E2F3]'>
            <a
              href='https://www.youtube.com/@Omar.Regar13'
              target='_blank'
              rel='noopener noreferrer'
            >
              <YouTubeIcon className='w-8 h-8' />
            </a>
            <a
              href='https://www.instagram.com/omar_sin_limites_/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <InstagramIcon className='w-8 h-8' />
            </a>
            <a
              href='https://www.tiktok.com/@omar.voces.sin.lm/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <TikTokIcon className='w-8 h-8' />
            </a>
            <a
              href='https://www.facebook.com/omarvocessinlimite/'
              target='_blank'
              rel='noopener noreferrer'
            >
              <FacebookIcon className='w-8 h-8' />
            </a>
          </div>
        </div>
      </div>
      <div className='mt-8 text-center text-[#D9E2F3] text-sm2'>
        <p>
          Contenido trabajado por grupo{' '}
          <a target='_blank' href='http://agenciainspiracion.com/' className='hover:underline'>
            Inspiración Agencia de Publicidad.{' '}
          </a>
        </p>
        <p>© {new Date().getFullYear()} Voces Sin Límite. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
