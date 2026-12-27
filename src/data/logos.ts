/**
 * The logos of the tools in `skills` (resume.ts), by the name they have there. A tool
 * without an entry shows as a word only, so nothing here is ever a stand-in.
 *
 * The files in public/logos are from Devicon (MIT), Simple Icons (CC0) and LobeHub Icons
 * (MIT), cut to their outlines so that they look the same size. `flip` is for one that is black, or partly: its lights and darks trade places in
 * the dark theme, and its colours stay.
 */
export const logos: Record<string, { file: string; flip?: true }> = {
  React: { file: "react.svg" },
  TypeScript: { file: "typescript.svg" },
  "Next.js": { file: "nextjs.svg", flip: true },
  Svelte: { file: "svelte.svg" },
  Vue: { file: "vue.svg" },
  Redux: { file: "redux.svg" },
  Zustand: { file: "zustand.webp" },
  "TanStack Query": { file: "tanstack-query.svg" },
  "Tailwind CSS": { file: "tailwind.svg" },
  "shadcn/ui": { file: "shadcn.svg", flip: true },
  "Radix UI": { file: "radix.svg", flip: true },
  "D3.js": { file: "d3.svg" },
  Motion: { file: "motion.svg", flip: true },
  "three.js": { file: "threejs.svg", flip: true },
  WebGPU: { file: "webgpu.svg" },

  "Node.js": { file: "nodejs.svg" },
  PostgreSQL: { file: "postgresql.svg" },
  "Drizzle ORM": { file: "drizzle.svg", flip: true },
  SQLite: { file: "sqlite.svg" },
  Zod: { file: "zod.svg" },
  OpenTelemetry: { file: "opentelemetry.svg" },
  Hono: { file: "hono.svg" },
  "Cloudflare D1": { file: "cloudflare.svg" },
  WebAuthn: { file: "webauthn.svg", flip: true },

  Electron: { file: "electron.svg" },
  "electron-builder": { file: "electron-builder.svg", flip: true },

  "Claude API": { file: "claude.svg" },
  MCP: { file: "mcp.svg", flip: true },
  Ollama: { file: "ollama.svg", flip: true },
  "Transformers.js": { file: "huggingface.svg" },

  Docker: { file: "docker.svg" },
  Terraform: { file: "terraform.svg" },
  "Cloudflare Workers": { file: "cloudflare-workers.svg" },
  "GitHub Actions": { file: "github-actions.svg" },
  Turborepo: { file: "turborepo.svg" },
  "pnpm workspaces": { file: "pnpm.svg" },
  Vite: { file: "vite.svg" },
  Webpack: { file: "webpack.svg" },

  Vitest: { file: "vitest.svg" },
  "React Testing Library": { file: "testing-library.svg" },
  Playwright: { file: "playwright.svg" },
  Cypress: { file: "cypress.svg", flip: true },

  Lighthouse: { file: "lighthouse.svg" },

  "Claude Code": { file: "claude-code.svg" },
  Cursor: { file: "cursor.svg", flip: true },
  Copilot: { file: "copilot.svg", flip: true },
  "MCP servers": { file: "mcp.svg", flip: true },
};
