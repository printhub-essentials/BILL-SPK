export default {
  async fetch(request, env) {
    if (!env.SITE_PASSWORD) {
      return new Response("Akses belum dikonfigurasi.", { status: 503 });
    }

    const expected = `Basic ${btoa(`printhub:${env.SITE_PASSWORD}`)}`;

    if (request.headers.get("Authorization") !== expected) {
      return new Response("Masukkan kredensial untuk membuka situs.", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="PRINTHUB", charset="UTF-8"',
          "Cache-Control": "no-store"
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
