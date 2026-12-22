import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://pawansikawat.github.io",
  base: process.env.PORTFOLIO_BASE ?? "/",
  trailingSlash: "always",
});
