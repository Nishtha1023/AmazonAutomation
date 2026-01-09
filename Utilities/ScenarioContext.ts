export type StringLike = string | string[];

export class ScenarioContext {
  private store = new Map<string, StringLike>();

  // ---------- Basic CRUD ----------

  /** Store a value (string or string[]) under a string key. */
  set(key: string, value: StringLike): void {
    this.store.set(key, value);
  }

  /** Store a single string value. */
  setString(key: string, value: string): void {
    this.store.set(key, value);
  }

  /** Store an array of strings. */
  setStrings(key: string, value: string[]): void {
    this.store.set(key, value);
  }

  /** Retrieve the raw value (string | string[]). Throws if missing. */
  get(key: string): StringLike {
    if (!this.store.has(key)) {
      throw new Error(`ScenarioContext: key "${key}" not found.`);
    }
    return this.store.get(key)!;
  }

  /** Try retrieve the raw value; returns undefined if missing. */
  tryGet(key: string): StringLike | undefined {
    return this.store.get(key);
  }

  /** Retrieve a string value strictly. Throws if missing or not a string. */
  getString(key: string): string {
    const v = this.get(key);
    if (typeof v !== "string") {
      throw new Error(`ScenarioContext: value for "${key}" is not a string.`);
    }
    return v;
  }

  /** Retrieve string[] strictly. Throws if missing or not an array. */
  getStrings(key: string): string[] {
    const v = this.get(key);
    if (!Array.isArray(v)) {
      throw new Error(`ScenarioContext: value for "${key}" is not a string[].`);
    }
    return v;
  }

  /** Try retrieve string; returns undefined if missing or wrong type. */
  tryGetString(key: string): string | undefined {
    const v = this.tryGet(key);
    return typeof v === "string" ? v : undefined;
  }

  /** Try retrieve string[]; returns undefined if missing or wrong type. */
  tryGetStrings(key: string): string[] | undefined {
    const v = this.tryGet(key);
    return Array.isArray(v) ? v : undefined;
  }

  /** Retrieve a value or return the provided default. */
  getOrDefault(key: string, defaultValue: StringLike): StringLike {
    return this.store.get(key) ?? defaultValue;
  }

  /** Check if a key exists. */
  has(key: string): boolean {
    return this.store.has(key);
  }

  /** Remove a key; returns true if it was present. */
  remove(key: string): boolean {
    return this.store.delete(key);
  }

  /** Clear the whole context. */
  clear(): void {
    this.store.clear();
  }

  // ---------- Helpers for arrays & normalization ----------

  /** Ensure the stored value becomes a string[] (wrap string into array if needed). */
  ensureArray(key: string): string[] {
    const v = this.tryGet(key);
    if (v === undefined) {
      const empty: string[] = [];
      this.store.set(key, empty);
      return empty;
    }
    if (Array.isArray(v)) return v;
    const arr = [v];
    this.store.set(key, arr);
    return arr;
  }

  /** Append a value to an array key (creates array if it doesn't exist). */
  append(key: string, value: string): void {
    const arr = this.ensureArray(key);
    arr.push(value);
  }

  /** Append a value only if not already present (array key). */
  appendUnique(key: string, value: string): void {
    const arr = this.ensureArray(key);
    if (!arr.includes(value)) arr.push(value);
  }

  /** Merge an array of values into an array key. */
  appendAll(key: string, values: string[]): void {
    const arr = this.ensureArray(key);
    arr.push(...values);
  }

  /** Remove a specific value from an array key; returns true if removed. */
  removeValue(key: string, value: string): boolean {
    const arr = this.tryGetStrings(key);
    if (!arr) return false;
    const idx = arr.indexOf(value);
    if (idx >= 0) {
      arr.splice(idx, 1);
      return true;
    }
    return false;
  }

  /** Get a string[] for any value (string -> [string], array -> array). Throws if missing. */
  getAsArray(key: string): string[] {
    const v = this.get(key);
    return Array.isArray(v) ? v : [v];
  }

  /** Get a single string by joining array values with a delimiter (default ','). Throws if missing. */
  getJoined(key: string, delimiter = ","): string {
    const v = this.get(key);
    return Array.isArray(v) ? v.join(delimiter) : v;
  }

  // ---------- Snapshot & clone ----------

  /** Snapshot as a plain object. */
  toObject(): Record<string, StringLike> {
    const obj: Record<string, StringLike> = {};
    for (const [k, v] of this.store) obj[k] = Array.isArray(v) ? [...v] : v;
    return obj;
  }

  /** Clone the context (shallow; arrays are shallow-copied). */
  clone(): ScenarioContext {
    const next = new ScenarioContext();
    for (const [k, v] of this.store) {
      next.set(k, Array.isArray(v) ? [...v] : v);
    }
    return next;
  }

  // ---------- Optional string<->array conversions ----------

  /** Convert a string value to an array by splitting using a delimiter. */
  splitToArray(key: string, delimiter = ","): void {
    const v = this.getString(key);
    this.store.set(
      key,
      v.split(delimiter).map((s) => s.trim())
    );
  }

  /** Convert an array value to a single string by joining with a delimiter. */
  joinToString(key: string, delimiter = ","): void {
    const v = this.getStrings(key);
    this.store.set(key, v.join(delimiter));
  }
}
