'use client'

import { CardSkeleton } from '@/app/shared/ui/components/CardSkeleton'
import useGetVideosDetails from '../hooks/useGetVideosDetails'
import { BestVideoCard } from './BestVideoCard'

export const BestVideos = () => {
  const { videos, loading } = useGetVideosDetails()

  return (
    <section className='w-full flex justify-center items-center py-4'>
      <div className='w-full flex flex-col items-center justify-center max-w-7xl px-4'>
        <h2 className='text-3xl font-bold mb-4 text-center text-azulRey' id='videos'>
          Últimos Videos de Mayor Impacto
        </h2>
        <div className='w-full grid grid-cols-1 place-items-center md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8'>
          {loading ? (
            <>
              {Array.from({ length: 4 }).map((_, index) => (
                <CardSkeleton key={index} />
              ))}
            </>
          ) : (
            videos.map((video) => <BestVideoCard key={video.id} videoData={video} />)
          )}
        </div>
      </div>
    </section>
  )
}
