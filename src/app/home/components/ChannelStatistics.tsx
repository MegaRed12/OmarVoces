'use client'

import { Skeleton } from '@heroui/react'
import useGetChannelStatistics from '../hooks/useGetChannelStatistics'
import { formatNumber } from '@/app/utils/utils'

export const ChannelStatistics = () => {
  const { stats, loading } = useGetChannelStatistics()

  return (
    <section className='w-full flex flex-col items-center justify-center bg-white py-4'>
      <h3 className='text-3xl font-bold mb-10 text-center text-azulRey'>Estadísticas del Canal</h3>
      <div className='w-full max-w-4xl grid grid-cols-1 gap-8 px-4 md:grid-cols-3'>
        <div className='flex flex-col items-center justify-center bg-gris-azulado p-6 rounded-lg shadow-md'>
          <span className='text-4xl font-bold text-[#0033A0] mb-2'>
            {loading ? (
              <Skeleton className='h-3 w-3/5 rounded-lg' />
            ) : (
              stats && formatNumber(stats.statistics.subscriberCount)
            )}
          </span>
          <h4 className='text-azulRey'>Suscriptores</h4>
        </div>
        <div className='flex flex-col items-center justify-center bg-gris-azulado p-6 rounded-lg shadow-md'>
          <span className='text-4xl font-bold text-[#0033A0] mb-2'>
            {loading ? (
              <Skeleton className='h-3 w-3/5 rounded-lg' />
            ) : (
              stats && formatNumber(stats.statistics.viewCount)
            )}
          </span>
          <h4 className='text-azulRey'>Vistas Totales</h4>
        </div>
        <div className='flex flex-col items-center justify-center bg-gris-azulado p-6 rounded-lg shadow-md'>
          <span className='text-4xl font-bold text-[#0033A0] mb-2'>
            {loading ? (
              <Skeleton className='h-3 w-3/5 rounded-lg' />
            ) : (
              stats && formatNumber(stats.statistics.videoCount)
            )}
          </span>
          <h4 className='text-azulRey'>Videos Subidos</h4>
        </div>
      </div>
    </section>
  )
}
