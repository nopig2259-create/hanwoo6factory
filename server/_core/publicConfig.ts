// Public runtime configuration exposed to the browser as `window.__MANUS_CONFIG__`.
// Only the explicitly named values below are ever included. Server-only secrets
// (API keys, signing secrets, database URLs) must never be added here.

type Env = Record<string, string | undefined>;

export type PublicPlatformConfig = {
  projectId: string;
  oauthPortalUrl: string;
  apiUrl: string;
  apiBrowserKey: string;
};

export function publicPlatformConfig(env: Env = process.env): PublicPlatformConfig {
  return {
    projectId: env.MANUS_PROJECT_ID ?? env.VITE_APP_ID ?? "",
    oauthPortalUrl: env.MANUS_OAUTH_PORTAL_URL ?? env.VITE_OAUTH_PORTAL_URL ?? "",
    apiUrl: env.MANUS_API_URL ?? env.VITE_FRONTEND_FORGE_API_URL ?? "",
    apiBrowserKey: env.MANUS_API_BROWSER_KEY ?? env.VITE_FRONTEND_FORGE_API_KEY ?? "",
  };
}

export function publicPlatformScript(env: Env = process.env): string {
  // Escape "<" so the serialized config can never close a surrounding <script> tag.
  const json = JSON.stringify(publicPlatformConfig(env)).replace(/</g, "\\u003c");
  return `window.__MANUS_CONFIG__ = ${json};\n`;
}
