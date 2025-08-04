'use client'

import { ChevronDown, YouTubeIcon } from '@/app/shared/ui/icons'
import { Button } from '@heroui/react'
import { useEffect, useRef, useState } from 'react'

export const Hero = () => {
  const heroText = useRef<HTMLDivElement | null>(null)
  const [showAnimation, setShowAnimation] = useState<boolean>(false)

  useEffect(() => {
    if (heroText.current) {
      setShowAnimation(true)
    }
  }, [])

  return (
    <header className='w-full flex flex-col items-center justify-center h-dvh bg-[url(/hero-image.webp)] bg-cover bg-center bg-no-repeat'>
      <div
        ref={heroText}
        className='w-full flex flex-col items-center relative justify-center h-full gap-4 px-4 bg-gradient-to-l from-azulRey/90 from-0% to-100% to-azulRey/30 md:items-end md:px-8 md:to-transparent md:to-85%'
      >
        <div className='w-full flex items-center justify-center max-w-7xl md:justify-end'>
          <div className='w-full flex flex-col gap-4 max-w-xl'>
            <h1
              className={`text-7xl text-center -mt-6 md:mt-0 md:text-nowrap md:text-7xl font-bold text-white leading-tight ${showAnimation && 'animate-[fade-up_0.8s_ease-out_both]'} md:text-end`}
            >
              Voces Sin Límite
            </h1>
            <p className='text-xl md:text-2xl text-white leading-relaxed md:text-end'>
              Explora el canal de Omar García, donde los viajes y las experiencias de vida se
              entrelazan.
            </p>

            <div className='w-full flex flex-col gap-4 md:flex-row'>
              <a
                target='_blank'
                href='https://www.youtube.com/@Omar.Regar13'
                rel='noopener noreferrer'
                className='w-full'
              >
                <Button
                  radius='sm'
                  className='w-full text-azulRey bg-white font-bold'
                  startContent={<YouTubeIcon className='w-4 h-4' />}
                >
                  Ver en YouTube
                </Button>
              </a>
              <a href='#videos' className='w-full'>
                <Button
                  variant='bordered'
                  radius='sm'
                  className='w-full text-white border-white font-bold hover:bg-gray-100/10'
                >
                  Visita nuestras historias
                </Button>
              </a>
            </div>
          </div>
        </div>
        <div className='w-full absolute bottom-0 flex items-center justify-center py-4'>
          <ChevronDown className='w-8 h-8 text-white animate-bounce' />
        </div>
      </div>
    </header>
  )
}
