CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL,
 company text,
 email text NOT NULL,
 phone text NOT NULL,
 project_type text NOT NULL,
 budget text NOT NULL,
 timeline text NOT NULL,
 description text NOT NULL,
 privacy_acknowledged boolean NOT NULL DEFAULT false,
 privacy_version text NOT NULL DEFAULT '2026-10-28',
 notification_recipient text NOT NULL DEFAULT 'info@greenacredesigns.co.za'
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
COMMENT ON TABLE public.contact_submissions IS 'Private enquiry records. No anonymous or authenticated Data API access. Validated server submissions only.';
CREATE INDEX contact_submissions_email_created_idx ON public.contact_submissions (email, created_at DESC);