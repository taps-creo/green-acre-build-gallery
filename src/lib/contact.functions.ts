import { createServerFn } from "@tanstack/react-start";
import { OWNER_NOTIFICATION_EMAIL, PRIVACY_VERSION, contactSubmissionSchema } from "./contact";

export const submitContactRequest = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count, error: limitError } = await supabaseAdmin
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email.toLowerCase())
      .gte("created_at", since);
    if (limitError) throw new Error("Unable to submit right now");
    if ((count ?? 0) >= 3)
      throw new Error("Please wait a few minutes before sending another request");

    const { data: row, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        name: data.name,
        company: data.company || null,
        email: data.email.toLowerCase(),
        phone: data.phone,
        project_type: data.type,
        budget: data.budget,
        timeline: data.timeline,
        description: data.description,
        privacy_acknowledged: true,
        privacy_version: PRIVACY_VERSION,
        notification_recipient: OWNER_NOTIFICATION_EMAIL,
      })
      .select("id")
      .single();
    if (error) throw new Error("Unable to submit right now");
    // The enquiry is saved, so a problem with the alert never fails the visitor's request.
    try {
      const { notifyWaitingEnquiries } = await import("./contact-notification.server");
      await notifyWaitingEnquiries();
    } catch {
      console.warn("Contact alert not sent:", row.id);
    }
    return { ok: true as const, id: row.id };
  });
