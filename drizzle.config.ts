import "dotenv/config";
import { defineConfig } from "drizzle-kit";

function getDbCredentials() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return { url: "" };

  const url = new URL(databaseUrl);
  if (url.protocol !== "mysql:" && url.protocol !== "mysql2:") {
    throw new Error("DATABASE_URL must use the mysql:// protocol");
  }

  return {
    host: url.hostname,
    port: Number(url.port || 4000),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.replace(/^\/+/, "")),
    ssl: { minVersion: "TLSv1.2" },
  };
}

export default defineConfig({
  schema: "./drizzle/schema.ts",
  out: "./drizzle/migrations",
  dialect: "mysql",
  dbCredentials: getDbCredentials(),
});
