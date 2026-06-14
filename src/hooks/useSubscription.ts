import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getStripeEnvironment } from "@/lib/stripe";

export interface SubscriptionRow {
  id: string;
  user_id: string;
  price_id: string;
  product_id: string;
  status: string;
  current_period_start: string | null;
  current_period_end: string | null;
  cancel_at_period_end: boolean;
  environment: string;
  stripe_customer_id: string;
  stripe_subscription_id: string;
}

export function useSubscription(userId: string | undefined) {
  const [sub, setSub] = useState<SubscriptionRow | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) { setSub(null); setLoading(false); return; }
    let env: string;
    try { env = getStripeEnvironment(); } catch { env = "sandbox"; }

    const fetchSub = async () => {
      const { data } = await supabase
        .from("subscriptions")
        .select("*")
        .eq("user_id", userId)
        .eq("environment", env)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      setSub((data as unknown as SubscriptionRow) ?? null);
      setLoading(false);
    };
    fetchSub();

    const channel = supabase
      .channel(`subscriptions:${userId}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "subscriptions", filter: `user_id=eq.${userId}` }, () => {
        fetchSub();
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [userId]);

  const now = Date.now();
  const endMs = sub?.current_period_end ? new Date(sub.current_period_end).getTime() : null;
  const isActive = !!sub && (
    ((sub.status === "active" || sub.status === "trialing" || sub.status === "past_due") && (!endMs || endMs > now))
    || (sub.status === "canceled" && !!endMs && endMs > now)
  );

  return { subscription: sub, isActive, loading };
}
