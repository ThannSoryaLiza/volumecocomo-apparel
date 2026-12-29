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
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-primary via-primary/85 to-primary/50"
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-18 sm:gap-6 sm:py-24 md:py-28 lg:px-8">
        <p className="rise inline-flex w-fit items-center gap-2.5 rounded-full border border-primary-foreground/15 bg-primary-foreground/10 px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="rise max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-6xl [animation-delay:100ms]">
          {title}
        </h1>
        <p className="rise max-w-2xl text-base leading-relaxed text-primary-foreground/85 text-pretty sm:text-lg [animation-delay:200ms]">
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
