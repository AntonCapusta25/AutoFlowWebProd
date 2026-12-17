-- Migration: Reassign all inactive Dutch leads (no calls, no comments, no emails, no history)
-- Target Rep: Khaylanlalla35@gmail.com
-- Filter: Dutch / Netherlands leads with zero prior activity

DO $$
DECLARE
  target_rep_id uuid;
  updated_count int;
BEGIN
  -- 1. Resolve target salesperson UUID from public.profiles or auth.users
  SELECT id INTO target_rep_id
  FROM public.profiles
  WHERE email ILIKE 'khaylanlalla35@gmail.com'
  LIMIT 1;

  IF target_rep_id IS NULL THEN
    SELECT id INTO target_rep_id
    FROM auth.users
    WHERE email ILIKE 'khaylanlalla35@gmail.com'
    LIMIT 1;
  END IF;

  IF target_rep_id IS NULL THEN
    RAISE EXCEPTION 'Target salesperson (Khaylanlalla35@gmail.com) not found in public.profiles or auth.users. Please create/invite their account first.';
  END IF;

  -- 2. Reassign all Dutch leads that have zero previous activity
  UPDATE public.outreach_leads
  SET assignee_id = target_rep_id
  WHERE
    (
      tags && ARRAY['NL', 'nl', 'Netherlands', 'netherlands', 'Nederland', 'nederland', 'Dutch', 'dutch']
      OR location ~* '(netherlands|nederland|amsterdam|rotterdam|utrecht|den haag|eindhoven|groningen|tilburg|almere|breda|nijmegen|enschede|haarlem|arnhem|zaanstad|amersfoort|haarlemmermeer|den bosch|s-hertogenbosch|zoetermeer|zwolle|maastricht|leiden|dordrecht|ede|emmen|westland|venlo|delft|deventer|alkmaar|heerlen|helmond|hilversum|oss|schiedam|spijkenisse|purmerend|vlaardingen|gouda|alphen aan den rijn|lelystad|roosendaal|hoorn|,\s*nl\b|\bnl$)'
      OR phone ~ '^(\+31|0031|316)'
      OR website ~* '\.nl(/|$)'
      OR email ~* '\.nl$'
      OR metadata->>'country' ~* '^(nl|netherlands|nederland|the netherlands)$'
      OR metadata->>'language' ~* '^(nl|dutch|nederlands)$'
    )
    AND (notes IS NULL OR trim(notes) = '')
    AND (call_attempts IS NULL OR call_attempts = 0)
    AND last_contacted_at IS NULL
    AND coalesce(status, 'Scraped') IN ('Scraped', 'New', 'Unassigned', 'new', 'scraped')
    AND NOT EXISTS (
      SELECT 1 FROM public.lead_history lh WHERE lh.lead_id = outreach_leads.id
    )
    AND NOT EXISTS (
      SELECT 1 FROM public.outreach_emails oe WHERE oe.lead_id = outreach_leads.id
    );

  GET DIAGNOSTICS updated_count = ROW_COUNT;
  RAISE NOTICE 'Successfully assigned % inactive Dutch leads to Khaylanlalla35@gmail.com (%)', updated_count, target_rep_id;
END $$;
