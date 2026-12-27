(function astroWorker({ release, routes, files, shell, prefix="astro-bearings-static-" }) {
  const cacheName = prefix + release;
  const pages = new Set(routes);
  const assets = new Set(Object.keys(files).filter((path) => path !== shell));
  const cached = async (path) =>
    (await caches.open(cacheName)).match(path, { ignoreVary: true });

  self.addEventListener("install", (event) => {
    // One atomic release. The browser rejects missing assets, redirects or bytes
    // from a different release. Only the compiled, anonymous start page is saved.
    const requests = Object.entries(files).map(
      ([path, integrity]) =>
        new Request(path, {
          credentials: "omit",
          cache: "reload",
          mode: "same-origin",
          redirect: "error",
          referrerPolicy: "no-referrer",
          integrity,
        }),
    );
    event.waitUntil(
      caches.open(cacheName).then((cache) => cache.addAll(requests)),
    );
  });

  self.addEventListener("activate", (event) => {
    // Let old tabs finish naturally so their code and assets stay in sync.
    event.waitUntil(
      (async () => {
        const keys = await caches.keys();
        await Promise.all(
          keys
            .filter((key) => key.startsWith(prefix) && key !== cacheName)
            .map((key) => caches.delete(key)),
        );
        await self.clients.claim();
      })(),
    );
  });

  async function page(request) {
    try {
      return await fetch(request);
    } catch (error) {
      const fallback = await cached(shell);
      if (!fallback) throw error;
      return fallback;
    }
  }

  async function asset(request, path) {
    try {
      const hit = await cached(path);
      if (hit) return hit;
    } catch {
      // Site storage may have become unavailable since installation.
    }
    return fetch(request);
  }

  self.addEventListener("fetch", (event) => {
    const request = event.request;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin || request.method !== "GET") return;
    if (request.headers.has("range") || request.headers.has("authorization"))
      return;
    if (request.mode === "navigate") {
      const path = url.pathname.endsWith("/")
        ? url.pathname
        : url.pathname + "/";
      if (pages.has(path)) event.respondWith(page(request));
    } else if (!url.search && assets.has(url.pathname)) {
      event.respondWith(asset(request, url.pathname));
    }
    // No write on fetch. API responses, downloads and visits never enter this cache.
  });
})({"release":"e62904a0eaf8de3f9f","routes":["/astro/"],"files":{"/astro/app.webmanifest":"sha256-8NOMd4viqk5ZLxCcyic5/0ojZQTKyBmLd8rc6irFWKs=","/astro/assets/dm-sans-extra-wght-normal-C8QhzAqN.woff2":"sha256-kjxlZhUxqw/wE/pu17Dj6cFBrh16Z2JYfxsGLW6idb8=","/astro/assets/dm-sans-latin-ext-wght-normal-B9sJhHgp.woff2":"sha256-ZBupSLn4DOjhuojD7zuCyIz7SV+D74sII6ZGgIbEJH0=","/astro/assets/dm-sans-latin-wght-normal-DZLx6dj7.woff2":"sha256-tfUuXrqAB7FoWMnvd2i7w6pqY+ilFv8qlA/nsNKe+Cs=","/astro/assets/eb-garamond-latin-400-italic-B_skiSp4.woff2":"sha256-5INMTCxivG9/0oH6UgZdS/QRw7SFOBOJ2F3QlDt0x0E=","/astro/assets/eb-garamond-latin-400-normal-BKo5Ze7N.woff2":"sha256-PebdkkMX98VivRCKoEKo3Sbn+To9TQQM8d3UqIyeEFE=","/astro/assets/ibm-plex-mono-latin-400-normal-pQfRb10J.woff2":"sha256-s5i7msWFGn8wmE3FAXQfkP5X7m0zKA1cnX7pvGPKEcg=","/astro/assets/ibm-plex-sans-latin-400-normal-BVAv1iAp.woff2":"sha256-akSHH8rl5WuPXKFDUdZpPqQrTdaAc1vvuzJukVnkAT4=","/astro/assets/ibm-plex-sans-latin-500-normal-CDZzv9iZ.woff2":"sha256-TenOAXVCFueDukCToVKgE9zkv33XlIzV0cwI+HV1TXE=","/astro/assets/index-H5DeFpPB.css":"sha256-lA2WFnJj8vAAW7rSL1UKI9IPgW5/y8kVsa8i12mgEyk=","/astro/assets/index-uNn8zBax.js":"sha256-0sJW25JswSStczUUPX2Kkc9TKpB8M5ejLf3Ytlqph8Y=","/astro/assets/newsreader-extra-standard-italic-CmrazUkl.woff2":"sha256-y4L/JM/DSaIwDpZ03KmCtLhj1hlQeNxI3QI/JRssvqk=","/astro/assets/newsreader-extra-standard-normal-bKMxuGGf.woff2":"sha256-XMWV//W1rUW+5INrrFcGOelQ7j1D0j9bDxg0J6nLdV8=","/astro/assets/newsreader-latin-ext-standard-italic-8VXUid7T.woff2":"sha256-g0iZ5mOP0BSEt2TrBvL5i/moGhQSsnBUKwrKMPC01S8=","/astro/assets/newsreader-latin-ext-standard-normal-CzgWZRbS.woff2":"sha256-2ZnKSoxL8sTXEkIMjjn+nfyDXxusyMoJCfTpgaJp9zs=","/astro/assets/newsreader-latin-standard-italic-BJ-cfm0C.woff2":"sha256-GUiwxtreqI6yQsYtUw1kWF9IqqyDdLUHm4fibtAig7c=","/astro/assets/newsreader-latin-standard-normal-CY_l4d1r.woff2":"sha256-IytZyz4xOMIJGVoTry2QkkZYlmPoA3gevUplNiTXGe8=","/astro/assets/newsreader-vietnamese-standard-italic-Bdj3NtT-.woff2":"sha256-lilLtPbDA42iAuXvwIAqDmAoOv5b9/Qj48tIpTnnlwo=","/astro/assets/newsreader-vietnamese-standard-normal-C960cOlD.woff2":"sha256-lUKOQG6PVv+UhLvx8wHm8AvKxCQ31S4ZPL/8YXzgF+g=","/astro/assets/noto-sans-symbols-2-braille-400-normal-D9ngDbCk.woff2":"sha256-AIf9qr6AAPNJpmjZFY+JAeOcGSpwHUun7TTpN3vjYi0=","/astro/assets/noto-sans-symbols-2-latin-400-normal-CMv8izXz.woff2":"sha256-enqV4EkIj2c8rEMiiunmTO85dn5Q5U+JyKUIPN+sWBI=","/astro/assets/noto-sans-symbols-2-latin-ext-400-normal-D77T6Hj_.woff2":"sha256-rn+ORogRhZiOSjHAWJozgS/97nyjvpP6AZUAQi4SqL4=","/astro/assets/noto-sans-symbols-2-math-400-normal-jY4wMgIy.woff2":"sha256-lli5qrde0BApgdiJDoM78nPpjOPlPh2x09OasEvowwQ=","/astro/assets/noto-sans-symbols-2-symbols-400-normal-C9N4c72Y.woff2":"sha256-Uz+dJSIxyMbOLYrUpiiL3OAw03//dk2cqbzGI3h6Upk=","/astro/assets/noto-sans-symbols-latin-400-normal-DDyvUO3I.woff2":"sha256-bqhBs5D8BuM93Ek7PYvwDfqeeZmjw+ZAIwaLB2vykfU=","/astro/assets/noto-sans-symbols-latin-ext-400-normal-Cc6qWuGw.woff2":"sha256-AEtRkLC6YlJ9ePyfVwIsJXs4zudjUXoSrYq3P/qhp7U=","/astro/assets/noto-sans-symbols-symbols-400-normal-BNlBplGq.woff2":"sha256-1P3sLArHBt9LwYsWJ8nRMaXMNEobC7a+yfY7RYky/X0=","/astro/book.webp":"sha256-x8Mmk5tbM3/uNGMNrI8pZqHsYGU70+LJMmIMy9lWmBc=","/astro/cities.json":"sha256-I3w608YcsqWPtfB2UH3JUOOu8TrmbjJV4yULd6QO4tY=","/astro/compass-180.png":"sha256-XSZrIF3ZOIVX1TQEOK3BVQQ6bCrrLoJpS2kYyQpV46c=","/astro/compass-192.png":"sha256-uqp3rVxW6LDwSASeHr3BgNr+Kycp7MAvaP7T+qXc3xQ=","/astro/compass-512.png":"sha256-D+huUwqaXcbFpMmZj4MlhMkXynOXbrvJeccm0Uon7Tg=","/astro/compass-mark.svg":"sha256-0U05SJIis5UKlfZCmYNbcJUGRsCQWCKh7Z4ZrWeDpMk=","/astro/corona-australis-4k.jpg":"sha256-YVNM6JOVFn2dnFSwWRavMrmC6jAIkjhEOrl04Va/dDI=","/astro/fallback.webp":"sha256-zxBaqoIJvJBleRkDwEJexKM9aftW4r6/zslwHyBfqu4=","/astro/galaxy.webp":"sha256-PCQN2mQVNZrS5qf5KwC4fNEkZHQU8bvrQL2PiHoJ5qs=","/astro/":"sha256-J38n+Dg444yRcsAgFUqaD5QbgcorFDTImC9dc+uLveA=","/astro/planets/ariel.webp":"sha256-Kym4Jk2j/VnY3He+3/mNQOCwq8xiFYR71v4i7TigdQw=","/astro/planets/callisto.webp":"sha256-PSK3IpCUdh8WeZffAzu9yxtm+cATF6gev8FiPJBA/Bg=","/astro/planets/deimos.webp":"sha256-nRcY+Sqim+QcB3xnbVb0bIgHGD0MLmREDHAaVxO8eh8=","/astro/planets/dione.webp":"sha256-sQdI8W7wxyVQFaReUosFj4gwDYnG3YZ2zWisgejtyGs=","/astro/planets/enceladus.webp":"sha256-Dtj0L0dnvCG1KERkCimSPNcP5JZx7tHbJI6a2Lj0s4M=","/astro/planets/europa.webp":"sha256-5imPV7jfbUZgF9Vt1OFYnW5nzo6TUCQSlpFTYxnELt0=","/astro/planets/ganymede.webp":"sha256-v0/LVJCJ+0y1jtGSKw1lb+/Z8Zx/3zobgUt0ddG6VHY=","/astro/planets/io.webp":"sha256-TjKgUgV4Dmjfl8qthVWJ1GROmmI0vvUqmJThOuAG71c=","/astro/planets/jupiter.webp":"sha256-1ecxn0v12NNNaX7JzVKQUor/+XZLyLlP+Y/QDSq2k9s=","/astro/planets/mars.webp":"sha256-5Ml1ceucO7fc1RbTOqx/zy3ixAqc84F3h34PHxn2g4k=","/astro/planets/mercury.webp":"sha256-J0AdD7u5cUtXYXyfXcGKBXp1LAz/1zCt2FnBHNhy/vE=","/astro/planets/moon.webp":"sha256-1QW0NmKtFgYoEPI6GQy8+Aw1cGCxz9dj2t/hFhI8dWY=","/astro/planets/neptune.webp":"sha256-6Psy633Fu2keBPqrJJK9sii6fOqev98VIsrl4Ngv60E=","/astro/planets/oberon.webp":"sha256-3TjARStqI/jCSCirGjDIzF1mBbRxvVqyU+6Mfp02uSM=","/astro/planets/phobos.webp":"sha256-o1AQcCMY2YwmovytOpaijwchhL34kBD0igHpgiD8wWI=","/astro/planets/rhea.webp":"sha256-zwKWzdwEgzfzb7haiL1WunBKWpTrbnUFqiRq6QNpwpI=","/astro/planets/rings.webp":"sha256-ceHKUDjLYJzkJk5mMoieKlbqQ2+jXqvfy7W3WbZIq4g=","/astro/planets/saturn.webp":"sha256-4fT19nIa2YPZJMPOKZ+SjV0qQIxdsv+IMyO1GK7rz4c=","/astro/planets/sun.webp":"sha256-0X3lSrCCCdcNoBYI0AISwM/4Edi86AqXuxFUntWtx48=","/astro/planets/titania.webp":"sha256-eKmm6qaaUKILaCqY5e3hARGzEnqsSdD2jjCjb68mr5o=","/astro/planets/triton.webp":"sha256-CGQnW9ZoYpdv7jwqP4XLCY/WFTlFSY08/oqsux2T5R8=","/astro/planets/uranus.webp":"sha256-VrxI3i4so/2ERq6SBa51s9y9jROm7Evm27n7gxkBZB8=","/astro/planets/venus.webp":"sha256-NeGdjF1/c4rwA2zB0vUgD4BI0+lp+i4Z6yXKtAfa87U=","/astro/share.jpg":"sha256-WNdmIYHkx/JxomPj7Wo+mYCnFxhAZKxpNGTvrmkTyGI=","/astro/tools.webp":"sha256-jNd+tIBp1PlZkhk49RQX3vNKWq5wvBNfvwLLRjhwV54="},"shell":"/astro/","prefix":"astro-ascendant-demo-"});