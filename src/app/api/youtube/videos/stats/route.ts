export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const ids = searchParams.get('ids')

  const YT_API_KEY = process.env.YOUTUBE_API_KEY!
  const YT_API_URL = 'https://www.googleapis.com/youtube/v3'

  const url = `${YT_API_URL}/videos?key=${YT_API_KEY}&id=${ids}&part=snippet,statistics`

  const response = await fetch(url)
  const data = await response.json()

  return Response.json(data)
}