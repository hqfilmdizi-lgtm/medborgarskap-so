import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { type StripeEnv, verifyWebhook } from "@/lib/stripe.server";

let _supabase: any = null;
function getSupabase(): any {
  if (!_supabase) {
    _supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  }
  return _supabase;
}

async function handleSubscriptionCreated(subscription: any, env: StripeEnv) {
  const userId = subscription.metadata?.userId;
  if (!userId) { console.error("No userId in subscription metadata"); return; }
  const item = subscription.items?.data?.[0];
  const priceId = item?.price?.lookup_key || item?.price?.metadata?.lovable_external_id || item?.price?.id;
  const productId = item?.price?.product;
  const periodStart = item?.current_period_start ?? subscription.current_period_start;
  const periodEnd = item?.current_period_end ?? subscription.current_period_end;
  await getSupabase().from("subscriptions").upsert({
    user_id: userId,
    stripe_subscription_id: subscription.id,
    stripe_customer_id: subscription.customer,
    product_id: productId,
    price_id: priceId,
    status: subscription.status,
    current_period_start: periodStart ? new Date(periodStart * 1000).toISOString() : null,
    current_period_end: periodEnd ? new Date(periodEnd * 1000).toISOString() : null,
    environment: env,
    updated_at: new Date().toISOString(),
  }, { onConflict: "stripe_subscription_id" });
}

async function handleSubscriptionUpdated(subscription: any, env: StripeEnv) {
  const item = subscription.items?.data?.[0];
  const priceId = item?.price?.lookup_key || item?.price?.metadata?.lovable_external_id || item?.price?.id;
  const productId = item?.price?.product;
  const periodStart = item?.current_period_start ?? subscription.current_period_start;
  const periodEnd = item?.current_period_end ?? subscription.current_period_end;
  await getSupabase().from("subscriptions").update({
    status: subscription.status,
    product_id: productId,
    price_id: priceId,
    current_period_start: periodStart ? new Date(periodStart * 1000).toISOString() : null,
    current_period_end: periodEnd ? new Date(periodEnd * 1000).toISOString() : null,
    cancel_at_period_end: subscription.cancel_at_period_end || false,
    updated_at: new Date().toISOString(),
  }).eq("stripe_subscription_id", subscription.id).eq("environment", env);
}

async function handleSubscriptionDeleted(subscription: any, env: StripeEnv) {
  await getSupabase().from("subscriptions").update({
    status: "canceled",
    updated_at: new Date().toISOString(),
  }).eq("stripe_subscription_id", subscription.id).eq("environment", env);
}

// One-off (mode: payment) — create a synthetic subscription row spanning the package duration.
async function handleCheckoutCompleted(session: any, env: StripeEnv) {
  if (session.mode !== "payment") return; // subscriptions handled by customer.subscription.*
  const userId = session.metadata?.userId;
  if (!userId) return;
  // Retrieve line items to get price + product
  const apiKey = env === "sandbox" ? process.env.STRIPE_SANDBOX_API_KEY! : process.env.STRIPE_LIVE_API_KEY!;
  const lovableKey = process.env.LOVABLE_API_KEY!;
  const headers = {
    "X-Connection-Api-Key": apiKey,
    "Lovable-API-Key": lovableKey,
    Authorization: `Bearer ${apiKey}`,
  };
  const liResp = await fetch(`https://connector-gateway.lovable.dev/stripe/v1/checkout/sessions/${session.id}/line_items?expand[]=data.price`, { headers });
  const li = await liResp.json();
  const price = li?.data?.[0]?.price;
  if (!price) return;
  const priceId = price.lookup_key || price.metadata?.lovable_external_id || price.id;
  const productId = price.product;

  // Map priceId (lookup_key) to days
  const days: Record<string, number> = { trial_7: 7, month_1: 30, month_3: 90, year_1: 365 };
  const d = days[priceId] ?? 30;
  const now = Date.now();
  const end = new Date(now + d * 24 * 60 * 60 * 1000).toISOString();

  await getSupabase().from("subscriptions").upsert({
    user_id: userId,
    stripe_subscription_id: `oneoff_${session.id}`,
    stripe_customer_id: session.customer,
    product_id: productId,
    price_id: priceId,
    status: "active",
    current_period_start: new Date(now).toISOString(),
    current_period_end: end,
    cancel_at_period_end: true,
    environment: env,
    updated_at: new Date().toISOString(),
  }, { onConflict: "stripe_subscription_id" });
}

async function handleWebhook(req: Request, env: StripeEnv) {
  const event = await verifyWebhook(req, env);
  switch (event.type) {
    case "customer.subscription.created": await handleSubscriptionCreated(event.data.object, env); break;
    case "customer.subscription.updated": await handleSubscriptionUpdated(event.data.object, env); break;
    case "customer.subscription.deleted": await handleSubscriptionDeleted(event.data.object, env); break;
    case "checkout.session.completed": await handleCheckoutCompleted(event.data.object, env); break;
    default: console.log("Unhandled event:", event.type);
  }
}

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawEnv = new URL(request.url).searchParams.get("env");
        if (rawEnv !== "sandbox" && rawEnv !== "live") {
          console.error("Invalid env:", rawEnv);
          return Response.json({ received: true, ignored: "invalid env" });
        }
        try {
          await handleWebhook(request, rawEnv);
          return Response.json({ received: true });
        } catch (e) {
          console.error("Webhook error:", e);
          return new Response("Webhook error", { status: 400 });
        }
      },
    },
  },
});
