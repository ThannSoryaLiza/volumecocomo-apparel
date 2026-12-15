import Image from 'next/image'

export type CertificationCardProps = {
  image: string
  alt: string
}

export function CertificationCard({ image, alt }: CertificationCardProps) {
  return (
    <li className="flex items-center justify-center rounded-lg border bg-card p-4 transition-shadow duration-300 hover:ring-4 hover:ring-secondary motion-reduce:transition-none">
      <div className="relative h-36 w-full">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 30vw, 100vw"
          className="object-contain"
        />
      </div>
    </li>
  )
}
