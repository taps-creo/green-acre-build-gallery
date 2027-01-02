import { EmailAPIError } from "@lovable.dev/email-js";
import { OWNER_NOTIFICATION_EMAIL } from "./contact";
import { sendTemplateEmail } from "./email-templates/send-email";

const MAX_ATTEMPTS = 3;
/** Alerts sent in one request, so a backlog never keeps a visitor waiting long. */
const BATCH_SIZE = 10;

export interface SavedEnquiry {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string;
  project_type: string;
  budget: string;
  timeline: string;
  description: string;
}

/** Emails one saved enquiry to the business inbox. Never throws: the enquiry is already saved. */
export async function sendOwnerAlert(enquiry: SavedEnquiry): Promise<boolean> {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const result = await sendTemplateEmail(
        "contact-owner-notification",
        OWNER_NOTIFICATION_EMAIL,
        {
          // The same key on every attempt, so a retry never sends a second email.
          idempotencyKey: `contact-owner-notification-${enquiry.id}`,
          replyTo: enquiry.email,
          templateData: {
            reference: enquiry.id,
            name: enquiry.name,
            company: enquiry.company ?? "",
            email: enquiry.email,
            phone: enquiry.phone,
            projectType: enquiry.project_type,
            budget: enquiry.budget,
            timeline: enquiry.timeline,
            description: enquiry.description,
          },
        },
      );
      if (!result.sent) console.warn("Contact alert not sent:", enquiry.id, result.reason);
      return result.sent;
    } catch (error) {
      const api = error instanceof EmailAPIError ? error : null;
      const canRetry = api?.retryable === true && api.status !== 429 && attempt < MAX_ATTEMPTS;
      if (!canRetry) {
        // The id and code only: never log what the visitor wrote.
        console.warn("Contact alert not sent:", enquiry.id, api?.code ?? api?.status ?? "error");
        return false;
      }
      await new Promise((resolve) => setTimeout(resolve, 300 * attempt));
    }
  }
  return false;
}

/** Sends each waiting alert and records it. Stops at the first failure: the rest stay waiting. */
export async function deliverAlerts(
  waiting: SavedEnquiry[],
  markSent: (id: string) => Promise<void>,
) {
  for (const enquiry of waiting) {
    if (!(await sendOwnerAlert(enquiry))) return;
    await markSent(enquiry.id);
  }
}

/** Alerts the owner about the newest enquiry first, then any earlier one that never went out. */
export async function notifyWaitingEnquiries() {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("contact_submissions")
    .select("id, name, company, email, phone, project_type, budget, timeline, description")
    .is("owner_notified_at", null)
    .order("created_at", { ascending: false })
    .order("id")
    .limit(BATCH_SIZE);
  if (error) {
    console.warn("Contact alerts could not be read:", error.code);
    return;
  }
  await deliverAlerts(data, async (id) => {
    const { error: markError } = await supabaseAdmin
      .from("contact_submissions")
      .update({ owner_notified_at: new Date().toISOString() })
      .eq("id", id);
    if (markError) console.warn("Contact alert sent but not recorded:", id, markError.code);
  });
}
