export interface Row {
  [column: string]: unknown;
}

/** Minimal database client used by the service layer. */
export const db = {
  async query(sql: string, params: unknown[] = []): Promise<Row[]> {
    console.log('query', sql, params);
    return [];
  },
};
