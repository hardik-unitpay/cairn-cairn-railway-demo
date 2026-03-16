const server = Bun.serve({
  port: process.env.PORT || 3000,
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/health") {
      return Response.json({ 
        status: "ok",
        runtime: "bun",
        db: !!process.env.DATABASE_URL,
        redis: !!process.env.REDIS_URL,
        storage: !!process.env.S3_ENDPOINT,
      });
    }

    // Nice HTML page for browser viewing
    if (req.headers.get("accept")?.includes("text/html")) {
      const html = `<!DOCTYPE html>
<html>
<head>
  <title>Cairn Demo</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #0a0a0a; color: #e5e5e5; font-family: -apple-system, system-ui, sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
    .card { background: #141414; border: 1px solid #262626; border-radius: 12px; padding: 40px; max-width: 500px; width: 100%; }
    h1 { font-size: 28px; margin-bottom: 8px; }
    .subtitle { color: #737373; font-size: 14px; margin-bottom: 24px; }
    .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #1a1a1a; font-size: 14px; }
    .label { color: #737373; }
    .value { font-family: monospace; }
    .ok { color: #22c55e; }
    .na { color: #737373; }
    .footer { margin-top: 24px; text-align: center; color: #737373; font-size: 12px; }
    .accent { color: #8b5cf6; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Cairn Demo</h1>
    <p class="subtitle">Deployed with <span class="accent">cairn deploy</span> — one file, one command</p>
    <div class="row"><span class="label">Runtime</span><span class="value">Bun</span></div>
    <div class="row"><span class="label">Database</span><span class="value ${process.env.DATABASE_URL ? 'ok' : 'na'}">${process.env.DATABASE_URL ? 'Connected' : 'Not configured'}</span></div>
    <div class="row"><span class="label">Redis</span><span class="value ${process.env.REDIS_URL ? 'ok' : 'na'}">${process.env.REDIS_URL ? 'Connected' : 'Not configured'}</span></div>
    <div class="row"><span class="label">Storage</span><span class="value ${process.env.S3_ENDPOINT ? 'ok' : 'na'}">${process.env.S3_ENDPOINT ? 'Connected' : 'Not configured'}</span></div>
    <div class="row"><span class="label">Timestamp</span><span class="value">${new Date().toISOString()}</span></div>
    <div class="footer">One config file. Every service. Any cloud.</div>
  </div>
</body>
</html>`;
      return new Response(html, { headers: { "Content-Type": "text/html" } });
    }

    return Response.json({
      app: "cairn-demo",
      message: "Deployed with Cairn — one file, one command",
      timestamp: new Date().toISOString(),
      infra: {
        database: process.env.DATABASE_URL ? "connected" : "not configured",
        redis: process.env.REDIS_URL ? "connected" : "not configured",
        storage: process.env.S3_ENDPOINT ? "connected" : "not configured",
      },
    });
  },
});
console.log("Server running on port " + server.port);
