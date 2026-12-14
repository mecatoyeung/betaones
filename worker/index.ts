interface AssetsBinding {
  fetch(input: Request | string | URL, init?: RequestInit): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    // Preserve case-insensitive /ContactUs sharing with Contact-specific OG/SEO HTML
    if (/^\/contactus\/?$/i.test(pathname)) {
      const target = new URL('/contactus/index.html', url.origin);
      return env.ASSETS.fetch(new Request(target, request));
    }

    // SPA fallback for extensionless routes
    const lastSegment = pathname.split('/').pop() ?? '';
    if (!lastSegment.includes('.')) {
      const target = new URL('/index.html', url.origin);
      return env.ASSETS.fetch(new Request(target, request));
    }

    return env.ASSETS.fetch(request);
  },
};
