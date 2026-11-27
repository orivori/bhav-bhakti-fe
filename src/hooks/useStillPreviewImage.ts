import { useCallback, useState } from 'react';
import { isShowingThumbnail, stillPreviewImageUri, type StillImageFeed } from '@/utils/media/stillPreviewImage';

// For a still-image preview (hub tile, Home card, Search card): the link to
// show and an onError for FeedImage that falls back from the thumbnail to the
// full file. Rules in stillPreviewImage.ts.
export function useStillPreviewImage(feed: StillImageFeed): { uri: string | null; onError: () => void } {
  // The thumbnail link that failed; a fresh link after a refetch is tried again.
  const [failedThumbnailUri, setFailedThumbnailUri] = useState<string | null>(null);
  const uri = stillPreviewImageUri(feed, failedThumbnailUri);
  const onError = useCallback(() => {
    if (isShowingThumbnail(feed, uri)) setFailedThumbnailUri(uri);
  }, [feed, uri]);
  return { uri, onError };
}
