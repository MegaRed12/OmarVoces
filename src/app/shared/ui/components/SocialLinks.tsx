import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from '../icons'

export const SocialLinks = () => {
  return (
    <div className='hidden flex-col gap-4 fixed left-4 top-1/2 -translate-y-1/2 text-[#D9E2F3] md:flex'>
      <a
        href='https://www.youtube.com/@Omar.Regar13'
        target='_blank'
        rel='noopener noreferrer'
        className='bg-azulRey p-3 rounded-full text-white hover:scale-110 transition-transform'
      >
        <YouTubeIcon className='w-8 h-8' />
      </a>
      <a
        href='https://www.instagram.com/omar_sin_limites_/'
        target='_blank'
        rel='noopener noreferrer'
        className='bg-azul-claro p-3 rounded-full text-white hover:scale-110 transition-transform'
      >
        <InstagramIcon className='w-8 h-8' />
      </a>
      <a
        href='https://www.tiktok.com/@omar.voces.sin.lm/'
        target='_blank'
        rel='noopener noreferrer'
        className='bg-azul-acero p-3 rounded-full text-white hover:scale-110 transition-transform'
      >
        <TikTokIcon className='w-8 h-8' />
      </a>
      <a
        href='https://www.facebook.com/omarvocessinlimite/'
        target='_blank'
        rel='noopener noreferrer'
        className='bg-azul-oscuro p-3 rounded-full text-white hover:scale-110 transition-transform'
      >
        <FacebookIcon className='w-8 h-8' />
      </a>
    </div>
  )
}
