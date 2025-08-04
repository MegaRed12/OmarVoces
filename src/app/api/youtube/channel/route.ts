export async function GET() {
  const YT_API_KEY = process.env.YOUTUBE_API_KEY!
  const YT_CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID!
  const YT_API_URL = 'https://www.googleapis.com/youtube/v3/channels'

  const url = `${YT_API_URL}?part=snippet,statistics&id=${YT_CHANNEL_ID}&key=${YT_API_KEY}`

  const response = await fetch(url)
  const data = await response.json()

  return Response.json(data)
}