import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from '@/app/shared/ui/icons'
import { CardSocial } from './CardSocial'

export const SectionSocial = () => {
  return (
    <div className='w-full grid grid-cols-1 items-center justify-center max-w-5xl gap-4 p-4 md:grid-cols-2 lg:grid-cols-4'>
      <CardSocial
        followers='4,27 K seguidores'
        icon={<YouTubeIcon className='w-10 h-10 text-azulRey' />}
        link='https://www.youtube.com/@Omar.Regar13'
      />
      <CardSocial
        followers='7 seguidores'
        icon={<InstagramIcon className='w-10 h-10 text-azulRey' />}
        link='https://www.instagram.com/omar_sin_limites_/'
      />
      <CardSocial
        followers='1,6 K seguidores'
        icon={<TikTokIcon className='w-10 h-10 text-azulRey' />}
        link='https://www.tiktok.com/@omar.voces.sin.lm/'
      />
      <CardSocial
        followers='1,1 K seguidores'
        icon={<FacebookIcon className='w-10 h-10 text-azulRey' />}
        link='https://www.facebook.com/omarvocessinlimite/'
      />
    </div>
  )
}
