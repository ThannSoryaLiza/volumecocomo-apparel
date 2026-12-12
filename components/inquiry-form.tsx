'use client'

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { categories, sizeGroups } from '@/lib/site-data'

const fieldClass =
  'w-full rounded-md border bg-card px-4 py-3 text-base outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20'

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-lg border bg-card p-10">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h2 className="font-display text-2xl font-bold">Thank you for your inquiry.</h2>
        <p className="leading-relaxed text-muted-foreground">
          This is a demonstration site, so your message was not sent. In the production version, our merchandising team would
          receive your request and reply within one business day.
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="font-semibold text-primary underline underline-offset-4">
          Send another inquiry
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
      className="flex flex-col gap-6 rounded-lg border bg-card p-8 md:p-10"
    >
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-bold">Request a quote</h2>
        <p className="text-sm text-muted-foreground">Fields marked * are required.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Full name *
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Company *
          <input name="company" required autoComplete="organization" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Email *
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Country
          <input name="country" autoComplete="country-name" className={fieldClass} />
        </label>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-medium">Product categories</legend>
        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <label key={c.slug} className="flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2.5 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground">
              <input type="checkbox" name="categories" value={c.slug} className="sr-only" />
              {c.name}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-medium">Size groups</legend>
        <div className="flex flex-wrap gap-3">
          {sizeGroups.map((g) => (
            <label key={g.name} className="flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2.5 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground">
              <input type="checkbox" name="sizes" value={g.name} className="sr-only" />
              {g.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2 text-sm font-medium">
        Estimated annual quantity
        <select name="quantity" className={fieldClass} defaultValue="">
          <option value="" disabled>
            Select a range
          </option>
          <option>Under 10,000 pcs</option>
          <option>10,000 – 50,000 pcs</option>
          <option>50,000 – 200,000 pcs</option>
          <option>200,000+ pcs</option>
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium">
        Project details *
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell us about your styles, target price, fabrics and timeline."
          className={fieldClass}
        />
      </label>

      <button
        type="submit"
        className="w-full rounded-md bg-primary px-6 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 md:w-fit"
      >
        Submit inquiry
      </button>
    </form>
  )
}
