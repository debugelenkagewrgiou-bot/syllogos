import Image from 'next/image'

export default function ImageBlock({
  className = '',
  alt = '',
  priority = false,
  src = '/images/dancers-hero.png',
  caption = 'ΕΝΔΕΙΚΤΙΚΗ ΦΩΤΟΓΡΑΦΙΑ · AI',
}) {
  return (
    <div className={`image-block ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        unoptimized={src.startsWith('http')}
        sizes="(max-width: 760px) 100vw, 60vw"
      />

      {caption && (
        <span className="photo-caption" aria-hidden="true">
          {caption}
        </span>
      )}
    </div>
  )
}