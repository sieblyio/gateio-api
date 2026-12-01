import WebSocket from 'isomorphic-ws';

import { GateBaseUrlKey } from '../types/shared.js';

export interface CustomFetchRequestInit {
  method: string;
  headers: Record<string, string>;
  body?: string;
  signal?: AbortSignal;
}

export interface CustomFetchResponse {
  status: number;
  statusText: string;
  headers: { forEach(callback: (value: string, key: string) => void): void };
  text(): Promise<string>;
}

export type CustomFetch = (
  url: string,
  init: CustomFetchRequestInit,
) => Promise<CustomFetchResponse>;

export interface RestClientOptions {
  /**
   * Optional fetch-compatible REST transport. Default: unset (axios).
   * Pass native fetch or a wrapper, e.g. for a Cloudflare Workers service binding.
   * Axios-only network options, adapters, agents and interceptors are ignored,
   * except timeout, which uses AbortSignal.timeout() when supported.
   */
  customFetch?: CustomFetch;

  /** Your API key */
  apiKey?: string;

  /** Your API secret */
  apiSecret?: string;

  /** Use the Gate TestNet REST host. */
  useTestnet?: boolean;

  /**
   * Ignored by REST clients. Gate REST has no recvWindow; it uses a Timestamp header
   * with a fixed 60-second tolerance, so keep the system clock in sync.
   * To offset WebSocket signature timestamps, set `recvWindow` in the WebsocketClient options.
   * @deprecated Ignored by REST clients; retained for backwards compatibility.
   */
  recvWindow?: number;

  /** Default: false. If true, we'll throw errors if any params are undefined */
  strictParamValidation?: boolean;

  /**
   * Optionally override API protocol + domain
   * e.g baseUrl: 'https://api.gate.io'
   **/
  baseUrl?: string;

  // manually override with one of the known base URLs in the library
  baseUrlKey?: GateBaseUrlKey;

  /** Default: true. whether to try and post-process request exceptions (and throw them). */
  parseExceptions?: boolean;

  /**
   * Enable keep alive for REST API requests (via axios).
   * See: https://github.com/tiagosiebler/bybit-api/issues/368
   */
  keepAlive?: boolean;

  /**
   * When using HTTP KeepAlive, how often to send TCP KeepAlive packets over sockets being kept alive. Default = 1000.
   * Only relevant if keepAlive is set to true.
   * Default: 1000 (defaults comes from https agent)
   */
  keepAliveMsecs?: number;

  /**
   * Allows you to provide a custom "signMessage" function, e.g. to use node's much faster createHmac method
   *
   * Look in the examples folder for a demonstration on using node's createHmac instead.
   */
  customSignMessageFn?: (message: string, secret: string) => Promise<string>;
}

export function serializeParams<T extends Record<string, any> | undefined = {}>(
  params: T,
  strict_validation: boolean | undefined,
  encodeValues: boolean,
  prefixWith: string,
): string {
  if (!params) {
    return '';
  }

  const queryString = Object.keys(params)
    .sort()
    .map((key) => {
      const value = params[key];
      if (strict_validation === true && typeof value === 'undefined') {
        throw new Error(
          'Failed to sign API request due to undefined parameter',
        );
      }
      const encodedValue = encodeValues ? encodeURIComponent(value) : value;
      return `${key}=${encodedValue}`;
    })
    .join('&');

  // Only prefix if there's a value
  return queryString ? prefixWith + queryString : queryString;
}

/** Global TestNet REST host. Gate docs: spot and futures. */
const GATE_TESTNET_REST_URL = 'https://api-testnet.gateapi.io/api/v4';

const GATE_BASE_URLS: Record<GateBaseUrlKey, string> = {
  live: 'https://api.gateio.ws/api/v4',
  futuresLiveAlternative: 'https://fx-api.gateio.ws/api/v4',
  testnet: GATE_TESTNET_REST_URL,
  // Same host as testnet. The old fx-api-testnet.gateio.ws host returns 502.
  futuresTestnet: GATE_TESTNET_REST_URL,
};

export function getRestBaseUrl(restClientOptions: RestClientOptions): string {
  if (restClientOptions.baseUrl) {
    return restClientOptions.baseUrl;
  }

  if (restClientOptions.baseUrlKey) {
    return GATE_BASE_URLS[restClientOptions.baseUrlKey];
  }

  if (restClientOptions.useTestnet) {
    return GATE_BASE_URLS.testnet;
  }

  return GATE_BASE_URLS.live;
}

export const CHANNEL_ID = 'gateapinode';

export interface MessageEventLike {
  target: WebSocket;
  type: 'message';
  data: string;
}

export function isMessageEvent(msg: unknown): msg is MessageEventLike {
  if (typeof msg !== 'object' || !msg) {
    return false;
  }

  const message = msg as MessageEventLike;
  return message['type'] === 'message' && typeof message['data'] === 'string';
}
