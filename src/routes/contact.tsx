import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { contact, mood, services } from "@/lib/site-data";
import { Container, PageHero } from "@/components/site/Sections";
import { SweepButton } from "@/components/site/Buttons";
import { Button } from "@/components/ui/button";
import { contactSubmissionSchema } from "@/lib/contact";
import { submitContactRequest } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Request a Quote | Green Acre Designs" },
      {
        name: "description",
        content:
          "Call +27 65 909 3371 or request a quote for your exhibition stand | stage or retail build. Prism Business Park | Fourways | Johannesburg.",
      },
      { property: "og:title", content: "Keep in touch | Green Acre Designs" },
      {
        property: "og:description",
        content: "Request a quote for your next exhibition stand | stage or retail space.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const step1 = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().max(100).optional(),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
});
const step2 = z.object({ type: z.string().min(1, "Choose a project type") });
const step3 = z.object({
  budget: z.string().min(1, "Choose a budget range"),
  timeline: z.string().min(1, "Choose a timeline"),
  description: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
});
type Data = Record<string, string>;

function Field({
  label,
  name,
  data,
  set,
  errors,
  type = "text",
  as,
}: {
  label: string;
  name: string;
  data: Data;
  set: (k: string, v: string) => void;
  errors: Data;
  type?: string;
  as?: "textarea";
}) {
  const cls = cn(
    "mt-2 w-full border-b bg-transparent py-3 text-lg outline-none transition-colors focus:border-primary",
    errors[name] && "border-destructive",
  );
  return (
    <label className="block">
      <span className="eyebrow text-muted-foreground">{label}</span>
      {as === "textarea" ? (
        <textarea
          rows={4}
          className={cls}
          value={data[name] ?? ""}
          onChange={(e) => set(name, e.target.value)}
          aria-invalid={!!errors[name]}
        />
      ) : (
        <input
          type={type}
          className={cls}
          value={data[name] ?? ""}
          onChange={(e) => set(name, e.target.value)}
          aria-invalid={!!errors[name]}
        />
      )}
      <AnimatePresence>
        {errors[name] && (
          <motion.span
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-1 block text-sm text-destructive"
          >
            {errors[name]}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function Choice({
  options,
  value,
  onChange,
}: {
  options: string[];
  value?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {options.map((o) => (
        <Button
          variant="outline"
          type="button"
          key={o}
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={cn(
            "h-auto whitespace-normal px-4 py-2.5 text-sm transition-all active:scale-95",
            value === o
              ? "border-primary bg-primary text-primary-foreground"
              : "hover:border-foreground",
          )}
        >
          {o}
        </Button>
      ))}
    </div>
  );
}

function QuoteForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>({});
  const [errors, setErrors] = useState<Data>({});
  const [loading, setLoading] = useState(false);
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [website, setWebsite] = useState("");
  const [submissionError, setSubmissionError] = useState("");
  const [requestId, setRequestId] = useState("");
  const sendRequest = useServerFn(submitContactRequest);
  const set = (k: string, v: string) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };
  const schemas = [step1, step2, step3];
  const validate = () => {
    const r = schemas[step].safeParse(data);
    if (r.success) return true;
    const e: Data = {};
    r.error.issues.forEach((i) => {
      e[String(i.path[0])] = i.message;
    });
    setErrors(e);
    return false;
  };
  const next = async () => {
    if (!validate()) return;
    if (step < 2) return setStep(step + 1);
    const parsed = contactSubmissionSchema.safeParse({ ...data, privacyAcknowledged, website });
    if (!parsed.success) {
      setSubmissionError(
        privacyAcknowledged
          ? "Please check your details. The phone number must contain only phone characters."
          : "Please acknowledge the privacy notice before submitting.",
      );
      return;
    }
    setSubmissionError("");
    setLoading(true);
    try {
      const result = await sendRequest({ data: parsed.data });
      setRequestId(result.id);
      setStep(3);
    } catch {
      setSubmissionError(
        "Your request could not be submitted. Please try again later or contact us at info@greenacredesigns.co.za.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border bg-card p-5 sm:p-8 md:p-12">
      <label className="sr-only" aria-hidden="true">
        Website
        <input
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </label>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Step {Math.min(step + 1, 4)} of 4</span>
        <span>{["Your details", "Project type", "Project scope", "Done"][step]}</span>
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-secondary">
        <motion.div
          className="h-full bg-accent"
          animate={{ width: `${((step + 1) / 4) * 100}%` }}
          transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
        />
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4 }}
          className="mt-10 space-y-8"
        >
          {step === 0 && (
            <>
              <Field label="Name" name="name" {...{ data, set, errors }} />
              <Field label="Company" name="company" {...{ data, set, errors }} />
              <Field label="Email" name="email" type="email" {...{ data, set, errors }} />
              <Field label="Phone" name="phone" type="tel" {...{ data, set, errors }} />
            </>
          )}
          {step === 1 && (
            <div>
              <span className="eyebrow text-muted-foreground">Project type</span>
              <Choice
                options={services.map((s) => s.title)}
                value={data.type}
                onChange={(v) => set("type", v)}
              />
              {errors.type && (
                <p role="alert" className="mt-2 text-sm text-destructive">
                  {errors.type}
                </p>
              )}
            </div>
          )}
          {step === 2 && (
            <>
              <div>
                <span className="eyebrow text-muted-foreground">Budget range</span>
                <Choice
                  options={["Under R50k", "R50k – R150k", "R150k – R500k", "R500k+"]}
                  value={data.budget}
                  onChange={(v) => set("budget", v)}
                />
                {errors.budget && (
                  <p role="alert" className="mt-2 text-sm text-destructive">
                    {errors.budget}
                  </p>
                )}
              </div>
              <div>
                <span className="eyebrow text-muted-foreground">Timeline</span>
                <Choice
                  options={["Under 1 month", "1 – 3 months", "3 – 6 months", "Flexible"]}
                  value={data.timeline}
                  onChange={(v) => set("timeline", v)}
                />
                {errors.timeline && (
                  <p role="alert" className="mt-2 text-sm text-destructive">
                    {errors.timeline}
                  </p>
                )}
              </div>
              <Field
                label="Project description"
                name="description"
                as="textarea"
                {...{ data, set, errors }}
              />
              <div className="border-t pt-6 text-sm leading-relaxed text-muted-foreground">
                <p>
                  We use your details to respond to your enquiry and prepare a quotation. Your
                  request is stored securely. Required fields are needed to process the request.
                  Please do not include sensitive personal information.
                </p>
                <p className="mt-3">
                  Submitting this form does not confirm a booking or create a contract. It does not
                  subscribe you to marketing. See our{" "}
                  <Link
                    to="/privacy-policy"
                    className="text-foreground underline underline-offset-4"
                  >
                    Privacy Policy
                  </Link>{" "}
                  and{" "}
                  <Link to="/terms-of-use" className="text-foreground underline underline-offset-4">
                    Terms & Disclaimer
                  </Link>
                  .
                </p>
                <label className="mt-5 flex items-start gap-3 text-foreground">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 shrink-0 accent-primary"
                    checked={privacyAcknowledged}
                    onChange={(e) => {
                      setPrivacyAcknowledged(e.target.checked);
                      setSubmissionError("");
                    }}
                  />
                  <span>
                    I have read the privacy notice and understand how my enquiry details will be
                    used.
                  </span>
                </label>
              </div>
            </>
          )}
          {step === 3 && (
            <div className="py-10 text-center">
              <svg viewBox="0 0 52 52" className="mx-auto h-24 w-24" aria-hidden>
                <motion.circle
                  cx="26"
                  cy="26"
                  r="24"
                  fill="none"
                  className="stroke-accent"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7 }}
                />
                <motion.path
                  d="M15 27l7 7 15-15"
                  fill="none"
                  className="stroke-primary"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.6, duration: 0.5 }}
                />
              </svg>
              <h3 className="mt-8 text-4xl">Thank you {data.name?.split(" ")[0]}.</h3>
              <p className="mt-3 text-muted-foreground">
                Your request has been saved. Someone from our team will be in touch.
              </p>
              <p className="mt-3 break-all text-xs text-muted-foreground">Reference: {requestId}</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      {submissionError && (
        <p role="alert" className="mt-6 text-sm text-destructive">
          {submissionError}
        </p>
      )}
      {step < 3 && (
        <div className="mt-12 flex items-center justify-between">
          {step > 0 ? (
            <Button
              variant="link"
              disabled={loading}
              onClick={() => {
                setStep(step - 1);
                setSubmissionError("");
              }}
              className="font-display text-sm"
            >
              Back
            </Button>
          ) : (
            <span />
          )}
          <SweepButton onClick={next} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Sending
              </>
            ) : step === 2 ? (
              "Submit request"
            ) : (
              "Continue"
            )}
          </SweepButton>
        </div>
      )}
    </div>
  );
}

function Contact() {
  const items = [
    { I: Phone, l: "Call us", v: contact.phone, h: contact.phoneHref },
    { I: Mail, l: "Email", v: contact.email, h: `mailto:${contact.email}` },
    { I: MapPin, l: "Visit", v: contact.address },
    { I: Clock, l: "Hours", v: contact.hours },
  ];
  return (
    <>
      <PageHero
        label="Contact"
        title="Keep in touch"
        image={mood.p2}
        intro="Tell us about your next show | launch or space. We reply within one business day."
      />
      <Container className="py-24 md:py-32">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <ul className="space-y-8">
              {items.map(({ I, l, v, h }) => (
                <li key={l} className="group flex gap-6">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border transition-all duration-500 group-hover:rotate-12 group-hover:border-accent group-hover:bg-accent">
                    <I className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="eyebrow text-muted-foreground">{l}</p>
                    {h ? (
                      <a href={h} className="link-draw mt-1 inline-block font-display text-3xl">
                        {v}
                      </a>
                    ) : (
                      <p className="mt-1 font-display text-3xl">{v}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div
              className="relative mt-14 aspect-[16/10] overflow-hidden rounded-sm bg-secondary"
              aria-label="Map placeholder | Prism Business Park | Fourways"
            >
              <svg className="absolute inset-0 h-full w-full text-border" aria-hidden>
                <defs>
                  <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M40 0H0V40" fill="none" stroke="currentColor" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#g)" />
                <path
                  d="M0 160 Q200 120 400 200 T900 180"
                  className="stroke-accent/50"
                  strokeWidth="8"
                  fill="none"
                />
              </svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="pulse-ring absolute inset-0 rounded-full bg-primary" />
                <span className="relative block h-5 w-5 rounded-full border-4 border-cream bg-primary" />
              </div>
              <p className="absolute bottom-4 left-4 rounded-full bg-card px-4 py-2 text-xs">
                Prism Business Park · Fourways
              </p>
            </div>
          </div>
          <QuoteForm />
        </div>
      </Container>
    </>
  );
}
