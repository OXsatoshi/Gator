import { defineConfig } from "drizzle-kit";
import { readConfig } from "./src/config";
const config = readConfig();
export default defineConfig({
  schema: "src/db/",
  out: "src/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: config.dbUrl,
  },
});
