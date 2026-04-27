import { EventEmitter } from "node:events";
import type { CacheEventsMap } from "./types";

export const cacheEvents = new EventEmitter();

export function emitEvent<K extends keyof CacheEventsMap>(
  type: K,
  payload: CacheEventsMap[K],
) {
  cacheEvents.emit(type, payload);
}
