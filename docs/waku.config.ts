import tailwindcss from "@tailwindcss/vite";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import press from "fumapress/vite";
import { defineConfig } from "waku/config";

export default defineConfig({
  vite: {
    plugins: [
      press(),
      fumadocsMdx({
        globalOptions: {
          mdxOptions: {
            rehypeCodeOptions: {
              inline: "tailing-curly-colon",
              themes: {
                light: "catppuccin-latte",
                dark: "catppuccin-mocha",
              },
            },
          },
        },
      }),
      tailwindcss(),
    ],
  },
});
