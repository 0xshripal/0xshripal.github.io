import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { defineConfig } from "vite";
import { JourneyPage } from "./src/components/Journey";
import App from "./src/App";
import { profileSnapshot } from "./src/profileSnapshot";

const base = process.env.PAGES_BASE || "/";

// Use the same React markup in development and on Pages, with no client hydration.
export default defineConfig({
  base,
  plugins: [{
    name: "portfolio-html",
    transformIndexHtml: {
      order: "pre",
      handler(html) {
        return html
          .replace("%BASE_URL%avatar.png", () => base + profileSnapshot.avatar)
          .replace("<!-- JOURNEY -->", () => renderToStaticMarkup(createElement(JourneyPage, { base })))
          .replace("<!-- PORTFOLIO -->", () => renderToStaticMarkup(createElement(App, { base })));
      },
    },
    generateBundle() {
      for (const pkg of ["@fontsource-variable/inter", "@fontsource/instrument-serif"]) {
        this.emitFile({
          type: "asset",
          fileName: "licenses/" + pkg.split("/")[1] + ".txt",
          source: readFileSync("node_modules/" + pkg + "/LICENSE"),
        });
      }
    },
  }],
  build: { modulePreload: false, rollupOptions: { input: ["index.html", "journey/index.html"] } },
});
