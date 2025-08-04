import { YTChannel, YTChannelListResponse } from '@/app/types/video.interface'
import { useEffect, useState } from 'react'

export default function useGetChannelStatistics() {
  const [stats, setStats] = useState<YTChannel | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    fetch('/api/youtube/channel')
      .then(res => res.json())
      .then((data: YTChannelListResponse) => {
        setStats(data.items[0])
        setLoading(false)
      })
      .catch(err => {
        console.error('Error:', err)
      })
  }, [])

  return { stats, loading }
}

