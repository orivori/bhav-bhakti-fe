// Unit tests for stillPreviewImage.ts and the screens that use it, on Node's
// built-in test runner. Node 22.18+ reads the .ts file directly.
//   node --test src/utils/media/stillPreviewImage.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  stillPreviewImageUri,
  isShowingThumbnail,
  stillFullImageUri,
  stillViewingWindowSources,
} from './stillPreviewImage.ts';
import { imageCacheKey } from './imageCacheKey.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const read = (relative) => fs.readFileSync(path.join(ROOT, relative), 'utf8');

const FULL = 'https://storage.googleapis.com/bhav-bhakti.firebasestorage.app/Thoughts/gita_2_47.jpg?X-Goog-Signature=a';
const THUMB = 'https://storage.googleapis.com/bhav-bhakti.firebasestorage.app/Thumbnails/Thoughts/gita_2_47.webp?X-Goog-Signature=b';
const SQUARE = 'https://storage.googleapis.com/bhav-bhakti.firebasestorage.app/Thumbnails/sq.jpg?X-Goog-Signature=c';
const WITH_THUMB = { url: FULL, thumbnailPortraitUrl: THUMB };
const OLD_PNG = { url: FULL, thumbnailPortraitUrl: null };

// --- previews ---------------------------------------------------------------

test('preview: uses the portrait thumbnail when there is one', () => {
  assert.equal(stillPreviewImageUri(WITH_THUMB), THUMB);
});

test('preview: falls back to the full file when there is no portrait thumbnail', () => {
  assert.equal(stillPreviewImageUri({ url: FULL }), FULL);
  assert.equal(stillPreviewImageUri(OLD_PNG), FULL);
  assert.equal(stillPreviewImageUri({ url: FULL, thumbnailPortraitUrl: '' }), FULL);
});

test('preview: a square-only thumbnail is ignored', () => {
  assert.equal(stillPreviewImageUri({ url: FULL, thumbnailSquareUrl: SQUARE }), FULL);
});

test('preview: falls back to the full file once the thumbnail failed', () => {
  assert.equal(stillPreviewImageUri(WITH_THUMB, THUMB), FULL);
});

test('preview: a failure on an older link does not block a fresh thumbnail link', () => {
  const fresh = THUMB.replace('Signature=b', 'Signature=new');
  assert.equal(stillPreviewImageUri({ url: FULL, thumbnailPortraitUrl: fresh }, THUMB), fresh);
});

test('preview: nothing to show when there is neither', () => {
  assert.equal(stillPreviewImageUri({}), null);
});

test('isShowingThumbnail: true only for the thumbnail', () => {
  assert.equal(isShowingThumbnail(WITH_THUMB, THUMB), true);
  assert.equal(isShowingThumbnail(WITH_THUMB, FULL), false);
  assert.equal(isShowingThumbnail(OLD_PNG, FULL), false);
  assert.equal(isShowingThumbnail(WITH_THUMB, null), false);
});

// --- the full file: never the thumbnail -----------------------------------------

test('full file: always the url, never the thumbnail', () => {
  assert.equal(stillFullImageUri(WITH_THUMB), FULL);
  assert.equal(stillFullImageUri(OLD_PNG), FULL);
  assert.equal(stillFullImageUri({ thumbnailPortraitUrl: THUMB }), null);
});

test('Viewing Window: the image is the full file, the thumbnail only its placeholder', () => {
  assert.deepEqual(stillViewingWindowSources(WITH_THUMB), { uri: FULL, placeholderUri: THUMB });
  assert.deepEqual(stillViewingWindowSources(OLD_PNG), { uri: FULL, placeholderUri: null });
  assert.deepEqual(stillViewingWindowSources({ thumbnailPortraitUrl: THUMB }), { uri: null, placeholderUri: THUMB });
});

test('thumbnail and full file are cached under different keys', () => {
  assert.equal(imageCacheKey(THUMB), 'img:Thumbnails/Thoughts/gita_2_47.webp');
  assert.equal(imageCacheKey(FULL), 'img:Thoughts/gita_2_47.jpg');
  assert.notEqual(imageCacheKey(THUMB), imageCacheKey(FULL));
});

// --- the screens: previews use the rule, full-file paths never read a thumbnail ---

test('hub tile, Home card and Search card show stills through useStillPreviewImage', () => {
  for (const file of [
    'src/components/molecules/WallpaperFeedCard/WallpaperFeedCard.tsx',
    'src/components/molecules/AutoplayFeedCard/AutoplayFeedCard.tsx',
    'src/components/molecules/FeedMedia/FeedMedia.tsx',
  ]) {
    const source = read(file);
    assert.match(source, /useStillPreviewImage\(feed\)/, `${file} uses the preview rule`);
    assert.doesNotMatch(source, /<FeedImage uri=\{feed\.url\}/, `${file} no longer shows feed.url directly`);
  }
});

test('Viewing Window: full file as the image, thumbnail only as the placeholder', () => {
  const source = read('src/components/molecules/ViewingWindowSheet/ViewingWindowSheet.tsx');
  assert.match(source, /stillViewingWindowSources\(feed\)/);
  assert.match(source, /uri=\{stillSources\.uri\}/);
  assert.match(source, /placeholderUri=\{stillSources\.placeholderUri\}/);
});

test('share, Set as Status and download never read a thumbnail for a still', () => {
  const share = read('src/utils/shareContent.ts');
  // The only thumbnail use in shareContent is for AUDIO shares (cover picture).
  assert.match(share, /if \(isAudio\) \{\s*const thumbnailUrl = getFeedThumbnailUrl\(feed\);/);
  assert.match(share, /downloadForShare\(feed\.url, feed\.mediaType, feedId\)/);
  assert.doesNotMatch(share, /thumbnailPortraitUrl|stillPreviewImageUri/);

  const save = read('src/utils/saveFeedToGallery.ts');
  assert.match(save, /FileSystem\.downloadAsync\(feed\.url, stagingUri\)/);
  assert.doesNotMatch(save, /thumbnail|stillPreviewImageUri/i);
});

test('audio and story covers are untouched (still getFeedThumbnailUrl, square crops)', () => {
  for (const file of [
    'src/components/molecules/RingtoneFeedCard/RingtoneFeedCard.tsx',
    'src/components/molecules/MantraFeedCard/MantraFeedCard.tsx',
    'src/components/molecules/StoryTile/StoryTile.tsx',
  ]) {
    const source = read(file);
    assert.match(source, /getFeedThumbnailUrl\(/, file);
    assert.doesNotMatch(source, /stillPreviewImage|useStillPreviewImage/, file);
  }
});
