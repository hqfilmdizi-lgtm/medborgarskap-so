const clientToken = import.meta.env.VITE_PAYMENTS_CLIENT_TOKEN as string | undefined;

export function PaymentTestModeBanner() {
  if (!clientToken) {
    return (
      <div className="w-full bg-red-100 border-b border-red-300 px-4 py-2 text-center text-sm text-red-800">
        Canlı ödeme yapılandırılmadı. Stripe canlıya geçişi tamamlayın.
      </div>
    );
  }
  return null;
}
