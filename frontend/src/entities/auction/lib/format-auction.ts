/** Shared formatting for auction amounts in UI (domain card, history, etc.). */
export function fmtAuctionMoney(
  amount: number | null | undefined,
  currency: string | null | undefined,
): string {
  if (amount == null || !Number.isFinite(amount)) return "";
  const c = currency?.trim() ?? "";
  return c ? `${amount} ${c}` : String(amount);
}
