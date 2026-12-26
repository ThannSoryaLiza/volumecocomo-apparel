'use client'

import Image, { type ImageProps } from 'next/image'
import { useEffect, useState } from 'react'

type PrintAssetImageProps = Omit<ImageProps, 'src'> & {
  src: string
  fallbackSrc?: string
}

export function PrintAssetImage({ src, fallbackSrc = '/placeholder.jpg', ...props }: PrintAssetImageProps) {
  const [imageSrc, setImageSrc] = useState(src)

  useEffect(() => {
    setImageSrc(src)
  }, [src])

  return (
    <Image
      {...props}
      src={imageSrc}
      onError={() => setImageSrc((currentSrc) => currentSrc === fallbackSrc ? currentSrc : fallbackSrc)}
    />
  )
}