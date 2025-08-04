'use client'

import { CalendarIcon, CommentIcon, EyeIcon, LikeIcon } from '@/app/shared/ui/icons'
import { YTVideoItem } from '@/app/types/video.interface'
import { Button } from '@heroui/react'
import Image from 'next/image'

export const BestVideoCard = ({ videoData }: { videoData: YTVideoItem }) => {
  return (
    <article className='w-full h-full rounded-lg shadow-sm bg-white'>
      <header>
        <Image
          src={videoData.snippet.thumbnails.high.url}
          alt={videoData.snippet.title}
          width={480}
          height={360}
          className='rounded-t-lg object-cover w-full h-48'
        />
      </header>
      <div className='p-6 flex flex-col gap-4'>
        <span className='flex flex-col gap-2'>
          <h3
            className='text-2xl font-semibold line-clamp-3 leading-none tracking-tight text-azulRey'
            title={`${videoData.snippet.title}`}
          >
            {videoData.snippet.title}
          </h3>
          <p className='text-sm text-azul-acero flex items-center gap-2'>
            <CalendarIcon className='text-azul-acero' />
            {new Date(videoData.snippet.publishedAt).toLocaleDateString('es-ES', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </span>
        <p className='text-azul-oscuro line-clamp-3' title={videoData.snippet.description}>
          {videoData.snippet.description}
        </p>
        <div className='flex flex-col gap-4'>
          <a
            target='_blank'
            href={`https://www.youtube.com/watch?v=${videoData.id}`}
            rel='noopener noreferrer'
            className='w-full'
          >
            <Button
              fullWidth
              variant='bordered'
              radius='sm'
              className='w-full text-azulRey border-1 border-azulRey font-semibold hover:bg-azulRey/10'
            >
              Ver Video
            </Button>
          </a>

          <div className='flex justify-between gap-2 items-center'>
            <span className='flex items-center gap-2'>
              <EyeIcon className='text-azul-acero' />
              <span className='text-azul-acero'>{videoData.statistics.viewCount}</span>
            </span>
            <span className='flex items-center gap-2'>
              <LikeIcon className='text-azul-acero' />
              <span className='text-azul-acero'>{videoData.statistics.likeCount}</span>
            </span>
            <span className='flex items-center gap-2'>
              <CommentIcon className='text-azul-acero' />
              <span className='text-azul-acero'>{videoData.statistics.commentCount}</span>
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
