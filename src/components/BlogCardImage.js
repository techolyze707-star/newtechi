'use client';

import { useState } from 'react';
import Image from 'next/image';

const FALLBACK_IMAGE = '/og-image.png';

/**
 * Client wrapper around next/image that falls back to the local OG image
 * when an external cover image URL fails to load.
 */
export default function BlogCardImage({ src, alt, sizes, className }) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_IMAGE);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE);
        }
      }}
    />
  );
}
