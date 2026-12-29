import { useServerFn } from "@tanstack/react-start";
import type { ContactSubmission } from "./contact";
import { submitContactRequest } from "./contact.functions";

/** Set only by scripts/build-afrihost.mjs. Empty on Lovable, which uses the server function. */
export const CONTACT_ENDPOINT: string = import.meta.env["VITE_CONTACT_ENDPOINT"] ?? "";

export async function postEnquiry(
  endpoint: string,
  data: ContactSubmission,
): Promise<{ id: string }> {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  const json = (await res.json().catch(() => null)) as { ok?: boolean; id?: string } | null;
  if (!res.ok || json?.ok !== true || !json.id) throw new Error("Unable to submit right now");
  return { id: json.id };
}

export function useSubmitEnquiry(): (data: ContactSubmission) => Promise<{ id: string }> {
  const viaServerFn = useServerFn(submitContactRequest);
  return CONTACT_ENDPOINT
    ? (data) => postEnquiry(CONTACT_ENDPOINT, data)
    : (data) => viaServerFn({ data });
}
