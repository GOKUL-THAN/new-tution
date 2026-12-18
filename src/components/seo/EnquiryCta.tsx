import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { getContact } from '@/lib/content/server';
import { telHref, whatsappHref } from '@/lib/content/schema';

/** Server-rendered call-to-action that always shows the academy's current published contact details. */
export default async function EnquiryCta({ heading = 'Book a free demo class', text, topic }: { heading?: string; text?: string; topic?: string }) {
  const contact = await getContact();
  const message = `Hi, I would like to enquire about ${topic ?? 'classes'} at Global Minds Academy, Perumbakkam.`;
  return (
    <section className="section-padding bg-slate-50" aria-label="Enquire">
      <div className="container-wide max-w-3xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h2 className="section-title">{heading}</h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">{text ?? 'Speak to our academic counsellor about batches, fees and timings. The first demo class is free.'}</p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary w-full sm:w-auto">Send an enquiry</Link>
          <a href={whatsappHref(contact.whatsapp, message)} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full sm:w-auto"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp us</a>
          <a href={telHref(contact.phone)} className="btn-secondary w-full sm:w-auto"><Phone className="h-4 w-4" aria-hidden="true" />{contact.phone}</a>
        </div>
        <p className="mt-4 text-xs text-slate-500">{contact.address} · {contact.hours}</p>
      </div>
    </section>
  );
}
