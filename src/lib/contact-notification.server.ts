import { notifyOwner } from "@lovable.dev/email-js";
import type { ContactSubmission } from "./contact";

export function buildOwnerAlert(id: string, data: ContactSubmission) {
  return {
    subject: "New contact form enquiry",
    replyTo: data.email,
    text: [
      `Name: ${data.name}`,
      `Company: ${data.company || "-"}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Project type: ${data.type}`,
      `Budget: ${data.budget}`,
      `Timeline: ${data.timeline}`,
      `Reference: ${id}`,
      "",
      data.description,
    ].join("\n"),
  };
}

export async function notifyContactOwner(id: string, data: ContactSubmission) {
  const alert = buildOwnerAlert(id, data);
  return notifyOwner(alert, {
    apiKey: process.env["LOVABLE_API_KEY"] ?? "",
    idempotencyKey: `contact-${id}`,
  });
}
