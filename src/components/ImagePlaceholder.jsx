export default function ImagePlaceholder({ label = 'Product photo', tall = false }) {
  return (
    <div
      className={`image-placeholder${tall ? ' image-placeholder--tall' : ''}`}
      role="img"
      aria-label={`${label} placeholder`}
    >
      <span>PHOTO PLACEHOLDER</span>
      <strong>{label}</strong>
    </div>
  );
}
