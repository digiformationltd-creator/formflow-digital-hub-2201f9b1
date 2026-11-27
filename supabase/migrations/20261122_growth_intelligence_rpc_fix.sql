-- Migration: 20261122_growth_intelligence_rpc_fix.sql
-- Description: Fix growth_overview (eliminate CREATE TEMP TABLE in STABLE function)
--              and fix growth_records_by_source (eliminate ambiguous entity_type reference)

CREATE OR REPLACE FUNCTION public.growth_overview(
  _since timestamptz DEFAULT now() - interval '30 days',
  _until timestamptz DEFAULT now()
) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public, pg_temp
AS $$
DECLARE
  v_visitors bigint := 0;
  v_leads    bigint := 0;
  v_orders   bigint := 0;
  v_revenue  numeric := 0;
  v_by_source   jsonb := '[]'::jsonb;
  v_by_category jsonb := '[]'::jsonb;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Admin privileges required' USING ERRCODE = 'insufficient_privilege';
  END IF;

  SELECT count(DISTINCT visitor_id) INTO v_visitors
  FROM public.visitor_sessions
  WHERE session_started_at >= _since AND session_started_at < _until;

  WITH raw AS (
    SELECT
      la.entity_type, la.entity_id,
      la.declared_source AS source,
      la.declared_category AS category,
      la.converted_at,
      CASE
        WHEN la.entity_type = 'order' THEN
          COALESCE(
            (SELECT 'inq:' || co.inquiry_id::text
               FROM public.client_orders co
              WHERE co.id::text = la.entity_id
                AND co.inquiry_id IS NOT NULL
              LIMIT 1),
            'ord:' || la.entity_id)
        WHEN la.entity_type = 'inquiry' THEN 'inq:' || la.entity_id
        ELSE la.entity_type || ':' || la.entity_id
      END AS journey_key
    FROM public.lead_attribution la
    WHERE la.converted_at >= _since AND la.converted_at < _until
  ),
  journeys AS (
    SELECT DISTINCT ON (raw.journey_key) raw.journey_key, raw.source, raw.category
    FROM raw
    ORDER BY raw.journey_key,
      CASE raw.entity_type WHEN 'inquiry' THEN 0 WHEN 'order' THEN 1 ELSE 2 END,
      raw.converted_at ASC
  ),
  _go_jo AS (
    SELECT j.journey_key, j.source, j.category,
           COALESCE(SUM(co.amount_gbp), 0)::numeric AS rev,
           COUNT(co.id)::bigint AS order_count
      FROM journeys j
      LEFT JOIN public.client_orders co ON (
        (j.journey_key LIKE 'inq:%' AND co.inquiry_id::text = substring(j.journey_key from 5))
        OR
        (j.journey_key LIKE 'ord:%' AND co.id::text = substring(j.journey_key from 5))
      )
        AND COALESCE(co.amount_gbp, 0) > 0
        AND COALESCE(co.status, '') NOT IN ('Inquiry','Cancelled')
     GROUP BY j.journey_key, j.source, j.category
  ),
  totals AS (
    SELECT COUNT(*)::bigint AS tot_leads,
           COALESCE(SUM(order_count),0)::bigint AS tot_orders,
           COALESCE(SUM(rev),0)::numeric AS tot_rev
      FROM _go_jo
  ),
  by_src AS (
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
             'source', s.source, 'category', s.category,
             'leads', s.leads, 'orders', s.orders, 'revenue', s.revenue,
             'conv_rate', CASE WHEN s.leads>0 THEN round(100.0*s.orders::numeric/s.leads,2) ELSE 0 END,
             'aov',       CASE WHEN s.orders>0 THEN round(s.revenue/s.orders,2) ELSE 0 END
           ) ORDER BY s.revenue DESC, s.leads DESC), '[]'::jsonb) AS agg_source
      FROM (
        SELECT COALESCE(source,'unknown') AS source,
               max(COALESCE(category,'unknown')) AS category,
               COUNT(*)::bigint AS leads,
               SUM(order_count)::bigint AS orders,
               SUM(rev)::numeric AS revenue
          FROM _go_jo
         GROUP BY COALESCE(source,'unknown')
      ) s
  ),
  by_cat AS (
    SELECT COALESCE(jsonb_agg(jsonb_build_object(
             'category', c.category, 'leads', c.leads, 'orders', c.orders, 'revenue', c.revenue
           ) ORDER BY c.leads DESC), '[]'::jsonb) AS agg_cat
      FROM (
        SELECT COALESCE(category,'unknown') AS category,
               COUNT(*)::bigint AS leads,
               SUM(order_count)::bigint AS orders,
               SUM(rev)::numeric AS revenue
          FROM _go_jo
         GROUP BY COALESCE(category,'unknown')
      ) c
  )
  SELECT t.tot_leads, t.tot_orders, t.tot_rev, bs.agg_source, bc.agg_cat
    INTO v_leads, v_orders, v_revenue, v_by_source, v_by_category
    FROM totals t, by_src bs, by_cat bc;

  RETURN jsonb_build_object(
    'visitors',    v_visitors,
    'leads',       v_leads,
    'orders',      v_orders,
    'revenue',     v_revenue,
    'conv_rate',   CASE WHEN v_leads>0 THEN round(100.0*v_orders::numeric/v_leads,2) ELSE 0 END,
    'by_source',   v_by_source,
    'by_category', v_by_category,
    'since',       _since,
    'until',       _until
  );
END;
$$;

GRANT EXECUTE ON FUNCTION public.growth_overview(timestamptz, timestamptz) TO authenticated, service_role;


CREATE OR REPLACE FUNCTION public.growth_records_by_source(
  _since timestamptz,
  _until timestamptz,
  _source text DEFAULT NULL,
  _category text DEFAULT NULL
) RETURNS TABLE(
  entity_type text, entity_id text,
  name text, email text, service text,
  amount_gbp numeric, status text,
  converted_at timestamptz,
  source text, category text,
  order_id uuid, inquiry_id uuid
)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = public, pg_temp
AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin') THEN
    RAISE EXCEPTION 'Admin privileges required' USING ERRCODE = 'insufficient_privilege';
  END IF;

  RETURN QUERY
  WITH raw AS (
    SELECT
      la.entity_type AS e_type,
      la.entity_id AS e_id,
      la.declared_source AS src,
      la.declared_category AS cat,
      la.converted_at AS conv_at,
      CASE
        WHEN la.entity_type = 'order' THEN
          COALESCE(
            (SELECT 'inq:' || co.inquiry_id::text
               FROM public.client_orders co
              WHERE co.id::text = la.entity_id
                AND co.inquiry_id IS NOT NULL
              LIMIT 1),
            'ord:' || la.entity_id)
        WHEN la.entity_type = 'inquiry' THEN 'inq:' || la.entity_id
        ELSE la.entity_type || ':' || la.entity_id
      END AS journey_key
    FROM public.lead_attribution la
    WHERE la.converted_at >= _since AND la.converted_at < _until
      AND (_source   IS NULL OR la.declared_source   = _source)
      AND (_category IS NULL OR la.declared_category = _category)
  ),
  journeys AS (
    SELECT DISTINCT ON (raw.journey_key)
      raw.journey_key, raw.e_type, raw.e_id, raw.src, raw.cat, raw.conv_at
    FROM raw
    ORDER BY raw.journey_key,
      CASE raw.e_type WHEN 'inquiry' THEN 0 WHEN 'order' THEN 1 ELSE 2 END,
      raw.conv_at ASC
  )
  SELECT
    j.e_type                                         AS entity_type,
    j.e_id                                           AS entity_id,
    COALESCE(co.customer_name, cs.full_name)         AS name,
    COALESCE(co.customer_email, cs.email)            AS email,
    COALESCE(co.service, cs.service)                 AS service,
    COALESCE(co.amount_gbp, 0)::numeric              AS amount_gbp,
    COALESCE(co.status, 'Inquiry')                   AS status,
    j.conv_at                                        AS converted_at,
    j.src                                            AS source,
    j.cat                                            AS category,
    co.id                                            AS order_id,
    cs.id                                            AS inquiry_id
  FROM journeys j
  LEFT JOIN public.client_orders co ON (
    (j.journey_key LIKE 'ord:%' AND co.id::text = substring(j.journey_key from 5))
    OR
    (j.journey_key LIKE 'inq:%' AND co.inquiry_id::text = substring(j.journey_key from 5))
  )
  LEFT JOIN public.contact_submissions cs ON (
    j.journey_key LIKE 'inq:%' AND cs.id::text = substring(j.journey_key from 5)
  )
  ORDER BY j.conv_at DESC
  LIMIT 500;
END;
$$;

GRANT EXECUTE ON FUNCTION public.growth_records_by_source(timestamptz, timestamptz, text, text) TO authenticated, service_role;
