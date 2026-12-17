'use client';

import { createContext, useContext, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { DEFAULT_CONTACT, telHref, whatsappHref, type ContactDetails } from '@/lib/content/schema';

const ContactContext = createContext<ContactDetails>(DEFAULT_CONTACT);
const InterestContext = createContext<string[]>([]);
export const useInterests = () => useContext(InterestContext);

export function ContactProvider({ contact, interests, children }: { contact: ContactDetails; interests: string[]; children: ReactNode }) {
  return (
    <ContactContext.Provider value={contact}>
      <InterestContext.Provider value={interests}>{children}</InterestContext.Provider>
    </ContactContext.Provider>
  );
}

export const useContact = () => useContext(ContactContext);

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export const PhoneText = () => <>{useContact().phone}</>;
export const EmailText = () => <>{useContact().email}</>;
export const AddressText = () => <>{useContact().address}</>;
export const CityText = () => <>{useContact().city}</>;

export function PhoneLink({ children, ...props }: LinkProps) {
  const { phone } = useContact();
  return <a {...props} href={telHref(phone)}>{children ?? phone}</a>;
}

export function EmailLink({ children, ...props }: LinkProps) {
  const { email } = useContact();
  return <a {...props} href={`mailto:${email}`}>{children ?? email}</a>;
}

export function WhatsAppLink({ children, ...props }: LinkProps) {
  const { whatsapp } = useContact();
  return <a {...props} href={whatsappHref(whatsapp)}>{children}</a>;
}

export const HoursText = () => <>{useContact().hours}</>;

export function MapLink({ children, ...props }: LinkProps) {
  return <a {...props} href={useContact().mapUrl} target="_blank" rel="noopener noreferrer">{children}</a>;
}
