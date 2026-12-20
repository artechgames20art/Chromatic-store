// Social crawlers read the built HTML without running JavaScript.
const PRODUCTION_URL = 'https://chromatic-pk.vercel.app';
const site = process.env.SITE_URL
  || (process.env.VERCEL_ENV === 'production' ? PRODUCTION_URL
    : process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`);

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
