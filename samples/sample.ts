// Use this file for screenshots so every port is compared on the same code.
import { BunnyClient } from "@bunny.net/sdk";

type PurgeResult = { zone: string; ms: number };

enum Region {
  Europe = "EU",
  NorthAmerica = "NA",
}

const RETRIES = 3;
const pattern = /^release-\d+$/;

/** Purge a pull zone and report how long it took. */
export async function purge(zoneId: number, region = Region.Europe): Promise<PurgeResult> {
  const client = new BunnyClient(process.env.BUNNY_API_KEY);
  const started = performance.now();

  try {
    await client.pullZones.purge(zoneId, { retries: RETRIES, tag: `release-${Date.now()}` });
  } catch (error) {
    console.error("Purge failed", { zoneId, region, error });
    throw error;
  }

  return { zone: String(zoneId), ms: performance.now() - started };
}

export class Cache<T> {
  #items = new Map<string, T>();

  get(key: string): T | undefined {
    return this.#items.get(key);
  }

  set(key: string, value: T): this {
    if (!pattern.test(key)) return this;
    this.#items.set(key, value);
    return this;
  }
}
