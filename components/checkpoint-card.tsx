import Image from 'next/image'

export type CheckpointPhoto = {
  title: string
  image: string
  alt: string
}

export type Checkpoint = {
  stage: string
  text: string
  photos: CheckpointPhoto[]
}

export function CheckpointCard({ checkpoint, index }: { checkpoint: Checkpoint; index: number }) {
  const photoGridColumns =
    checkpoint.photos.length === 1
      ? 'grid-cols-1'
      : 'grid-cols-1 sm:grid-cols-3'

  return (
    <li className="flex h-full gap-5 rounded-lg border bg-card p-6">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground">
        {index + 1}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <h3 className="font-display text-lg font-bold">{checkpoint.stage}</h3>
        <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{checkpoint.text}</p>
        <ul className={`grid ${photoGridColumns} gap-3`} aria-label={`${checkpoint.stage} photos`}>
          {checkpoint.photos.map((photo, photoIndex) => (
            <li key={`${photo.image}-${photoIndex}`} aria-label={photo.title}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes={
                    checkpoint.photos.length > 1
                      ? '(min-width: 640px) 30vw, 100vw'
                      : '(min-width: 768px) 40vw, 100vw'
                  }
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}
