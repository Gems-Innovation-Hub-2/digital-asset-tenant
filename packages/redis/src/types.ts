type CacheValue = string | number | boolean | object;

export interface CacheEventsPayload<T = CacheValue> {
  key: string;
  value?: T;
  ttl?: number; // seconds
}

export interface CacheEventsMap {
  create: CacheEventsPayload;
  update: CacheEventsPayload;
  delete: { key: string };
  fetch: CacheEventsPayload;
}
