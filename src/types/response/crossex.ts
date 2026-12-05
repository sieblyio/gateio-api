/**==========================================================================================================================
 * CROSSEX
 * ==========================================================================================================================
 */

export interface CrossExSymbol {
  /** Exchange_Business_Base_Counter. Stocks/ETFs: {market}_{STOCK|ETF}_{code}_USDT, e.g. US_STOCK_AAPL_USDT */
  symbol: string;
  /** BINANCE, OKX, GATE, BYBIT, KRAKEN, HYPERLIQUID, DERIBIT, LIGHTER. Stocks/ETFs: US, HK, KR, JP */
  exchange_type: string;
  /** SPOT, FUTURE, MARGIN, STOCK, ETF */
  business_type: string;
  state: string;
  min_size: string;
  min_notional: string;
  lot_size: string;
  tick_size: string;
  max_num_orders: string;
  max_market_size: string;
  max_limit_size: string;
  contract_size: string;
  liquidation_fee: string;
  delist_time: string;
  support_rpi?: string; // true/false whether RPI orders are supported
  support_cross?: string; // "true"/"false" whether the symbol supports cross-margin orders
  /**
   * Required (v4.106.157). Hyperliquid DEX info, or the stock/ETF security description.
   * Empty string for other businesses.
   */
  tag: string;
}

/** GET /crossex/security_positions. Prices and values use the listing market currency (USD, HKD, KRW, JPY). */
export interface CrossExSecurityPosition {
  user_id: string;
  symbol: string; // Stock or ETF pair
  price: string; // Latest price in the listing market currency
  entry_price: string;
  diluted_cost_price: string;
  upnl: string; // Unrealized PnL in the listing market currency
  position_qty: string;
  position_value: string;
}

/**
 * Bill types on GET /crossex/account_book.
 * v4.106.157 adds SECURITY_DIVIDEND and SECURITY_CORPORATE_ACTION.
 */
export type CrossExAccountBookStatementType =
  | 'TRANSACTION'
  | 'TRADING_FEE'
  | 'FUNDING_FEE'
  | 'LIQUIDATION_FEE'
  | 'TRANSFER_IN'
  | 'TRANSFER_OUT'
  | 'BANKRUPT_COMPENSATION'
  | 'AUTO_REPAY'
  | 'INTEREST_ISOLATED'
  | 'ACCOUNT_MODE_CHANGE'
  | 'KRAKEN_CONVERSION'
  | 'SECURITY_DIVIDEND'
  | 'SECURITY_CORPORATE_ACTION'
  | 'OTHER';

export interface CrossExRiskLimitTier {
  min_risk_limit_value: string; // Minimum risk limit value
  max_risk_limit_value: string; // Maximum risk limit value
  leverage_max: string; // Maximum leverage
  maintenance_rate: string; // Maintenance margin rate
  tier: string; // Tier
  quick_cal_amount: string; // Quick-calculation amount for this risk tier
}

export interface CrossExRiskLimit {
  symbol: string;
  tiers: CrossExRiskLimitTier[];
}

export interface CrossExTransferCoin {
  coin: string; // Currency
  min_trans_amount: string; // Minimum Transfer Quantity (including estimated fees)
  est_fee: string; // Estimated Fee
  precision: number; // Precision
  is_disabled: number; // If it is disabled. 0 means NOT being disabled
}

export interface CreateCrossExTransferResp {
  tx_id: string; // Order ID
  text: string; // User-defined Order ID
}

export interface CrossExTransferHistory {
  id: string; // Order ID
  text: string; // Client Custom ID
  from_account_type: string; // Source from account (CROSSEX_BINANCE, CROSSEX_OKX, CROSSEX_GATE, CROSSEX_BYBIT, CROSSEX, SPOT)
  to_account_type: string;
  coin: string; // Currency
  amount: string; // Transfer amount, the amount requested for the transfer
  actual_receive: string; // Actual credited amount (has a value when status = SUCCESS; empty for other statuses)
  status: string; // Transfer Status - FAIL: Failed, SUCCESS: Successful, PENDING: Transfer in Progress
  fail_reason: string; // Failure reason (has a value when status = FAIL; empty for other statuses)
  create_time: number; // Creation time of order
  update_time: number; // Order Update Time
}

export interface CreateCrossExOrderResp {
  order_id: number | string;
  text: string; // User-defined Order ID
}

export interface CancelCrossExOrderResp {
  order_id: number;
  text: string;
}

export interface ModifyCrossExOrderResp {
  order_id: number;
  text: string;
}

export interface CrossExOrder {
  user_id: string; // User ID
  order_id: string; // Order ID
  text: string; // Client Order ID
  state: string; // Order Status
  symbol: string; // Currency pair
  side: string; // direction
  type: string; // type
  attribute: string; // COMMON, LIQ, REDUCE, ADL, SETTLEMENT
  exchange_type: string; // Exchange
  business_type: string; // Business Type
  qty: string; // Base Currency Quantity
  quote_qty: string; // Quote Currency Quantity
  price: string; // Price
  time_in_force: string; // Time in Force Strategy
  executed_qty: string; // Filled Quantity
  executed_amount: string; // Filled Amount
  executed_avg_price: string; // Average Filled Price
  fee_coin: string; // Fee currency
  fee: string; // fee
  reduce_only: string; // Reduce Position Only
  leverage: string; // leverage
  reason: string; // Reason
  last_executed_qty: string; // Latest Filled Quantity
  last_executed_price: string; // Latest Filled Price
  last_executed_amount: string; // Latest Filled Amount
  position_side: string; // Position Direction
  create_time: string; // Created time
  update_time: string; // Update time
}

export interface CreateCrossExConvertQuoteResp {
  quote_id: string; // Quote ID
  valid_ms: string; // Valid time (milliseconds timestamp)
  from_coin: string; // Asset Sold
  to_coin: string; // Asset Bought
  from_amount: string; // Amount to sell
  to_amount: string; // Amount to buy
  price: string; // Price
}

export interface CreateCrossExConvertOrderResp {
  order_id: string; // Order ID
  text: string; // User-defined order ID text
}

export interface UpdateCrossExAccountResp {
  position_mode: string; // Requested futures position mode to modify (SINGLE/DUAL)
  account_mode: string; // Requested account mode to modify (CROSS_EXCHANGE/ISOLATED_EXCHANGE, default: CROSS_EXCHANGE)
  exchange_type: string; // Requested exchange to modify (BINANCE/OKX/GATE/BYBIT/CROSSEX)
}

export interface CrossExAccountAsset {
  user_id: string; // User ID
  coin: string; // Currency
  exchange_type: string; // Exchange
  price?: string; // Asset valuation price in USDT
  balance: string; // Balance
  upnl: string; // Unrealized P&L
  equity: string; // Equity (only USDT has a value; other assets are 0)
  futures_initial_margin: string; // Futures initial margin (only USDT has a value; other assets are 0)
  futures_maintenance_margin: string; // Futures maintenance margin (only USDT has a value; other assets are 0)
  borrowing_initial_margin: string; // Margin trading initial margin (only USDT has a value; other assets are 0)
  borrowing_maintenance_margin: string; // Margin trading maintenance margin (only USDT has a value; other assets are 0)
  available_balance: string; // Available Balance
  liability: string; // Liabilities (only meaningful in isolated exchange mode; always 0 in cross-exchange mode)
}

export interface CrossExAccount {
  user_id: string; // User ID
  available_margin: string; // Available Margin
  margin_balance: string; // margin balance
  initial_margin: string; // Initial Margin
  maintenance_margin: string; // Maintenance margin
  initial_margin_rate: string; // Initial margin rate
  maintenance_margin_rate: string; // Maintenance margin rate
  position_mode: string; // Contract Position Mode
  account_limit: string; // Account limit
  create_time: string; // Created time
  update_time: string; // Update time
  account_mode: string; // Account mode. CROSS_EXCHANGE: cross-exchange mode. ISOLATED_EXCHANGE: isolated exchange mode
  exchange_type: string; // Exchange type. When account_mode is CROSS_EXCHANGE, this must be CROSSEX; otherwise, it represents a specific exchange
  assets: CrossExAccountAsset[];
}

export interface SetCrossExPositionLeverageResp {
  symbol: string; // Currency pair
  leverage: string; // Requested Modified Leverage
}

export interface CrossExPositionLeverage {
  symbol: string; // Currency pair
  leverage: number | string;
}

export interface SetCrossExMarginPositionLeverageResp {
  symbol: string; // Currency pair
  leverage: string; // Requested Modified Leverage
}

export interface CrossExMarginPositionLeverage {
  symbol: string; // Currency pair
  leverage: number | string;
}

export interface CloseCrossExPositionResp {
  order_id: string; // Order ID
  text: string; // User-defined Order ID
}

export interface CrossExInterestRate {
  coin: string; // Currency
  exchange_type: string; // Exchange
  hour_interest_rate: string; // Hourly Interest Rate
  time: string; // Millisecond Timestamp
}

export interface CrossExSpecialFee {
  symbol: string; // Currency pair
  taker_fee_rate: string; // Taker fee rate
  maker_fee_rate: string; // Maker fee rate
  rpi_fee_rate?: string; // RPI order maker fee rate
}

export interface CrossExFeeRate {
  exchange_type: string; // Exchange (e.g. BINANCE, OKX, GATE, BYBIT)
  spot_maker_fee: string; // spot Maker fee rate
  spot_taker_fee: string; // spot Taker fee rate
  spot_rpi_maker_fee?: string; // Spot RPI order maker fee rate
  future_maker_fee: string; // contract Maker fee rate
  future_taker_fee: string; // contract Taker fee rate
  future_rpi_maker_fee?: string; // Futures RPI order maker fee rate
  special_fee_list: CrossExSpecialFee[];
}

export interface CrossExMarketTicker {
  symbol: string;
  last_price: string;
  open_24h: string;
  low_24h: string;
  high_24h: string;
  volume_24h_base: string;
  volume_24h_quote: string;
  mark_price: string;
  index_price: string;
  open_interest: string;
  open_interest_quote: string;
  timestamp: string;
}

export interface CrossExMarketFundingInfo {
  symbol: string;
  funding_rate: string;
  funding_interval: string;
  funding_time: string; // Next funding time
}

export interface CancelBatchCrossExOrdersResp {
  order_id: string;
  text: string;
  accepted: string; // "true" | "false"
  label: string;
  message: string;
}

export interface CrossExPosition {
  user_id: string; // User ID
  position_id: string; // Position ID
  symbol: string; // Currency pair
  position_side: string; // Position Direction
  initial_margin: string; // Initial Margin
  maintenance_margin: string; // Maintenance margin
  position_qty: string; // Position Quantity
  position_value: string; // Position Value
  upnl: string; // Unrealized P&L
  upnl_rate: string; // Unrealized P&L Ratio
  entry_price: string; // Position Average Entry Price
  mark_price: string; // Mark price
  leverage: string; // Position Leverage
  max_leverage: string; // Maximum leverage
  risk_limit: string; // Position risk limit
  /** Position-specific symbol and tiers; empty when no position-specific tiers apply */
  risk_limits?: CrossExRiskLimit[];
  fee: string; // Position Fee
  funding_fee: string; // Position Funding Fee
  funding_time: string; // Position funding fee collection time (0 indicates it has not been collected yet)
  create_time: string; // Position Creation Time
  update_time: string; // Position Update Time
  closed_pnl: string; // Realized PnL
}

export interface CrossExMarginPosition {
  user_id: string; // User ID
  position_id: string; // Leveraged Position ID
  symbol: string; // Trading Pair
  position_side: string; // Position Direction
  initial_margin: string; // Initial position margin
  maintenance_margin: string; // Position maintenance margin
  asset_qty: string; // Position Asset Quantity
  asset_coin: string; // Position Asset Currency
  position_value: string; // Position Value
  liability: string; // Debt Quantity
  liability_coin: string; // Debt Currency
  interest: string; // Deducted Interest
  max_position_qty: string; // Max Trade Size
  entry_price: string; // Position Cost Price (Average Opening Price)
  index_price: string; // Index price
  upnl: string; // Unrealized P&L
  upnl_rate: string; // Unrealized P&L Ratio
  leverage: string; // Opening Leverage
  max_leverage: string; // Maximum leverage
  create_time: string; // Created time
  update_time: string; // Update time
}

export interface CrossExAdlRank {
  user_id: string; // User ID
  symbol: string; // Currency pair
  crossex_adl_rank: string; // CROSSEX position-reduction indicator ranking (1–5, higher value ranks higher)
  exchange_adl_rank: string; // Original exchange information (Binance: 0–4, higher value ranks higher; OKX: 0–5, higher value ranks higher; Gate: 1–5, lower value ranks higher)
}

export interface CrossExHistoryPosition {
  position_id: string; // Position ID
  user_id: string; // User ID
  symbol: string; // Currency pair
  closed_type: string; // Position close type (PARTIAL_CLOSED: partially closed; COMPLETE_CLOSED: fully closed)
  closed_pnl: string; // Close Position P&L
  closed_pnl_rate: string; // Close Position P&L Ratio
  open_avg_price: string; // Average Opening Price
  closed_avg_price: string; // Average Close Price
  max_position_qty: string; // Max Trade Size
  closed_qty: string; // Close Position Quantity
  closed_value: string; // Close Position Value
  fee: string; // Position Accumulated Fees
  liq_fee: string; // Liquidation Fee
  funding_fee: string; // Funding Fee
  position_side: string; // Position Direction Before Close
  position_mode: string; // Position Mode at Close
  leverage: string; // Leverage at Close
  margin_mode?: 'CROSS' | 'ISOLATED';
  business_type: string; // Business Type
  create_time: string; // Created time
  update_time: string; // Update time
}

export interface CrossExHistoryMarginPosition {
  position_id: string; // Position ID
  user_id: string; // User ID
  symbol: string; // Currency pair
  closed_type: string; // Position close type (PARTIAL_CLOSED: partially closed; COMPLETE_CLOSED: fully closed)
  closed_pnl: string; // Close Position P&L
  closed_pnl_rate: string; // Close Position P&L Ratio
  open_avg_price: string; // Average Opening Price
  closed_avg_price: string; // Average Close Price
  max_position_qty: string; // Max Trade Size
  closed_qty: string; // Close Position Quantity
  closed_value: string; // Close Position Value
  liq_fee: string; // Liquidation Fee
  position_side: string; // Position Direction Before Close
  leverage: string; // Leverage at Close
  interest: string; // Total Deducted Interest
  business_type: string; // Position Business Type
  create_time: string; // Created time
  update_time: string; // Update time
}

export interface CrossExHistoryMarginInterest {
  userId: string; // User ID
  symbol: string; // Trading Pair
  interest_id: string; // Interest Deduction ID
  liability_id: string; // Debt Source ID, can be Order ID or Position ID
  liability: string; // Debt Quantity
  liability_coin: string; // Debt Currency
  interest: string; // Interest
  interest_rate: string; // interest rate
  interest_type: string; // Interest deduction type (PERIODIC_POSITION: periodic position interest; PERIODIC_OPEN_ORDER: periodic open-order interest; PERIODIC_ISOLATED: hourly isolated debt interest; IMMEDIATE_OPEN_ORDER: interest charged on order opening)
  create_time: string; // Created time
  exchange_type: string; // Exchange
}

export interface CrossExHistoryTrade {
  user_id: string; // User ID
  transaction_id: string; // filled records ID
  order_id: string; // Order ID
  text: string; // User Order ID
  symbol: string; // Currency pair
  exchange_type: string; // Exchange
  business_type: string; // Business Type
  side: string; // Buy/Sell Direction
  qty: string; // Trading size
  price: string; // Fill Price
  fx_rate?: string; // USDT per unit of the listing market's quote currency for stock and ETF fills
  fee: string; // fee
  fee_coin: string; // Fee currency
  fee_rate: string; // Fee Rate
  match_role: string; // Filled Role
  rpnl: string; // Realized P&L
  position_mode: string; // Position Mode
  position_side: string; // Position Direction
  create_time: string; // Created time
}

export interface CrossExAccountBook {
  id: string; // Account Change Record ID
  user_id: string; // User ID
  business_id: string; // Business ID. Meaning depends on statement_type
  /**
   * Current docs return the bill type here (example: FUNDING_FEE).
   * SECURITY_DIVIDEND is a stock or ETF dividend. SECURITY_CORPORATE_ACTION is a split or reverse split.
   */
  statement_type?: CrossExAccountBookStatementType;
  /**
   * Older responses used `type` for the same bill types, including
   * SECURITY_DIVIDEND and SECURITY_CORPORATE_ACTION. Current docs use statement_type.
   */
  type: string;
  exchange_type: string; // Exchange
  coin: string; // Currency
  change: string; // Change amount (positive indicates transfer in; negative indicates transfer out)
  balance: string; // Balance after change
  create_time: string; // Created time
}

export interface CrossExCoinDiscountRate {
  coin: string; // Currency
  exchange_type: string; // Exchange
  tier: string; // Tier
  min_value: string; // Minimum value
  max_value: string; // Maximum value
  discount_rate: string; // Discount rate
}

export interface UpdateCrossExPositionsMarginResp {
  symbol?: string;
  margin?: string;
  position_side?: 'NONE' | 'LONG' | 'SHORT';
}
