import { createMiddleware } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { getServerAdminEmails } from "@/lib/admin";

export const requireAdmin = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ next, context }) => {
    const email = (context.claims.email as string | undefined)?.toLowerCase();
    const allowed = getServerAdminEmails();

    if (!email || !allowed.includes(email)) {
      throw new Error("Forbidden");
    }

    return next({
      context: {
        ...context,
        adminEmail: email,
      },
    });
  });
