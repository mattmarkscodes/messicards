/** Static display copies are generated before development and production builds. */
export function cardPreviewPath(source: string, variant: 'thumbnail' | 'detail' = 'thumbnail'): string {
  if (!/^\/cards\/[^/]+\.(jpe?g|png|webp)$/i.test(source)) return source;
  const filename = source.slice('/cards/'.length).replace(/\.[^.]+$/, '');
  return `/card-previews/${filename}-${variant === 'detail' ? 1200 : 480}.webp`;
}
