// 라스트 존 서버: 게임 페이지를 내보내고, /ws 로 접속한 사람들을 한 대기실로 이어 줍니다.
// 게임은 원래 claude.ai 의 "room" 기능(각자 상태를 올리고 남의 상태를 읽는 방식)으로 대전했어요.
// 이 서버가 그 역할을 대신합니다: 각자 올린 상태(presence)를 모아 두고 다른 모두에게 전해 줍니다.
// 누가 맞았는지, 언제 시작하는지는 원래 게임 규칙대로 브라우저끼리 정합니다.
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { WebSocketServer } = require("ws");

const PORT = Number(process.env.PORT) || 8080;
const PUBLIC = path.join(__dirname, "public");
// Mixamo 군인 모델(soldier.glb)은 저장소·이미지에 넣지 않아요. 서버의 models 폴더에 두면 /models/ 로 내보내요.
const MODELS = process.env.MODELS_DIR || path.join(__dirname, "models");
const MAX_PLAYERS = Number(process.env.MAX_PLAYERS) || 30;
// 인간 대전을 시작하는 인원 (원래 게임은 7명)
const MIN_PLAYERS = Math.max(2, Math.min(12, Number(process.env.MIN_PLAYERS) || 7));
const MAX_MSG = 16 * 1024; // 한 번에 보내는 상태 크기 한도

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".ico": "image/x-icon", ".glb": "model/gltf-binary" };

const server = http.createServer((req, res) => {
  let url;
  try { url = new URL(req.url, "http://x"); } catch { res.writeHead(400); return res.end(); }
  if (url.pathname === "/healthz") { res.writeHead(200, { "content-type": "text/plain" }); return res.end("ok"); }
  let file;
  const isModel = url.pathname.startsWith("/models/"), root = isModel ? MODELS : PUBLIC;
  try { file = path.normalize(path.join(root, decodeURIComponent(isModel ? url.pathname.slice(7) : url.pathname))); } catch { res.writeHead(400); return res.end(); }
  if (file.includes("\0")) { res.writeHead(400); return res.end(); } // 널 문자(%00)가 든 주소는 파일을 읽을 때 예외가 나 서버가 꺼져요
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); return res.end(); }
  if (url.pathname.endsWith("/")) file = path.join(file, "index.html");
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404, { "content-type": "text/plain" }); return res.end("not found"); }
    res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream", "cache-control": "no-cache", "content-length": buf.length });
    res.end(req.method === "HEAD" ? undefined : buf);
  });
});

const peers = new Map(); // id -> { ws, alive, presence }
function broadcast(msg, except) {
  const s = JSON.stringify(msg);
  for (const [id, p] of peers) if (id !== except && p.ws.readyState === 1) p.ws.send(s);
}

const wss = new WebSocketServer({ server, path: "/ws", maxPayload: MAX_MSG });
wss.on("connection", (ws) => {
  ws.on("error", () => {}); // 가득 차서 거절한 접속의 오류도 받아야 서버가 꺼지지 않아요
  if (peers.size >= MAX_PLAYERS) { ws.send(JSON.stringify({ t: "full" })); return ws.close(); }
  const id = crypto.randomBytes(6).toString("hex");
  const me = { ws, alive: true, presence: {} };
  peers.set(id, me);
  ws.send(JSON.stringify({ t: "hello", id, min: MIN_PLAYERS, peers: [...peers].map(([pid, p]) => [pid, p.presence]) }));
  broadcast({ t: "join", id }, id);

  ws.on("pong", () => { me.alive = true; });
  ws.on("message", (buf) => {
    let m;
    try { m = JSON.parse(buf); } catch { return; }
    if (!m || m.t !== "p" || typeof m.p !== "object" || m.p === null || Array.isArray(m.p)) return;
    // 바뀐 칸만 덮어쓰기. null 이면 지우기 (claude.ai room 과 같은 방식)
    for (const [k, v] of Object.entries(m.p)) {
      if (k === "__proto__" || k === "constructor") continue;
      if (v === null) delete me.presence[k]; else me.presence[k] = v;
    }
    broadcast({ t: "p", id, p: m.p }, id);
  });
  ws.on("close", () => { peers.delete(id); broadcast({ t: "leave", id }); });
});

// 끊긴 연결 정리
setInterval(() => {
  for (const [id, p] of peers) {
    if (!p.alive) { p.ws.terminate(); peers.delete(id); broadcast({ t: "leave", id }); continue; }
    p.alive = false; p.ws.ping();
  }
}, 15000);

server.listen(PORT, () => console.log(`라스트 존 서버: http://localhost:${PORT}  (대전 시작 인원 ${MIN_PLAYERS}명)`));
