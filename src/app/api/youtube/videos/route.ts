export async function GET() {
  const YT_API_KEY = process.env.YOUTUBE_API_KEY!
  const YT_CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID!
  const YT_API_URL = 'https://www.googleapis.com/youtube/v3'

  const url = `${YT_API_URL}/search?key=${YT_API_KEY}&channelId=${YT_CHANNEL_ID}&part=snippet&order=viewCount&maxResults=4&type=video`

  const response = await fetch(url)
  const data = await response.json()

  return Response.json(data)
}
