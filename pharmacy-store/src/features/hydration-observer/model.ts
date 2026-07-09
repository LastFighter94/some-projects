type HydrationStateObject = Record<string, any>;
type HydrationStateArray = Array<any>;

export type HydrationState = Record<string, HydrationStateValue>;
export type HydrationStateValue = HydrationStateObject | HydrationStateArray | null;
