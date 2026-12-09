import type { NextConfig } from "next";

// GitHub Codespaces: aplikację otwiera się pod adresem https://<nazwa>-3000.app.github.dev,
// a Codespaces przekazuje żądania do serwera tak, jakby pochodziły z localhost:3000.
// Bez dopuszczenia tych adresów Next.js odrzuca formularze (Server Actions)
// jako żądania z obcej domeny. Poza Codespaces nic się nie zmienia.
const codespaceHost =
  process.env.CODESPACES === "true"
    ? `${process.env.CODESPACE_NAME}-3000.${process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}`
    : null;

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(codespaceHost
    ? {
        allowedDevOrigins: [codespaceHost],
        experimental: {
          serverActions: { allowedOrigins: ["localhost:3000", codespaceHost] },
        },
      }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
