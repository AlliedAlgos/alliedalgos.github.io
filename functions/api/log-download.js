// Cloudflare Pages Function: POST /api/log-download
// Forwards download requests to Discord. The webhook URL lives in the
// DISCORD_WEBHOOK_URL secret (Cloudflare dashboard → Pages → Settings → Variables), never in the page.

const clip = (v, n) => String(v ?? "").trim().slice(0, n);

export async function onRequestPost({ request, env }) {
  if (!env.DISCORD_WEBHOOK_URL) return new Response(null, { status: 204 });

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }

  const subject = clip(body.subject, 100);
  const team = clip(body.team, 100);
  const email = clip(body.email, 150);
  if (!subject || !team) return new Response("Bad request", { status: 400 });

  const fields = [
    { name: "Resource", value: `\`${subject}\``, inline: true },
    { name: "Requesting Team", value: team, inline: true },
  ];
  if (email) fields.push({ name: "Email", value: email, inline: true });

  await fetch(env.DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      allowed_mentions: { parse: [] },
      embeds: [{
        title: "📥 NEW ARCHIVE ACCESS",
        color: 3447003,
        fields,
        footer: { text: "LOGISTICS_BOT | ALLIED ALGORITHMS" },
        timestamp: new Date().toISOString(),
      }],
    }),
  });

  return new Response(null, { status: 204 });
}
