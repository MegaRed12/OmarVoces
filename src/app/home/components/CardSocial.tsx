export const CardSocial = ({
  icon,
  followers,
  link,
}: {
  icon: React.ReactNode
  followers: string
  link: string
}) => {
  return (
    <a
      href={link}
      target='_blank'
      rel='noopener noreferrer'
      className='w-full flex flex-col items-center justify-center bg-white p-4 rounded-lg shadow-md overflow-y-hidden h-24 group cursor-pointer'
    >
      <div className='flex flex-col gap-8 items-center justify-center overflow-y-hidden h-full pt-16 transition-all group-hover:-translate-y-10 group-hover:pt-0 group-hover:overflow-y-visible'>
        <span className='text-4xl font-bold text-[#0033A0] mb-2'>{icon}</span>
        <span className='text-azulRey text-2xl font-semibold'>{followers}</span>
      </div>
    </a>
  )
}
