import { OWNER_NOTIFICATION_EMAIL, type ContactSubmission } from './contact'
import { sendTemplateEmail } from './email-templates/send-email'

// A saved enquiry remains successful even while DNS or delivery is unavailable.
export async function notifyContactOwner(id: string, data: ContactSubmission) {
  try {
    return await sendTemplateEmail('contact-owner-notification', OWNER_NOTIFICATION_EMAIL, {
      idempotencyKey: `contact-owner-notification-${id}`,
      replyTo: data.email,
      templateData: {
        reference: id, name: data.name, company: data.company, email: data.email,
        phone: data.phone, projectType: data.type, budget: data.budget,
        timeline: data.timeline, description: data.description,
      },
    })
  } catch {
    // Never expose the enquiry or recipient details in logs.
    console.warn('Contact enquiry saved. Owner email was not accepted for sending.')
    return { sent: false as const, reason: 'send_unavailable' as const }
  }
}