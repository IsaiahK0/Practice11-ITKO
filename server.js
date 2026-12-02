// server.js - Practice 12: Using environment variables in a deployed app
const http = require("http");

// Cloud platforms assign the port through an environment variable;
// 3000 is only used when running locally.
const PORT = process.env.PORT || 3000;

// GREETING is set in the platform's settings (Render > Environment).
// If it is not set, the app falls back to a default message, so the
// same code works locally and in production without being edited.
const greeting = process.env.GREETING || "Hello from your deployed app!";

const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Practice 12 - Environment Variables</title>
  <style>
    body { font-family: Arial, sans-serif; background: #111; color: #f5f5f5;
           display: flex; justify-content: center; align-items: center;
           min-height: 100vh; margin: 0; }
    .card { background: #1e1e1e; padding: 40px; border-radius: 12px;
            text-align: center; max-width: 500px; border-top: 5px solid #f8b300; }
    h1 { color: #f8b300; margin-top: 0; }
    code { background: #333; padding: 2px 6px; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>My Node.js App is Live!</h1>
    <p>Deployed by Isaiah-Taji (ITKO).</p>
    <p>Greeting: <strong>__GREETING__</strong></p>
    <p>Server time: <strong>__TIME__</strong></p>
    <p>Try: <code>/api/message</code> and <code>/api/status</code></p>
  </div>
</body>
</html>`;

const server = http.createServer((req, res) => {
  // Practice 12 route: returns the value of the GREETING environment variable
  if (req.url === "/api/message") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: greeting }));
    return;
  }
  if (req.url === "/api/status") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", uptimeSeconds: Math.round(process.uptime()) }));
    return;
  }
  if (req.url === "/" || req.url === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(
      page
        .replace("__GREETING__", greeting)
        .replace("__TIME__", new Date().toLocaleString("en-US", { timeZone: "America/New_York" }))
    );
    return;
  }
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 - Page not found");
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
