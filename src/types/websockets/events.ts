export interface WsDataEvent<TData = any, TWSKey = string> {
  data: TData;
  table: string;
  wsKey: TWSKey;
}

interface WsSpotOrderBookLevels {
  /** Update time in milliseconds */
  t: number;
  /** Update time in microseconds, when requested */
  t_us?: number;
  /** Present and true for a full snapshot */
  full?: boolean;
  /** Last update ID */
  u: number;
  /** Ask levels as [price, amount] pairs */
  a: [string, string][];
  /** Bid levels as [price, amount] pairs */
  b: [string, string][];
}

/** Result of a `spot.obu` push. */
export interface WsSpotObuUpdate extends WsSpotOrderBookLevels {
  /** Depth stream name, e.g. `ob.BTC_USDT.50` */
  s: string;
  /** First update ID, omitted from full snapshots */
  U?: number;
}

/** Result of a `spot.order_book_update` push. */
export interface WsSpotOrderBookUpdate extends WsSpotOrderBookLevels {
  /** Currency pair */
  s: string;
  /** First update ID */
  U: number;
  /** Depth level */
  l?: string;
  e?: string;
  /** Update time in seconds */
  E?: number;
}
