export interface YTChannelListResponse {
  kind: string
  etag: string
  pageInfo: {
    totalResults: number
    resultsPerPage: number
  }
  items: YTChannel[]
}

export interface YTChannel {
  kind: string
  etag: string
  id: string
  snippet: {
    title: string
    description: string
    customUrl: string
    publishedAt: string
    thumbnails: {
      default: YTThumbnail
      medium: YTThumbnail
      high: YTThumbnail
    }
    localized: {
      title: string
      description: string
    }
    country: string
  }
  statistics: {
    viewCount: string
    subscriberCount: string
    hiddenSubscriberCount: boolean
    videoCount: string
  }
}

export interface YTVideoStats {
  kind: string
  etag: string
  items: YTVideoItem[]
}

export interface YTVideoItem {
  kind: string
  etag: string
  id: string
  snippet: {
    publishedAt: string
    title: string
    description: string
    thumbnails: {
      default: YTThumbnail
      medium: YTThumbnail
      high: YTThumbnail
      standard?: YTThumbnail
      maxres?: YTThumbnail
    }
  }
  statistics: {
    viewCount: string
    likeCount: string
    favoriteCount: string
    commentCount: string
  }
}

export interface YTThumbnail {
  url: string
  width: number
  height: number
}

export interface YTSearchResponse {
  kind: string
  etag: string
  nextPageToken?: string
  regionCode: string
  pageInfo: {
    totalResults: number
    resultsPerPage: number
  }
  items: YTSearchResult[]
}

export interface YTSearchResult {
  kind: string
  etag: string
  id: {
    kind: string
    videoId?: string
    channelId?: string
    playlistId?: string
  }
  snippet: {
    publishedAt: string
    channelId: string
    title: string
    description: string
    thumbnails: {
      default: YTThumbnail
      medium: YTThumbnail
      high: YTThumbnail
    }
    channelTitle: string
    liveBroadcastContent: 'none' | 'live' | 'upcoming'
    publishTime: string
  }
}

export interface YTThumbnail {
  url: string
  width: number
  height: number
}
