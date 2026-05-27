import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config();

const client = createClient({
  url: process.env.TURSO_DATABASE_URL || "file:local.db",
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const normalizeArgs = (params = []) => params.map((value) => value === undefined ? null : value);

const db = {
  async query(sql, params = []) {
    const result = await client.execute({ sql, args: normalizeArgs(params) });
    const rows = result.rows.map((row) => ({ ...row }));

    if (/^\s*(insert|update|delete|replace)/i.test(sql)) {
      return [{
        insertId: result.lastInsertRowid ? Number(result.lastInsertRowid) : undefined,
        affectedRows: result.rowsAffected,
      }];
    }

    return [rows];
  },

  async getConnection() {
    await client.execute("SELECT 1");
    return { release() {} };
  },
};

export default db;
