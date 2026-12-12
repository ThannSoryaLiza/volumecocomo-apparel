import Image from 'next/image'

type PageHeroProps = {
  eyebrow: string
  title: string
  description: string
  image: string
  imageAlt: string
}

export function PageHero({ eyebrow, title, description, image, imageAlt }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-10 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-primary/55" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-24 md:py-32 lg:px-8">
        <p className="rise font-display text-sm font-semibold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
        <h1 className="rise max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl [animation-delay:100ms]">
          {title}
        </h1>
        <p className="rise max-w-2xl text-lg leading-relaxed text-primary-foreground/85 text-pretty [animation-delay:200ms]">
          {description}
        </p>
      </div>
      <div className="stitch-border" aria-hidden="true" />
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}) {
  return (
    <div className={align === 'center' ? 'mx-auto flex max-w-3xl flex-col items-center gap-4 text-center' : 'flex max-w-3xl flex-col gap-4'}>
      <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-primary">
        <span className="mr-3 inline-block h-0.5 w-8 bg-accent align-middle" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">{title}</h2>
      {description && <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{description}</p>}
    </div>
  )
}
