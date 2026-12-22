import React from 'react';
import { MEDIA_IMAGES } from '../data/mediaManifest';
import { assetSrcSet, assetUrl } from '../utils/assetUrl';

interface ResponsiveImageProps {
  id: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
  fit?: 'cover' | 'contain';
}

export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  id,
  alt,
  sizes = '(max-width: 768px) 92vw, 45vw',
  priority = false,
  className,
  style,
  fit = 'cover',
}) => {
  if (/^story-[1-6]$/.test(id)) {
    return <picture style={{display:'contents'}}>
      {!priority && <source type="image/avif" srcSet={assetUrl('/media/compact/'+id+'.avif')}/>}
      <img className={className} alt={alt} src={assetUrl('/media/original/'+id+'.jpg')}
        loading={priority?'eager':'lazy'} decoding="async" width="405" height="720"
        style={{width:'100%',height:'100%',objectFit:fit,...style}}/>
    </picture>;
  }
  const asset = MEDIA_IMAGES[id];
  if (!asset) return null;

  // Limit grid thumbnails to two display sizes. Priority images use the full source set.
  const widths = [400, 640].filter(w => asset.width >= Math.max(480, w));
  const compact = widths.map(w => assetUrl('/media/compact/'+id+'-'+w+'.avif')+' '+w+'w').join(', ');
  return (
    <picture className={className} style={{ display: 'block', width: '100%', height: '100%' }}>
      <source type="image/avif" srcSet={!priority && compact ? compact : assetSrcSet(asset.avifSrcSet)} sizes={sizes} />
      <source type="image/webp" srcSet={assetSrcSet(asset.webpSrcSet)} sizes={sizes} />
      <img
        src={assetUrl(asset.fallback)}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{
          width: '100%',
          height: '100%',
          objectFit: fit,
          display: 'block',
          ...style,
        }}
      />
    </picture>
  );
};
