import type { SubscriptionRow } from "@/hooks/useSubscription";

const MOCK_EXAM_LIMITS: Record<string, number> = {
  trial_7: 1,
  month_1: 10,
  month_3: 10,
  year_1: 10,
};

export function getAllowedMockExamCount(
  subscription: SubscriptionRow | null,
  isAdmin = false,
): number {
  if (isAdmin) return 10;
  if (!subscription) return 0;
  return MOCK_EXAM_LIMITS[subscription.price_id] ?? 10;
}

export function canAccessMockExam(
  subscription: SubscriptionRow | null,
  examId: string,
  isAdmin = false,
): boolean {
  const n = Number.parseInt(examId.replace("mock-", ""), 10);
  if (Number.isNaN(n)) return false;
  return n <= getAllowedMockExamCount(subscription, isAdmin);
}

export function isStripeManagedSubscription(subscription: SubscriptionRow | null): boolean {
  if (!subscription) return false;
  const { stripe_customer_id, stripe_subscription_id } = subscription;
  return (
    !stripe_customer_id.startsWith("admin_") &&
    !stripe_subscription_id.startsWith("admin_grant_") &&
    !stripe_subscription_id.startsWith("oneoff_")
  );
}
