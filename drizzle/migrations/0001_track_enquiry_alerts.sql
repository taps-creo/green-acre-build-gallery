ALTER TABLE public.contact_submissions ADD COLUMN owner_notified_at timestamptz;
COMMENT ON COLUMN public.contact_submissions.owner_notified_at IS 'When the owner alert email was accepted for sending. Null means it is still waiting to be sent.';
CREATE INDEX contact_submissions_pending_alert_idx ON public.contact_submissions (created_at DESC) WHERE owner_notified_at IS NULL;