'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLocale, useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

const makeSchema = (m: { name: string; email: string; message: string }) =>
  z.object({
    name: z.string().trim().min(2, m.name).max(80, m.name),
    email: z.string().trim().email(m.email).max(160, m.email),
    message: z.string().trim().min(10, m.message).max(4000, m.message),
    company: z.string().optional(),
  });

type Values = z.infer<ReturnType<typeof makeSchema>>;
type Status = 'idle' | 'sending' | 'success' | 'error' | 'notConfigured';

const inputClass =
  'w-full rounded-xl border border-line bg-tint/[0.03] px-4 py-3 text-bone outline-none transition-colors placeholder:text-mute/60 focus:border-accent-2/60 focus:bg-tint/[0.05] aria-[invalid=true]:border-danger/60';

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const locale = useLocale();
  const [status, setStatus] = useState<Status>('idle');

  const schema = useMemo(
    () => makeSchema({ name: t('errors.name'), email: t('errors.email'), message: t('errors.message') }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: Values) => {
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, locale }),
      });
      if (res.ok) {
        setStatus('success');
        reset();
      } else {
        setStatus(res.status === 503 ? 'notConfigured' : 'error');
      }
    } catch {
      setStatus('error');
    }
  };

  const feedback =
    status === 'success' ? t('success') : status === 'error' ? t('error') : status === 'notConfigured' ? t('notConfigured') : '';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="f-name" label={t('name')} error={errors.name?.message}>
          <input
            id="f-name"
            type="text"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'f-name-err' : undefined}
            className={inputClass}
            {...register('name')}
          />
        </Field>
        <Field id="f-email" label={t('email')} error={errors.email?.message}>
          <input
            id="f-email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'f-email-err' : undefined}
            className={inputClass}
            {...register('email')}
          />
        </Field>
      </div>

      <Field id="f-message" label={t('message')} error={errors.message?.message}>
        <textarea
          id="f-message"
          rows={5}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'f-message-err' : undefined}
          className={cn(inputClass, 'resize-none')}
          {...register('message')}
        />
      </Field>

      {/* Honeypot: invisível para pessoas, bots costumam preencher */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="f-company">Company</label>
        <input id="f-company" tabIndex={-1} autoComplete="off" {...register('company')} />
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-1">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex items-center gap-2 rounded-xl bg-bone px-5 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          {status === 'sending' ? t('sending') : t('send')}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>
        <p
          role="status"
          aria-live="polite"
          className={cn(
            'max-w-[32ch] text-sm transition-opacity duration-500',
            feedback ? 'opacity-100' : 'opacity-0',
            status === 'success' ? 'text-emerald-400' : 'text-danger',
          )}
        >
          {feedback}
        </p>
      </div>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm text-mute">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
