import { YTSearchResponse, YTVideoItem, YTVideoStats } from '@/app/types/video.interface'
import { useEffect, useState } from 'react'

export default function useGetVideosDetails() {
  const [videos, setVideos] = useState<YTVideoItem[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const fetchStats = (data: YTSearchResponse) => {
      const videoIds = data.items.map(item => item.id.videoId).join(',')

      fetch(`/api/youtube/videos/stats?ids=${videoIds}`)
        .then(res => res.json())
        .then((data: YTVideoStats) => {
          setVideos(data.items)
          setLoading(false)
        })
        .catch(err => {
          console.error('Error:', err)
        })
    }

    fetch('/api/youtube/videos')
      .then(res => res.json())
      .then((data: YTSearchResponse) => {
        fetchStats(data)
      })
      .catch(err => {
        console.error('Error:', err)
      })
  }, [])

  return { videos, loading }
}
