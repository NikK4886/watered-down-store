import { useEffect, useState } from 'react';

export default function ImagePlaceholder({
  src,
  alt,
  label = 'Product photo',
  tall = false,
  fit = 'cover',
  priority = false,
  objectPosition = 'center',
}) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [src]);

  const hasImage = Boolean(src) && !imageFailed;
  const className = [
    'image-placeholder',
    tall ? 'image-placeholder--tall' : '',
    hasImage ? 'image-placeholder--photo' : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (!hasImage) {
    return (
      <div
        className={className}
        role="img"
        aria-label={`${label} placeholder`}
      >
        <span>PHOTO PLACEHOLDER</span>
        <strong>{label}</strong>
      </div>
    );
  }

  return (
    <div className={className}>
      <img
        className={`image-placeholder__image image-placeholder__image--${fit}`}
        src={src}
        alt={alt || label}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setImageFailed(true)}
        style={{ objectPosition }}
      />
    </div>
  );
}
