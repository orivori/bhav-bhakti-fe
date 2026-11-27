// Which file a STILL image (wallpaper / thought, mediaType 'image') loads.
//
// PREVIEWS - anything that only shows the picture: hub grid tiles (Status,
// Wallpapers, Thought, their Liked chip), Home cards (including the deep-link
// pin), Search result cards, and the Viewing Window's instant placeholder.
// They use the portrait thumbnail (thumbnailPortraitUrl, e.g. a 720x1280
// WebP of ~50-150 KB) when the feed has one, and the full file (url) when it
// has none (all older PNG wallpapers) or once the thumbnail failed to load.
// Only the PORTRAIT field: a square-only thumbnail keeps the full image.
//
// THE FULL FILE - the Viewing Window's real image, share, Set as Status,
// download and save-to-device: always feed.url, never the thumbnail
// (stillFullImageUri). Those paths read feed.url directly today
// (shareContent.ts, saveFeedToGallery.ts, ViewingWindowSheet.tsx).
//
// Not for audio or story rows: their square-cropped covers keep using
// getFeedThumbnailUrl (feedFields.ts). Videos have their own poster logic.
//
// The thumbnail and the full file are cached on the phone under different
// keys (imageCacheKey.ts keys by storage path), so one never stands in for
// the other.

export interface StillImageFeed {
  url?: string | null;
  thumbnailPortraitUrl?: string | null;
}

function usableLink(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

// The link a preview shows. failedThumbnailUri = a thumbnail link that already
// failed to load here (then the full file is shown instead; a different, fresh
// thumbnail link is tried again).
export function stillPreviewImageUri(
  feed: StillImageFeed,
  failedThumbnailUri: string | null = null
): string | null {
  const thumbnail = feed.thumbnailPortraitUrl;
  if (usableLink(thumbnail) && thumbnail !== failedThumbnailUri) return thumbnail;
  return usableLink(feed.url) ? feed.url : null;
}

// True when a preview is showing the thumbnail (not the full file), so a load
// error should fall back to the full file.
export function isShowingThumbnail(feed: StillImageFeed, shownUri: string | null): boolean {
  return usableLink(shownUri) && shownUri === feed.thumbnailPortraitUrl && shownUri !== feed.url;
}

// The full file - for the Viewing Window's real image, share, Set as Status,
// download and save-to-device. Never the thumbnail.
export function stillFullImageUri(feed: StillImageFeed): string | null {
  return usableLink(feed.url) ? feed.url : null;
}

// The Viewing Window for a still: the full file as the image, the thumbnail
// (if any) as the placeholder shown until the full file has loaded.
export function stillViewingWindowSources(feed: StillImageFeed): {
  uri: string | null;
  placeholderUri: string | null;
} {
  const uri = stillFullImageUri(feed);
  const thumbnail = feed.thumbnailPortraitUrl;
  return { uri, placeholderUri: usableLink(thumbnail) && thumbnail !== uri ? thumbnail : null };
}
