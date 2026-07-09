import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import type { AuctionMatchStatus } from "@/entities/auction/model/types";
import { auctionMatchStatusMeta } from "@/entities/auction/lib/status-meta";
import { domainDetailsNavState } from "@/shared/lib/domain-details-location";
import { fmtDateTime } from "@/shared/lib/format/date";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Input } from "@/shared/ui/kit/input";
import { Label } from "@/shared/ui/kit/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";
import { Loader } from "@/shared/ui/loader/loader";
import { useAuctionMatchesQuery, useAuctionSourcesQuery } from "@/features/auction/model/queries";

const LIMIT = 50;

const MATCH_STATUSES: { label: string; value: AuctionMatchStatus }[] = [
  { label: "Active", value: "active" },
  { label: "Ended", value: "ended" },
  { label: "Sold", value: "sold" },
  { label: "Cancelled", value: "cancelled" },
  { label: "Outdated", value: "outdated" },
  { label: "Unknown", value: "unknown" },
];

function fmtMoney(amount: number | null | undefined, currency: string | null | undefined) {
  if (amount == null || !Number.isFinite(amount)) return "—";
  const c = currency?.trim();
  return c ? `${amount} ${c}` : String(amount);
}

export default function AuctionMatchesPage() {
  const sourcesQuery = useAuctionSourcesQuery();
  const sourceList = useMemo(() => sourcesQuery.data?.items ?? [], [sourcesQuery.data]);

  const [source, setSource] = useState("");
  const [status, setStatus] = useState("");
  const [domain, setDomain] = useState("");
  const [currency, setCurrency] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [endFrom, setEndFrom] = useState("");
  const [endTo, setEndTo] = useState("");
  const [offset, setOffset] = useState(0);

  const queryArgs = useMemo(() => {
    const pf = priceFrom.trim();
    const pt = priceTo.trim();
    return {
      source: source || undefined,
      status: status || undefined,
      domain: domain.trim() || undefined,
      currency: currency.trim() || undefined,
      price_from: pf !== "" && Number.isFinite(Number(pf)) ? Number(pf) : undefined,
      price_to: pt !== "" && Number.isFinite(Number(pt)) ? Number(pt) : undefined,
      end_time_from: endFrom.trim() || undefined,
      end_time_to: endTo.trim() || undefined,
      limit: LIMIT,
      offset,
    };
  }, [source, status, domain, currency, priceFrom, priceTo, endFrom, endTo, offset]);

  const matchesQuery = useAuctionMatchesQuery(queryArgs);

  const items = matchesQuery.data?.items ?? [];
  const total = matchesQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / LIMIT));
  const page = Math.floor(offset / LIMIT) + 1;

  const resetPage = () => setOffset(0);

  const sourceSelectValue = source || "__all__";
  const statusSelectValue = status || "__all__";

  return (
    <div className="flex flex-col gap-4 min-h-0 overflow-hidden flex-1">
      <Card className="shrink-0 py-4">
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-4 items-end">
            <div className="space-y-2">
              <Label>Source</Label>
              <Select
                value={sourceSelectValue}
                onValueChange={(v) => {
                  setSource(v === "__all__" ? "" : v);
                  resetPage();
                }}
              >
                <SelectTrigger className="w-full min-w-0 md:max-w-[220px]" size="sm">
                  <SelectValue placeholder="All sources" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__all__">All sources</SelectItem>
                  {sourceList.map((s) => (
                    <SelectItem key={s.source} value={s.source}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={statusSelectValue}
                onValueChange={(v) => {
                  setStatus(v === "__all__" ? "" : v);
                  resetPage();
                }}
              >
                <SelectTrigger className="w-full min-w-0 md:max-w-[200px]" size="sm">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__all__">All statuses</SelectItem>
                  {MATCH_STATUSES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="am-domain">Domain (substring)</Label>
              <Input
                id="am-domain"
                value={domain}
                onChange={(e) => {
                  setDomain(e.target.value);
                  resetPage();
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="am-currency">Currency</Label>
              <Input
                id="am-currency"
                placeholder="PLN"
                value={currency}
                onChange={(e) => {
                  setCurrency(e.target.value);
                  resetPage();
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="am-pf">Price from</Label>
              <Input
                id="am-pf"
                inputMode="decimal"
                value={priceFrom}
                onChange={(e) => {
                  setPriceFrom(e.target.value);
                  resetPage();
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="am-pt">Price to</Label>
              <Input
                id="am-pt"
                inputMode="decimal"
                value={priceTo}
                onChange={(e) => {
                  setPriceTo(e.target.value);
                  resetPage();
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="am-ef">End time from</Label>
              <Input
                id="am-ef"
                placeholder="2026-05-07T00:00:00Z"
                value={endFrom}
                onChange={(e) => {
                  setEndFrom(e.target.value);
                  resetPage();
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="am-et">End time to</Label>
              <Input
                id="am-et"
                placeholder="2026-05-08T23:59:59Z"
                value={endTo}
                onChange={(e) => {
                  setEndTo(e.target.value);
                  resetPage();
                }}
              />
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-fit"
            onClick={() => {
              setOffset(0);
              void matchesQuery.refetch();
            }}
          >
            Reload
          </Button>
        </CardContent>
      </Card>

      <Card className="min-h-0 flex-1 py-0 gap-0 overflow-hidden flex flex-col">
        <CardContent className="h-full min-h-0 p-0 flex flex-col">
          {matchesQuery.isLoading ? (
            <div className="flex flex-1 justify-center items-center p-8">
              <Loader />
            </div>
          ) : matchesQuery.isError ? (
            <div className="p-4 text-destructive text-sm">
              {getErrorMessage(matchesQuery.error)}
            </div>
          ) : (
            <>
              <div className="h-full min-h-0 overflow-auto rounded-xl flex-1">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="px-3">Domain</TableHead>
                      <TableHead className="px-3">Source</TableHead>
                      <TableHead className="px-3">Status</TableHead>
                      <TableHead className="px-3">Price</TableHead>
                      <TableHead className="px-3">Ends</TableHead>
                      <TableHead className="px-3">Auction</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="border-t">
                    {items.map((row) => {
                      const badge = auctionMatchStatusMeta(row.status);
                      return (
                        <TableRow key={row.id}>
                          <TableCell className="px-3 py-2 text-xs font-medium">
                            <Link
                              to={`/search/${row.domain_id}`}
                              state={domainDetailsNavState("search")}
                              className="text-primary hover:underline"
                            >
                              {row.domain}
                            </Link>
                          </TableCell>
                          <TableCell className="px-3 py-2 text-xs">{row.source}</TableCell>
                          <TableCell className="px-3 py-2">
                            <span className={badge.className}>{badge.label}</span>
                          </TableCell>
                          <TableCell className="px-3 py-2 text-xs whitespace-nowrap">
                            {fmtMoney(row.current_price, row.currency)}
                          </TableCell>
                          <TableCell className="px-3 py-2 text-xs whitespace-nowrap">
                            {row.end_time ? fmtDateTime(row.end_time) : "—"}
                          </TableCell>
                          <TableCell className="px-3 py-2 text-xs">
                            {row.auction_url ? (
                              <a
                                href={row.auction_url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-primary underline"
                              >
                                Open
                              </a>
                            ) : (
                              "—"
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="flex flex-wrap shrink-0 items-center justify-between gap-2 px-4 py-3 border-t bg-muted/20">
                <span className="text-sm text-muted-foreground">
                  Total {total} — page {page} / {totalPages}
                </span>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={offset === 0 || matchesQuery.isFetching}
                    onClick={() => setOffset(Math.max(0, offset - LIMIT))}
                  >
                    Prev
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={offset + LIMIT >= total || matchesQuery.isFetching}
                    onClick={() => setOffset(offset + LIMIT)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
