export default {
  async fetch(request, env) {
    const origin = "https://mrazhou.github.io";
    if (request.headers.get("Origin") !== origin || new URL(request.url).pathname !== "/views") {
      return new Response(null, { status: 403 });
    }
    const headers = { "Access-Control-Allow-Origin": origin, "Cache-Control": "no-store" };
    if (!["GET", "POST"].includes(request.method)) return new Response(null, { status: 405, headers });
    const code = request.cf?.country;
    const count = request.method === "POST" && /^[A-Z]{2}$/.test(code) && code !== "XX"
      && request.headers.get("DNT") !== "1" && request.headers.get("Sec-GPC") !== "1";
    const list = env.COUNTS.prepare("SELECT region, total FROM views");
    const data = count ? (await env.COUNTS.batch([
      env.COUNTS.prepare("INSERT INTO views (region,total) VALUES (?,1) ON CONFLICT(region) DO UPDATE SET total=total+1").bind(code),
      list
    ]))[1] : await list.all();
    return Response.json(Object.fromEntries(data.results.map(row => [row.region, row.total])), { headers });
  }
};
