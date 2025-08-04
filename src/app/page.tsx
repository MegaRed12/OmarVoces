import { BestVideos } from './home/components/BestVideos'
import { ChannelStatistics } from './home/components/ChannelStatistics'
import { CollaborateForm } from './home/components/CollaborateForm'
import { Hero } from './home/components/Hero'
import { Mission } from './home/components/Mission'
import { Profile } from './home/components/Profile'
import { BehindTheScenes } from './home/components/BehindTheScenes'

export default function Home() {
  return (
    <div className='w-full font-[family-name:var(--font-geist-sans)]'>
      <main className='flex flex-col items-center'>
        <Hero />
        <Mission />
        <BestVideos />
        <ChannelStatistics />
        <Profile />
        <BehindTheScenes />
        <CollaborateForm />
      </main>
    </div>
  )
}
