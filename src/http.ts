import type { EntityRecord } from './types.js';

/** The record was changed after it was read; `current` is what is stored now, with its `etag`. */
export class RecordChangedError<T = Record<string, unknown>> extends Error {
  constructor(
    message: string,
    readonly current: EntityRecord<T>,
    /** `null` when the last change was not made through the records API. */
    readonly changedBy: string | null,
    readonly changedAt: string | null,
  ) {
    super(message);
    this.name = 'RecordChangedError';
  }
}

export async function errorText(res: Response): Promise<string> {
  const text = await res.text();
  try {
    const body = JSON.parse(text);
    return body.error ?? body.message ?? text;
  } catch {
    return text || `HTTP ${res.status}`;
  }
}
