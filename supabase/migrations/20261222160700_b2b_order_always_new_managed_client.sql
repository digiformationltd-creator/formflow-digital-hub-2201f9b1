-- Always create a brand-new managed_clients record for every B2B order
-- submitted by a portal owner (even if the customer_email matches the owner
-- email or another client shares the exact same name, e.g. two "Hamza Ali"
-- orders). Orders are never merged automatically.

CREATE OR REPLACE FUNCTION public.auto_link_b2b_order_to_managed_client()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_client_id uuid;
BEGIN
  IF NEW.placed_by_user_id IS NULL THEN
    RETURN NEW;
  END IF;

  IF NEW.managed_client_id IS NOT NULL THEN
    RETURN NEW;
  END IF;

  INSERT INTO public.managed_clients (portal_owner_user_id, name, email, phone)
  VALUES (
    NEW.placed_by_user_id,
    COALESCE(NULLIF(trim(NEW.customer_name), ''), 'Client Order'),
    NULLIF(trim(NEW.customer_email), ''),
    NULLIF(trim(NEW.customer_whatsapp), '')
  )
  RETURNING id INTO v_client_id;

  NEW.managed_client_id := v_client_id;
  RETURN NEW;
EXCEPTION WHEN OTHERS THEN
  RAISE WARNING 'auto_link_b2b_order_to_managed_client failed: %', SQLERRM;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_auto_link_b2b_order_to_managed_client ON public.client_orders;
CREATE TRIGGER trg_auto_link_b2b_order_to_managed_client
  BEFORE INSERT ON public.client_orders
  FOR EACH ROW EXECUTE FUNCTION public.auto_link_b2b_order_to_managed_client();
