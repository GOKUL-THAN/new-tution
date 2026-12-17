// Delivery status is not persisted: the Enquiry model has no WhatsApp status columns.
export interface WhatsAppEnquiry {
  id: string;
  referenceNo: string;
  name: string;
  parentName?: string | null;
  phone?: string | null;
  whatsappNumber?: string | null;
  email?: string | null;
  studentClass?: string | null;
  interest?: string | null;
  subject?: string | null;
  learningMode?: string | null;
  learningFormat?: string | null;
  message?: string | null;
  source?: string | null;
  sourcePage?: string | null;
  createdAt: Date;
}

const ACADEMY_WHATSAPP = (process.env.WHATSAPP_ADMIN_NUMBER?.replace(/\D/g, '')) || '919597437333';

function formatSubmittedAt(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata',
  }).format(date);
}

export function buildWhatsAppEnquiryMessage(enquiry: WhatsAppEnquiry): string {
  const learningMode = enquiry.learningMode || enquiry.learningFormat || 'Not specified';
  const lines: (string | null)[] = [
    'NEW ENQUIRY - Global Minds Academy',
    '',
    `Ref: ${enquiry.referenceNo}`,
    `Student: ${enquiry.name}`,
    enquiry.parentName ? `Parent: ${enquiry.parentName}` : null,
    `Mobile: ${enquiry.phone || 'Not provided'}`,
    enquiry.whatsappNumber && enquiry.whatsappNumber !== enquiry.phone ? `WhatsApp: ${enquiry.whatsappNumber}` : null,
    enquiry.email ? `Email: ${enquiry.email}` : null,
    `Class: ${enquiry.studentClass || 'Not specified'}`,
    `Interest: ${enquiry.interest || 'General enquiry'}`,
    enquiry.subject ? `Subject: ${enquiry.subject}` : null,
    `Mode: ${learningMode}`,
    enquiry.message ? `Message: ${enquiry.message}` : null,
    `Source: ${enquiry.sourcePage || enquiry.source || 'Website'}`,
    `Received: ${formatSubmittedAt(enquiry.createdAt)}`,
    '',
    'Please follow up within 2 hours.',
  ];
  return lines.filter((l): l is string => l !== null).join('\n');
}

export function buildWhatsAppLink(enquiry: WhatsAppEnquiry, academyNumber = ACADEMY_WHATSAPP): string {
  const message = buildWhatsAppEnquiryMessage(enquiry);
  return `https://wa.me/${academyNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppConfiguration() {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim();
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim();
  const adminNumber = ACADEMY_WHATSAPP;
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
  const templateLanguage = process.env.WHATSAPP_TEMPLATE_LANGUAGE?.trim() || 'en';
  return { configured: Boolean(accessToken && phoneNumberId && adminNumber), accessToken, phoneNumberId, adminNumber, templateName, templateLanguage };
}

export async function sendWhatsAppEnquiryNotification(enquiry: WhatsAppEnquiry): Promise<{
  sent: boolean;
  status: 'SENT' | 'FAILED' | 'NOT_CONFIGURED' | 'LINK_READY';
  whatsappLink: string;
  error?: string;
}> {
  const whatsappLink = buildWhatsAppLink(enquiry);

  const config = getWhatsAppConfiguration();

  if (config.configured && config.accessToken && config.phoneNumberId) {
    try {
      const url = `https://graph.facebook.com/v22.0/${config.phoneNumberId}/messages`;
      const body: Record<string, unknown> = config.templateName
        ? { messaging_product: 'whatsapp', to: config.adminNumber, type: 'template', template: { name: config.templateName, language: { code: config.templateLanguage } } }
        : { messaging_product: 'whatsapp', to: config.adminNumber, type: 'text', text: { preview_url: false, body: buildWhatsAppEnquiryMessage(enquiry) } };

      const response = await fetch(url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${config.accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const result = await response.json().catch(() => ({})) as { messages?: Array<{ id?: string }>; error?: { message?: string } };

      if (response.ok) {
        return { sent: true, status: 'SENT', whatsappLink };
      }
      const errMsg = typeof result?.error?.message === 'string' ? result.error.message : `HTTP ${response.status}`;
      return { sent: false, status: 'FAILED', whatsappLink, error: errMsg };
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : 'Unknown error';
      return { sent: false, status: 'FAILED', whatsappLink, error: errMsg };
    }
  }

  return { sent: false, status: config.configured ? 'LINK_READY' : 'NOT_CONFIGURED', whatsappLink };
}