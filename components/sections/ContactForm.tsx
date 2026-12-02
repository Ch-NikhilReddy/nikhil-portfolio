'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { contactSchema } from '@/lib/contact-schema';
import type { ContactInput } from '@/lib/contact-schema';
import { person } from '@/lib/site';

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const inputClass =
  'w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-3 text-silver placeholder:text-steel focus-visible:border-amber-accent';

const initialValues: ContactInput = { name: '', email: '', message: '' };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<string | null>(null);

  function updateField(field: keyof ContactInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === 'string' && !(field in nextErrors)) {
          nextErrors[field as keyof ContactInput] = issue.message;
        }
      }
      setErrors(nextErrors);
      setNotice('Please fix the highlighted fields.');
      return;
    }

    setErrors({});
    const subject = `Portfolio enquiry from ${result.data.name}`;
    const body = `${result.data.message}\n\nFrom: ${result.data.name} <${result.data.email}>`;
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice(`Your email app should open with the message ready. If it does not, write to ${person.email} directly.`);
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="glass grid gap-5 rounded-3xl p-6 sm:p-8">
      <div className="grid gap-2">
        <label htmlFor="contact-name" className="text-sm text-silver">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(event) => updateField('name', event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          className={inputClass}
        />
        {errors.name && (
          <p id="contact-name-error" className="text-sm text-amber-accent">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <label htmlFor="contact-email" className="text-sm text-silver">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) => updateField('email', event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          className={inputClass}
        />
        {errors.email && (
          <p id="contact-email-error" className="text-sm text-amber-accent">
            {errors.email}
          </p>
        )}
      </div>

      <div className="grid gap-2">
        <label htmlFor="contact-message" className="text-sm text-silver">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => updateField('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={inputClass}
        />
        {errors.message && (
          <p id="contact-message-error" className="text-sm text-amber-accent">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="justify-self-start rounded-full bg-amber-accent px-6 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
      >
        Send message
      </button>

      <p role="status" aria-live="polite" className="min-h-6 text-sm text-steel">
        {notice}
      </p>
    </form>
  );
}
