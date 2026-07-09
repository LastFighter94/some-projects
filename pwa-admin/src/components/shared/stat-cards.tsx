type StatCard = {
  label: string;
  value: number | string;
};

export function StatCards({
  cards,
  loading,
}: {
  cards: readonly StatCard[];
  loading?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card, index) => (
        <div
          key={`${card.label}-${index}`}
          className="flex flex-col gap-1.5 rounded-[14px] border border-border bg-muted px-5 py-3"
        >
          <p className="text-sm text-muted-foreground">{card.label}</p>
          <p className="text-2xl font-semibold text-foreground">
            {loading ? "—" : card.value}
          </p>
        </div>
      ))}
    </div>
  );
}
