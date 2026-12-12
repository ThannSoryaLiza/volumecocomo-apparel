import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Compliance',
  description:
    'Inline and final AQL inspection, measurement control for Missy, Petite and Plus sizes, and responsible, audited production at VolumenCocomo Apparel.',
}

const checkpoints = [
  { stage: 'Incoming materials', text: 'Four-point fabric inspection, shade banding, shrinkage and colorfastness testing before any fabric is approved for cutting.' },
  { stage: 'Cutting', text: 'Ply count, marker accuracy and panel measurements are verified, and every bundle is ticketed for traceability.' },
  { stage: 'Inline sewing', text: 'Roving inspectors audit each operator using a traffic-light system, catching issues within the first hour of production.' },
  { stage: 'End of line', text: 'Every garment is inspected for workmanship and measured at key points against the approved size-group spec.' },
  { stage: 'Final audit', text: 'AQL 2.5 inspection by our independent QA team before shipment, with third-party inspections welcomed.' },
]

const compliance = [
  { title: 'Social compliance', text: 'Regular independent social audits, fair wage policies, freedom of association and zero tolerance for child or forced labor.' },
  { title: 'Health & safety', text: 'Fire-safety systems, clearly marked exits, regular drills, on-site clinic and trained first-aid teams on every floor.' },
  { title: 'Environment', text: 'Rooftop solar, LED lighting, fabric waste recycling programs and responsible chemical management.' },
  { title: 'Product safety', text: 'Needle and metal detection, restricted-substance testing and labeling that meets destination-market regulations.' },
]

export default function CompliancePage() {
  return (
    <>
      <PageHero
        eyebrow="Quality & compliance"
        title="Quality is measured at every step, not just at the end."
        description="Our quality system is designed to prevent defects rather than find them. Combined with audited, responsible production, it gives our partners confidence in every shipment."
        image="/images/quality-inspection.png"
        imageAlt="Quality inspector measuring a finished blouse"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Quality system" title="Five checkpoints between fabric and carton." />
          <p className="leading-relaxed text-muted-foreground">
            A garment that fails at final inspection has already cost time, fabric and labor. That is why our quality team works
            alongside production from the moment materials arrive. Each checkpoint has clear standards, trained inspectors and recorded
            results, so problems are identified early and corrected at the source.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Measurement control is especially important for a factory working across three size groups. We maintain separate
            approved spec sheets and tolerance tables for Missy, Petite and Plus, and inspectors check against the correct sheet
            for every bundle.
          </p>
          <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-lg">
            <Image src="/images/quality-inspection.png" alt="Inspector checking garment measurements against a spec sheet" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
        <ol className="flex flex-col gap-4 self-center">
          {checkpoints.map((c, index) => (
            <li key={c.stage} className="flex gap-5 rounded-lg border bg-card p-6">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground">
                {index + 1}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-lg font-bold">{c.stage}</h3>
                <p className="leading-relaxed text-muted-foreground">{c.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-secondary py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 lg:px-8">
          <SectionHeading
            eyebrow="Responsible production"
            title="A supply chain you can stand behind."
            description="We welcome brand audits and maintain open, documented policies covering our people, our facility and our environmental footprint."
            align="center"
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {compliance.map((c) => (
              <li key={c.title} className="flex flex-col gap-3 rounded-lg bg-card p-7">
                <span className="h-1 w-10 bg-accent" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold">{c.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Image src="/images/team.png" alt="VolumenCocomo team members" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Certifications" title="Independently audited, openly shared." />
          <p className="leading-relaxed text-muted-foreground">
            Our facility is regularly reviewed under internationally recognized social and environmental programs. Audit reports and
            certificates are available to qualified partners on request, and we are happy to host brand compliance teams on site.
          </p>
          <ul className="flex flex-wrap gap-3">
            {['Social audit program', 'Environmental management', 'OEKO-TEX® fabrics available', 'Better Factories participation'].map((label) => (
              <li key={label} className="rounded-md border-2 border-dashed border-primary/30 px-4 py-2 text-sm font-medium">
                {label}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted-foreground">Certification names shown are sample placeholders for this demonstration site.</p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
