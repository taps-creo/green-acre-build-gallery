import { OWNER_NOTIFICATION_EMAIL, type ContactSubmission } from "./contact";

// Owner alerts are relayed by FormSubmit (no sender domain needed). The enquiry is
// already saved before this runs, so a relay failure never loses it.
export function buildOwnerAlert(id: string, data: ContactSubmission) {
  return {
    url: `https://formsubmit.co/ajax/${OWNER_NOTIFICATION_EMAIL}`,
    body: {
      _subject: `${data.name} made an enquiry about ${data.type}`,
      _template: "table",
      _captcha: "false",
      _replyto: data.email,
      Name: data.name,
      Company: data.company || "-",
      Email: data.email,
      Phone: data.phone,
      "Project type": data.type,
      Budget: data.budget,
      Timeline: data.timeline,
      Message: data.description,
      Reference: id,
    },
  };
}

export async function notifyContactOwner(id: string, data: ContactSubmission) {
  const { url, body } = buildOwnerAlert(id, data);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://greenacredesigns.co.za",
        Referer: "https://greenacredesigns.co.za/contact",
      },
      body: JSON.stringify(body),
    });
    const json = (await res.json().catch(() => ({}))) as {
      success?: string | boolean;
      message?: string;
    };
    if (!res.ok || String(json.success) !== "true") {
      console.warn(
        "Contact enquiry saved. Owner alert relay replied:",
        res.status,
        json.message ?? "",
      );
      return { sent: false as const };
    }
    return { sent: true as const };
  } catch {
    console.warn("Contact enquiry saved. Owner alert relay unreachable.");
    return { sent: false as const };
  }
}
