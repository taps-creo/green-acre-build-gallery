import { beforeEach, describe, expect, it, vi } from 'vitest'
import { contactSubmissionSchema } from '@/lib/contact'
import { template } from '@/lib/email-templates/contact-owner-notification'

const send = vi.hoisted(() => vi.fn())
vi.mock('@/lib/email-templates/send-email', () => ({ sendTemplateEmail: send }))
import { notifyContactOwner } from '@/lib/contact-notification.server'

const input = contactSubmissionSchema.parse({ name: 'Test enquiry', email: 'test@example.com', phone: '+27 65 000 0000', type: 'Exhibition stand', budget: 'Under R50k', timeline: 'Flexible', description: 'Testing the owner notification', privacyAcknowledged: true })

describe('Contact owner notifications', () => {
  beforeEach(() => send.mockReset())
  it('fixes the destination to the Green Acre inbox', async () => {
    send.mockResolvedValue({ sent: true })
    await notifyContactOwner('request-123', input)
    expect(template.to).toBe('info@greenacredesigns.co.za')
    expect(send).toHaveBeenCalledWith('contact-owner-notification', 'info@greenacredesigns.co.za', expect.objectContaining({ idempotencyKey: 'contact-owner-notification-request-123', replyTo: 'test@example.com' }))
  })
  it('does not fail a saved enquiry when sending is unavailable', async () => {
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {})
    send.mockImplementation(() => { throw new Error('domain_not_verified') })
    const result = await notifyContactOwner('request-123', input)
    expect(result).toEqual({ sent: false, reason: 'send_unavailable' })
    warning.mockRestore()
  })
  it('does not retry a suppressed recipient', async () => {
    send.mockResolvedValue({ sent: false, reason: 'recipient_suppressed' })
    expect(await notifyContactOwner('request-123', input)).toEqual({ sent: false, reason: 'recipient_suppressed' })
    expect(send).toHaveBeenCalledTimes(1)
  })
})