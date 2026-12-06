// Security headers on every response. The enforced CSP only blocks things the site never does (plugins,
// <base> hijacking, framing by other sites, posting forms elsewhere). The full allow-list runs report-only,
// so AdSense, Vercel Analytics and the in-browser Python runner (Pyodide) can't be broken by it; tighten later.
const reportOnlyCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net https://www.google.com https://www.gstatic.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://cdn.jsdelivr.net https://va.vercel-scripts.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.adtrafficquality.google https://cdn.jsdelivr.net https://pypi.org https://files.pythonhosted.org https://vitals.vercel-insights.com",
  "frame-src https://*.googlesyndication.com https://*.doubleclick.net https://www.google.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com",
  "media-src 'self' blob: data:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'; upgrade-insecure-requests",
  },
  { key: "Content-Security-Policy-Report-Only", value: reportOnlyCsp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // One address for search engines: send the bare domain and the Vercel URL to www.aiinbed.com.
  // Plain Markdown of any lesson for AI assistants: add .md to its address.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/learn/:level/:slug.md", destination: "/md/:level/:slug" },
        { source: "/blog/:slug.md", destination: "/blog-md/:slug" },
        { source: "/everyday-ai/:slug.md", destination: "/everyday-md/:slug" },
      ],
    };
  },
  async redirects() {
    return ["aiinbed.com", "ai-in-bed.vercel.app"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://www.aiinbed.com/:path*",
      permanent: true,
    }));
  },
};

export default nextConfig;
