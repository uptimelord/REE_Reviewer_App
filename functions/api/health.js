import { ensureSchema, jsonResponse } from "../_shared/db.js";

export async function onRequestGet(context) {
  const { env } = context;
  const dbBound = Boolean(env && env.DB && typeof env.DB.prepare === "function");
  const accessCodeRequired = Boolean(env && env.ACCESS_CODE);

  if (!dbBound) {
    return jsonResponse({
      ok: true,
      mode: "cloudflare-pages-static",
      dbBound: false,
      accessCodeRequired,
      message: "Attach a D1 SQLite database binding named DB in Cloudflare Pages Settings to enable cloud sync.",
    });
  }

  try {
    await ensureSchema(env.DB);
    await env.DB.prepare("SELECT 1 AS alive").first();
    return jsonResponse({
      ok: true,
      mode: "cloudflare-d1-sqlite",
      dbBound: true,
      accessCodeRequired,
    });
  } catch (err) {
    console.error("D1 health check failed:", err);
    return jsonResponse(
      {
        ok: false,
        mode: "cloudflare-d1-sqlite",
        dbBound: true,
        accessCodeRequired,
        error: "Could not reach the D1 SQLite database.",
      },
      503
    );
  }
}
