// Social crawlers read the built HTML without running JavaScript.
const host = process.env.VERCEL_ENV === 'production'
  ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  : process.env.VERCEL_URL;
const site = process.env.SITE_URL || (host && `https://${host}`);

export default {
  server: { allowedHosts: true },
  plugins: [{
    name: 'social-preview',
    transformIndexHtml(html) {
      if (!site) return html;
      const url = new URL('/', site).href;
      return html.replaceAll('content="/share.jpg"', `content="${url}share.jpg"`)
        .replace('</head>', `<meta property="og:url" content="${url}" />\n  </head>`);
    },
  }],
};
