import { djangoApi } from "./apiProxy.js";
import { defineConfig, loadEnv, transformWithEsbuild } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ["DJANGO_", "VITE_"]);
  const server = { port: 5175, strictPort: true };
  const api = djangoApi(process.env.DJANGO_API_ORIGIN || env.DJANGO_API_ORIGIN);
  return {
    define: { __MAP_TILE_URL__: JSON.stringify(process.env.VITE_MAP_TILE_URL || env.VITE_MAP_TILE_URL || "") },
    plugins: [
      { name: "django-api", configureServer: api, configurePreviewServer: api },
      {
        name: "jsx-in-source-js",
        enforce: "pre",
        transform(code, id) {
          if (/\/(app|components)\/.*\.js$/.test(id) && !id.includes("/node_modules/")) {
            return transformWithEsbuild(code, id, { loader: "jsx", jsx: "automatic" });
          }
        },
      },
      react(),
    ],
    optimizeDeps: { esbuildOptions: { loader: { ".js": "jsx" } } },
    server,
    preview: server,
  };
});
