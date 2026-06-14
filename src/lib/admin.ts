const DEFAULT_ADMIN_EMAILS = ["hqfilmdizi@gmail.com"];

function parseList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw.split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
}

/** Client-side admin hint — server always re-checks. */
export function getAdminEmails(): string[] {
  const fromEnv = parseList(import.meta.env.VITE_ADMIN_EMAILS as string | undefined);
  return [...new Set([...DEFAULT_ADMIN_EMAILS.map((e) => e.toLowerCase()), ...fromEnv])];
}

export function isAdminEmail(email: string | undefined): boolean {
  if (!email) return false;
  return getAdminEmails().includes(email.toLowerCase());
}

/** Server-side admin allowlist (ADMIN_EMAILS env overrides/extends defaults). */
export function getServerAdminEmails(): string[] {
  const fromEnv = parseList(process.env.ADMIN_EMAILS);
  if (fromEnv.length) return [...new Set(fromEnv)];
  return DEFAULT_ADMIN_EMAILS.map((e) => e.toLowerCase());
}
