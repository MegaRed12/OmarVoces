'use client'

import { Splide, SplideSlide } from '@splidejs/react-splide'
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll'
import Image from 'next/image'
import '@splidejs/react-splide/css'

export const ScenesSlider = ({
  images,
  direction = 'ltr',
  className,
}: {
  images: string[]
  direction?: 'ltr' | 'rtl'
  className?: string
}) => {
  return (
    <div className={className}>
      <Splide
        aria-label='Galería de escenas'
        hasTrack={true}
        options={{
          type: 'loop',
          perPage: 4,
          gap: '1rem',
          arrows: false,
          pagination: false,
          drag: false,
          direction: direction,
          autoScroll: {
            speed: 1.5,
            pauseOnHover: false,
            pauseOnFocus: false,
            rewind: false,
          },
          breakpoints: {
            768: { perPage: 2 },
            480: { perPage: 1 },
          },
        }}
        extensions={{ AutoScroll }}
      >
        {images.map((src, index) => (
          <SplideSlide key={index}>
            <div className='relative aspect-square overflow-hidden rounded-md shadow-md'>
              <Image
                src={src}
                alt={`Escena ${index + 1}`}
                fill
                className='object-cover duration-300 transition'
                loading='lazy'
                decoding='async'
                sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
              />
            </div>
          </SplideSlide>
        ))}
      </Splide>
    </div>
  )
}
