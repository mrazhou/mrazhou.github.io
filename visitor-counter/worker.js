import { DurableObject } from "cloudflare:workers";

export class Views extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS views (region TEXT PRIMARY KEY, total INTEGER NOT NULL)");
  }

  totals(region) {
    if (region) {
      this.sql.exec("INSERT INTO views VALUES (?, 1) ON CONFLICT(region) DO UPDATE SET total = total + 1", region);
    }
    return Object.fromEntries(this.sql.exec("SELECT region, total FROM views").toArray().map(row => [row.region, row.total]));
  }
}

export default {
  async fetch(request, env) {
    const origin = "https://mrazhou.github.io";
    if (request.headers.get("Origin") !== origin || new URL(request.url).pathname !== "/views") {
      return new Response(null, {status:403});
    }
    const headers = {"Access-Control-Allow-Origin": origin, "Cache-Control":"no-store"};
    if (!["GET","POST"].includes(request.method)) return new Response(null,{status:405,headers});
    const code = request.cf?.country;
    const count = request.method === "POST" && /^[A-Z]{2}$/.test(code) && code !== "XX"
      && request.headers.get("DNT") !== "1" && request.headers.get("Sec-GPC") !== "1";
    const db = env.COUNTS.get(env.COUNTS.idFromName("homepage"));
    return Response.json(await db.totals(count ? code : null), {headers});
  }
};
