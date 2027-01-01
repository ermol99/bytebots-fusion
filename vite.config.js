import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const playgama = mode === "playgama";
  return {
    root: "src",
    base: "./",
    publicDir: playgama ? "../playgama-public" : "../public",
    define: {
      __PLAYGAMA__: JSON.stringify(playgama),
    },
    build: {
      outDir: playgama ? "../dist-playgama" : "../dist",
      emptyOutDir: true,
      assetsInlineLimit: 0,
      rollupOptions: playgama ? { input: "src/playgama.html" } : undefined,
    },
  };
});
