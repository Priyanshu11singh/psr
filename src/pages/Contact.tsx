import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { MapPin, Phone, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { site, whatsappLink } from '../config/site';

const formSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  phone: z
    .string()
    .min(7, 'Please enter a valid phone number')
    .regex(/^[+\d][\d\s-]{6,}$/, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  message: z.string().min(10, 'Please tell us a little more (at least 10 characters)'),
  // Honeypot: real users never fill this; bots do.
  website: z.string().max(0).optional(),
});

type FormData = z.infer<typeof formSchema>;
type Status = 'idle' | 'success' | 'error';

const inputClass =
  'w-full px-4 py-3 text-base rounded-md border border-brand-gray/30 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:border-transparent transition-shadow';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) });

  const onSubmit = async (data: FormData) => {
    setStatus('idle');
    if (data.website) return; // bot

    if (!site.formEndpoint) {
      setStatus('error');
      return;
    }

    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: 'c2d9ac17-3581-4b63-9a25-95c95f498a47',
          name: data.name,
          phone: data.phone,
          email: data.email,
          company: data.company,
          message: data.message,
          subject: `New website enquiry from ${data.name}`,
        }),
      });
      if (!res.ok) throw new Error(`Form service responded ${res.status}`);
      const result = (await res.json()) as { success?: boolean };
      if (result.success === false) throw new Error('Form submission failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  const err = (id: string, msg?: string) =>
    msg ? (
      <p id={`${id}-error`} role="alert" className="text-red-600 text-sm mt-1">
        {msg}
      </p>
    ) : null;

  return (
    <div className="pt-24 pb-16 bg-brand-light min-h-screen">
      <div className="container-custom py-8 md:py-12">
        <div className="text-center mb-10 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-4">Contact Our Team</h1>
          <p className="text-brand-gray text-base sm:text-lg max-w-2xl mx-auto">
            Planning a new kitchen or upgrading an existing one? Tell us what you need and we'll get back to you with a
            quote, a layout suggestion, or a service visit.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 bg-brand-white rounded-xl shadow-sm overflow-hidden">
          {/* Contact Info */}
          <div className="bg-brand-navy text-brand-white p-6 sm:p-10 lg:col-span-1">
            <h2 className="text-2xl font-heading font-bold mb-6 sm:mb-8">Get in touch</h2>
            <ul className="space-y-6 sm:space-y-8">
              <li className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-brand-orange shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-bold mb-1">Address</h3>
                  <p className="text-brand-white/80 break-words">
                    {site.addressLines.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < site.addressLines.length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-brand-orange shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-bold mb-1">Phone / WhatsApp</h3>
                  <p className="text-brand-white/80">
                    <a href={`tel:${site.phoneTel}`} className="min-h-[44px] inline-flex items-center hover:text-brand-orange transition-colors">
                      {site.phoneDisplay}
                    </a>
                  </p>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center text-sm font-semibold text-[#FFAB5E] hover:underline"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-brand-orange shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <p className="text-brand-white/80 break-all">
                    <a href={`mailto:${site.email}`} className="min-h-[44px] inline-flex items-center hover:text-brand-orange transition-colors">
                      {site.email}
                    </a>
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-10 lg:col-span-2">
            <h2 className="text-2xl font-heading font-bold text-brand-navy mb-6">Send us a message</h2>

            {status === 'success' && (
              <div role="status" className="mb-6 flex items-start gap-3 rounded-md bg-green-50 border border-green-200 p-4 text-green-800">
                <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
                <p>Thank you! Your message has been sent. Our team will contact you shortly.</p>
              </div>
            )}
            {status === 'error' && (
              <div role="alert" className="mb-6 flex items-start gap-3 rounded-md bg-red-50 border border-red-200 p-4 text-red-800">
                <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  Sorry, we couldn't send your message. Please call{' '}
                  <a className="font-semibold underline" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>, message us on{' '}
                  <a className="font-semibold underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>, or email{' '}
                  <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brand-navy mb-2">Full Name *</label>
                  <input id="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} className={inputClass} placeholder="Your name" />
                  {err('name', errors.name?.message)}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-navy mb-2">Phone Number *</label>
                  <input id="phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} {...register('phone')} className={inputClass} placeholder="+91 98765 43210" />
                  {err('phone', errors.phone?.message)}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-brand-navy mb-2">Email Address *</label>
                  <input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} className={inputClass} placeholder="you@company.com" />
                  {err('email', errors.email?.message)}
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-brand-navy mb-2">Company / Business Name</label>
                  <input id="company" autoComplete="organization" {...register('company')} className={inputClass} placeholder="Hotel, restaurant, hospital…" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-brand-navy mb-2">How can we help? *</label>
                <textarea id="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} className={inputClass} placeholder="Tell us about your kitchen, the equipment you need, and your location." />
                {err('message', errors.message?.message)}
              </div>

              <button type="submit" disabled={isSubmitting} className="btn-primary w-full md:w-auto sm:min-w-[200px] disabled:opacity-60">
                {isSubmitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        {site.mapEmbedUrl && (
          <div className="mt-12 rounded-xl overflow-hidden shadow-sm bg-white">
            <iframe title="PSR Equipment location" src={site.mapEmbedUrl} className="w-full h-[380px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        )}
      </div>
    </div>
  );
}
