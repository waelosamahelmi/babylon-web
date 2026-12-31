import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.ravintolababylon.fi",
  // PREVIEW builds use flat files with relative links, so they run from any folder
  trailingSlash: "ignore",
  build: { inlineStylesheets: "auto" },
  integrations: [
    sitemap({ i18n: { defaultLocale: "fi", locales: { fi: "fi-FI", en: "en-FI", ar: "ar" } } }),
  ],
});
