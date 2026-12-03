import console from 'node:console';
import http from 'node:http';
import net from 'node:net';
import process from 'node:process';

const PROXY_HOST = process.env.TUNNEL_PROXY_HOST || '127.0.0.1';
const PROXY_PORT = Number(process.env.TUNNEL_PROXY_PORT || 8080);
const WEB_PORT = Number(process.env.WEB_PORT || 3000);
const API_PORT = Number(process.env.API_PORT || 4000);

function targetPortFor(urlPath = '/') {
  if (/^\/(api|socket\.io)(?:\/|\?|$)/.test(urlPath)) {
    return API_PORT;
  }
  return WEB_PORT;
}

const server = http.createServer((req, res) => {
  const targetPort = targetPortFor(req.url);
  const proxyReq = http.request(
    {
      host: '127.0.0.1',
      port: targetPort,
      method: req.method,
      path: req.url,
      headers: req.headers,
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode ?? 502, proxyRes.headers);
      proxyRes.pipe(res);
    },
  );

  proxyReq.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
    }
    res.end(
      JSON.stringify({
        code: 'BAD_GATEWAY',
        message: `Upstream 127.0.0.1:${targetPort} is unavailable.`,
      }),
    );
  });

  req.pipe(proxyReq);
});

server.on('upgrade', (req, clientSocket, head) => {
  const targetPort = targetPortFor(req.url);
  const upstream = net.connect(targetPort, '127.0.0.1', () => {
    const headerLines = [`${req.method} ${req.url} HTTP/${req.httpVersion}`];
    for (let i = 0; i < req.rawHeaders.length; i += 2) {
      headerLines.push(`${req.rawHeaders[i]}: ${req.rawHeaders[i + 1]}`);
    }
    upstream.write(`${headerLines.join('\r\n')}\r\n\r\n`);
    if (head && head.length > 0) {
      upstream.write(head);
    }
    upstream.pipe(clientSocket);
    clientSocket.pipe(upstream);
  });

  const cleanup = () => {
    if (!clientSocket.destroyed) clientSocket.destroy();
    if (!upstream.destroyed) upstream.destroy();
  };

  upstream.on('error', cleanup);
  clientSocket.on('error', cleanup);
  upstream.on('close', cleanup);
  clientSocket.on('close', cleanup);
});

server.listen(PROXY_PORT, PROXY_HOST, () => {
  console.log(
    `DuoQuest Tunnel Proxy listening on http://${PROXY_HOST}:${PROXY_PORT} -> API :${API_PORT}, Web :${WEB_PORT}`,
  );
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
