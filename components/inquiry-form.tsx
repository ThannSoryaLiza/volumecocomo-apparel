'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { categories, sizeGroups } from '@/lib/site-data'

const fieldClass =
  'w-full rounded-lg border border-border bg-background px-4 py-3 text-base outline-none transition-all focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/15'

type FormErrors = {
  name?: string
  company?: string
  email?: string
  message?: string
}

export function InquiryForm() {
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  function validateValues(form: HTMLFormElement) {
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const company = String(formData.get('company') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const nextErrors: FormErrors = {}

    if (!name) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!company) {
      nextErrors.company = 'Please enter your company name.'
    }
    if (!email) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!message) {
      nextErrors.message = 'Please provide project details.'
    }

    setErrors(nextErrors)
    return nextErrors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateValues(event.currentTarget)

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidName = (['name', 'company', 'email', 'message'] as const).find(
        (field) => nextErrors[field],
      )
      const firstInvalidField =
        firstInvalidName &&
        event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalidName}"]`)
      firstInvalidField?.focus()
      return
    }

    setSubmitted(true)
  }

  function clearError(field: keyof FormErrors) {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  if (submitted) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-8 shadow-sm sm:p-10">
        <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h2 className="font-display text-2xl font-bold">Thank you for your inquiry.</h2>
        <p className="leading-relaxed text-muted-foreground">
          This is a demonstration site, so your message was not sent. In the production version, our merchandising team would
          receive your request and reply within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setErrors({})
            setSubmitted(false)
          }}
          className="font-semibold text-primary underline underline-offset-4"
        >
          Send another inquiry
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8 md:p-10"
    >
      <div className="flex flex-col gap-2">
        <span className="h-1 w-12 bg-accent" aria-hidden="true" />
        <h2 className="font-display text-2xl font-bold">Request a quote</h2>
        <p className="text-sm text-muted-foreground">Fields marked * are required.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium">
          Full name *
          <input
            name="name"
            required
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            onChange={() => clearError('name')}
            className={`${fieldClass} ${errors.name ? 'border-red-600' : ''}`}
          />
          {errors.name && <span id="name-error" className="text-xs text-red-600">{errors.name}</span>}
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Company *
          <input
            name="company"
            required
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'company-error' : undefined}
            onChange={() => clearError('company')}
            className={`${fieldClass} ${errors.company ? 'border-red-600' : ''}`}
          />
          {errors.company && <span id="company-error" className="text-xs text-red-600">{errors.company}</span>}
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Email *
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            onChange={() => clearError('email')}
            className={`${fieldClass} ${errors.email ? 'border-red-600' : ''}`}
          />
          {errors.email && <span id="email-error" className="text-xs text-red-600">{errors.email}</span>}
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium">
          Country
          <input name="country" autoComplete="country-name" className={fieldClass} />
        </label>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-sm font-medium">Product categories</legend>
        <div className="flex flex-wrap gap-2.5">
          {categories.map((c) => (
            <label
              key={c.slug}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium transition-all hover:border-primary/40 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:shadow-xs"
            >
              <input type="checkbox" name="categories" value={c.slug} className="sr-only" />
              {c.name}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-sm font-medium">Size groups</legend>
        <div className="flex flex-wrap gap-2.5">
          {sizeGroups.map((g) => (
            <label
              key={g.name}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium transition-all hover:border-primary/40 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:checked]:shadow-xs"
            >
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
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          onChange={() => clearError('message')}
          className={`${fieldClass} ${errors.message ? 'border-red-600' : ''}`}
        />
        {errors.message && <span id="message-error" className="text-xs text-red-600">{errors.message}</span>}
      </label>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow md:w-fit"
      >
        Submit inquiry <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}
