import { createServerFn } from "@tanstack/react-start";
import { requireAdmin } from "@/integrations/supabase/admin-middleware";
import { CHAPTERS } from "@/data/chapters";
import { PACKAGES, type PlanId } from "@/data/packages";
import { TOTAL_QUESTIONS, TOTAL_CHAPTERS, AVAILABLE_MOCK_EXAMS } from "@/lib/content-stats";
import type { StripeEnv } from "@/lib/stripe.server";

const PLAN_PRICE: Record<Exclude<PlanId, "free">, string> = {
  "trial-7": "trial_7",
  "month-1": "month_1",
  "month-3": "month_3",
  "year-1": "year_1",
};

export interface AdminUserRow {
  id: string;
  name: string | null;
  email: string | null;
  role: string | null;
  subscription: {
    status: string;
    price_id: string;
    current_period_end: string | null;
    environment: string;
  } | null;
}

export const adminPing = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .handler(async ({ context }) => ({
    ok: true as const,
    email: context.adminEmail,
  }));

export const adminGetOverview = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: { environment: StripeEnv }) => data)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { count: profileCount } = await supabaseAdmin
      .from("profiles")
      .select("*", { count: "exact", head: true });

    const { data: subs } = await supabaseAdmin
      .from("subscriptions")
      .select("user_id, status, current_period_end")
      .eq("environment", data.environment);

    const now = Date.now();
    const activeSubs = (subs ?? []).filter((s) => {
      const end = s.current_period_end ? new Date(s.current_period_end).getTime() : null;
      return (
        (s.status === "active" || s.status === "trialing") && (!end || end > now)
      ) || (s.status === "canceled" && !!end && end > now);
    }).length;

    return {
      content: {
        chapters: TOTAL_CHAPTERS,
        questions: TOTAL_QUESTIONS,
        mockExams: AVAILABLE_MOCK_EXAMS,
        chapterRows: CHAPTERS.map((c) => ({
          slug: c.slug,
          titleTr: c.titleTr,
          questions: c.questions.length,
        })),
      },
      users: {
        total: profileCount ?? 0,
        activeSubscriptions: activeSubs,
      },
      packages: PACKAGES.filter((p) => p.id !== "free"),
    };
  });

export const adminSearchUsers = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: { query: string; environment: StripeEnv }) => data)
  .handler(async ({ data }): Promise<AdminUserRow[]> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const q = data.query.trim().toLowerCase();
    if (!q) return [];

    const { data: profiles, error } = await supabaseAdmin
      .from("profiles")
      .select("id, name, email, role")
      .ilike("email", `%${q}%`)
      .limit(20);

    if (error) throw new Error(error.message);
    if (!profiles?.length) return [];

    const ids = profiles.map((p) => p.id);
    const { data: subs } = await supabaseAdmin
      .from("subscriptions")
      .select("user_id, status, price_id, current_period_end, environment")
      .in("user_id", ids)
      .eq("environment", data.environment)
      .order("created_at", { ascending: false });

    type SubRow = NonNullable<typeof subs>[number];
    const subByUser = new Map<string, SubRow>();
    for (const s of subs ?? []) {
      if (!subByUser.has(s.user_id)) subByUser.set(s.user_id, s);
    }

    return profiles.map((p) => {
      const sub = subByUser.get(p.id);
      return {
        id: p.id,
        name: p.name,
        email: p.email,
        role: p.role ?? "user",
        subscription: sub
          ? {
              status: sub.status,
              price_id: sub.price_id,
              current_period_end: sub.current_period_end,
              environment: sub.environment,
            }
          : null,
      };
    });
  });

export const adminGrantPackage = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: { email: string; planId: Exclude<PlanId, "free">; environment: StripeEnv }) => data)
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.email.trim().toLowerCase();
    const pkg = PACKAGES.find((p) => p.id === data.planId);
    if (!pkg) throw new Error("Geçersiz paket");

    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles")
      .select("id, email")
      .eq("email", email)
      .maybeSingle();

    if (profileError) throw new Error(profileError.message);
    if (!profile) throw new Error("Bu e-posta ile kayıtlı kullanıcı bulunamadı. Önce Google/e-posta ile giriş yapmalı.");

    const now = new Date();
    const end = new Date(now.getTime() + pkg.durationDays * 24 * 60 * 60 * 1000);
    const priceId = PLAN_PRICE[data.planId];

    const { error } = await supabaseAdmin.from("subscriptions").upsert(
      {
        user_id: profile.id,
        stripe_subscription_id: `admin_grant_${profile.id}`,
        stripe_customer_id: `admin_${profile.id}`,
        product_id: "admin_grant",
        price_id: priceId,
        status: "active",
        current_period_start: now.toISOString(),
        current_period_end: end.toISOString(),
        cancel_at_period_end: false,
        environment: data.environment,
        updated_at: now.toISOString(),
      },
      { onConflict: "stripe_subscription_id" },
    );

    if (error) throw new Error(error.message);

    return {
      ok: true as const,
      email: profile.email,
      planId: data.planId,
      endsAt: end.toISOString(),
      grantedBy: context.adminEmail,
    };
  });

export const adminRevokePackage = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((data: { email: string; environment: StripeEnv }) => data)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.email.trim().toLowerCase();

    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (!profile) throw new Error("Kullanıcı bulunamadı");

    const now = new Date().toISOString();
    const { error } = await supabaseAdmin
      .from("subscriptions")
      .update({ status: "canceled", current_period_end: now, updated_at: now })
      .eq("user_id", profile.id)
      .eq("environment", data.environment);

    if (error) throw new Error(error.message);
    return { ok: true as const, email };
  });
