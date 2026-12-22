// 无障碍博客 — Cloudflare Workers + D1
// 前台排版复刻 Simplecho 暗色主题：卡片式列表 / 头像+站名导航

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
const enc = new TextEncoder();
const IC = {
  mail: '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48H48zM0 176V384c0 35.3 28.7 64 64 64H448c35.3 0 64-28.7 64-64V176L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"/></svg>',
  wechat: '<svg viewBox="0 0 576 512" aria-hidden="true"><path d="M385.2 167.6c6.4 0 12.6.3 18.8 1.1C387.4 90.3 303.3 32 207.7 32 100.5 32 13 104.8 13 197.4c0 53.4 29.3 97.5 77.9 131.6l-19.3 58.6 68-34.1c24.4 4.8 43.8 9.7 68.2 9.7 6.2 0 12.1-.3 18.3-.8-4-12.9-6.2-26.6-6.2-40.8-.1-84.9 72.9-154 165.3-154zm-104.5-52.9c14.5 0 24.2 9.7 24.2 24.4 0 14.5-9.7 24.2-24.2 24.2-14.8 0-29.3-9.7-29.3-24.2.1-14.7 14.6-24.4 29.3-24.4zm-136.4 48.6c-14.5 0-29.3-9.7-29.3-24.2 0-14.8 14.8-24.4 29.3-24.4 14.8 0 24.4 9.7 24.4 24.4 0 14.6-9.6 24.2-24.4 24.2zM563 319.4c0-77.9-77.9-141.3-165.4-141.3-92.7 0-165.4 63.4-165.4 141.3S305 460.7 397.6 460.7c19.3 0 38.9-5.1 58.6-9.9l53.4 29.3-14.8-48.6C534 402.1 563 363.2 563 319.4zm-219.1-24.5c-9.7 0-19.3-9.7-19.3-19.6 0-9.7 9.7-19.3 19.3-19.3 14.8 0 24.4 9.7 24.4 19.3 0 10-9.7 19.6-24.4 19.6zm107.1 0c-9.7 0-19.3-9.7-19.3-19.6 0-9.7 9.7-19.3 19.3-19.3 14.5 0 24.4 9.7 24.4 19.3.1 10-9.9 19.6-24.4 19.6z"/></svg>',
  qq: '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M433.754 420.445c-11.526 1.393-44.86-52.741-44.86-52.741 0 31.345-16.136 72.247-51.051 101.786 16.842 5.192 54.843 19.167 45.803 34.421-7.316 12.343-125.51 7.881-159.632 4.037-34.122 3.844-152.316 8.306-159.632-4.037-9.045-15.25 28.918-29.214 45.783-34.415-34.92-29.539-51.059-70.445-51.059-101.792 0 0-33.334 54.134-44.859 52.741-5.37-.65-12.424-29.644 9.347-99.704 10.261-33.024 21.995-60.478 40.144-105.779C60.683 98.063 108.982.006 224 0c113.737.006 163.156 96.133 160.264 214.963 18.118 45.223 29.912 72.85 40.144 105.778 21.768 70.06 14.716 99.053 9.346 99.704z"/></svg>',
  github: '<svg viewBox="0 0 496 512" aria-hidden="true"><path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48-33.6 69-27 13.7 34.6 5.2 61.4 2.6 67.9 16.1 17.6 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8z"/></svg>',
  douyin: '<svg viewBox="0 0 448 512" aria-hidden="true"><path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/></svg>',
};

const QUOTES = [
  '花有重开日，人无再少年',
  '山重水复疑无路，柳暗花明又一村',
  '长风破浪会有时，直挂云帆济沧海',
  '沉舟侧畔千帆过，病树前头万木春',
  '莫听穿林打叶声，何妨吟啸且徐行',
  '此心安处是吾乡',
  '竹杖芒鞋轻胜马，谁怕',
  '春有百花秋有月，夏有凉风冬有雪',
  '人生天地间，忽如远行客',
  '海内存知己，天涯若比邻',
  '但行好事，莫问前程',
  '日拱一卒，功不唐捐',
  '不积跬步，无以至千里',
  '纸上得来终觉浅，绝知此事要躬行',
  '岁月不居，时节如流',
  '心之所向，素履以往',
  '万物皆有裂痕，那是光照进来的地方',
  '心里有光，脚下有路',
  '生活明朗，万物可爱',
  '星光不问赶路人，时光不负有心人',
  '慢一点没关系，别停就好',
  '今天也要好好吃饭',
  '风物长宜放眼量',
  '一蓑烟雨任平生',
];

const AVATAR = '/img/avatar.webp';

/* ---------------- 同步发布到老站（Typecho XML-RPC） ---------------- */
const REMOTE_RPC = 'https://your-old-site.example.com/index.php/action/xmlrpc';
const OLD2NEW_CAT = {
  lls: 'longlongshuo',
  haowen: 'haowenxinshang',
  zhishi: 'zhishifenxiang',
  tong: 'tongyantongyu',
  suisuinian: 'suisuinian',
  default: 'longlongshuo',
};

const REMOTE_CAT = {
  longlongshuo: '随笔',
  haowenxinshang: '好闻欣赏',
  zhishifenxiang: '知识分享',
  tongyantongyu: '潼言潼语',
  suisuinian: '碎碎念',
};
const xesc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const xstr = (v) => '<param><value><string>' + xesc(v) + '</string></value></param>';

function xPostStruct(title, html, catName) {
  const cats = catName
    ? '<value><array><data><value><string>' + xesc(catName) + '</string></value></data></array></value>'
    : '<value><array><data></data></array></value>';
  return '<param><value><struct>' +
    '<member><name>title</name><value><string>' + xesc(title) + '</string></value></member>' +
    '<member><name>description</name><value><string>' + xesc(html) + '</string></value></member>' +
    '<member><name>categories</name>' + cats + '</member>' +
    '<member><name>post_status</name><value><string>publish</string></value></member>' +
    '</struct></value></param>';
}

async function rpcCall(method, params) {
  const body = '<?xml version="1.0"?><methodCall><methodName>' + method + '</methodName><params>' + params + '</params></methodCall>';
  let lastErr = '';
  for (let i = 0; i < 3; i++) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      const res = await fetch(REMOTE_RPC, { method: 'POST', headers: { 'content-type': 'text/xml' }, body, signal: ctrl.signal });
      clearTimeout(timer);
      const text = await res.text();
      if (/<fault>/.test(text)) {
        const m = text.match(/<name>faultString<\/name>\s*<value><string>([\s\S]*?)<\/string>/);
        return { ok: false, err: (m ? m[1] : '远端返回错误').slice(0, 120) };
      }
      const idm = text.match(/<value>\s*<(?:string|int|i4)>(\d{1,10})<\/(?:string|int|i4)>\s*<\/value>/);
      return { ok: true, id: idm ? idm[1] : null };
    } catch (e) {
      lastErr = e && e.message ? e.message : '连接失败';
      await new Promise((r) => setTimeout(r, 800));
    }
  }
  return { ok: false, err: '连不上老站（' + lastErr + '）' };
}

async function pushRemote(env, post, catSlug, remoteId) {
  const user = env.LQ_USER, pass = env.LQ_PASS;
  if (!user || !pass) return { ok: false, err: '还没配置老站账号' };
  const html = md(post.content || '');
  const cat = REMOTE_CAT[catSlug] || '';
  const tail = '<param><value><boolean>1</boolean></value></param>';
  if (remoteId) {
    return await rpcCall('metaWeblog.editPost', xstr(String(remoteId)) + xstr(user) + xstr(pass) + xPostStruct(post.title, html, cat) + tail);
  }
  const r = await rpcCall('metaWeblog.newPost', xstr('1') + xstr(user) + xstr(pass) + xPostStruct(post.title, html, cat) + tail);
  return r;
}


/* ---------------- 认证 ---------------- */
async function hmac(data, secret) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/[+/=]/g, '');
}

async function getAdminPass(env) {
  try {
    const row = await env.DB.prepare("SELECT value FROM settings WHERE key='admin_pass'").first();
    if (row && row.value) return String(row.value);
  } catch (_) {}
  return env.ADMIN_PASS || '';
}

async function setAdminPass(env, pw) {
  await env.DB.prepare("INSERT INTO settings (key,value) VALUES ('admin_pass',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(pw).run();
}

async function makeSession(secret, days = 7) {
  const exp = String(Date.now() + days * 864e5);
  return `${exp}.${await hmac(exp, secret)}`;
}

async function checkSession(cookie, secret) {
  if (!cookie) return false;
  const m = cookie.match(/(?:^|;\s*)sid=([^;]+)/);
  if (!m) return false;
  const [exp, sig] = decodeURIComponent(m[1]).split('.');
  if (!exp || !sig) return false;
  if (Number(exp) < Date.now()) return false;
  return (await hmac(exp, secret)) === sig;
}

function safeEqual(a, b) {
  a = String(a ?? ''); b = String(b ?? '');
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

/* ---------------- Markdown ---------------- */
function inline(t) {
  let s = esc(t);
  s = s.replace(/`([^`]+)`/g, (m, c) => `<code>${c}</code>`);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, src) => `<img src="${src}" alt="${alt}" loading="lazy">`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, href) => `<a href="${href}" rel="noopener">${txt}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  return s;
}

function statusOf(v) { return v === 'page' ? 'page' : (v === 'draft' ? 'draft' : 'published'); }

function jsonOut(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json;charset=utf-8', 'cache-control': 'no-store' } });
}

function sanitizeHtml(html) {
  let h = String(html || '');
  h = h.replace(/<script[\s\S]*?<\/script>/gi, '')
       .replace(/<style[\s\S]*?<\/style>/gi, '')
       .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
       .replace(/ on[a-z]+\s*=\s*"[^"]*"/gi, '')
       .replace(/ on[a-z]+\s*=\s*'[^']*'/gi, '')
       .replace(/javascript:/gi, '#');
  return h;
}

function md(src) {
  const raw0 = String(src || '');
  // 老站推过来的正文是 HTML，直接按 HTML 输出
  if (/<(p|div|h[1-6]|br|ul|ol|li|blockquote|figure|img|strong|em)\b/i.test(raw0) && !/^\s{0,3}#{1,6}\s/m.test(raw0)) {
    return sanitizeHtml(raw0);
  }
  const s = String(src || '').replace(/\r\n/g, '\n').replace(/```([\s\S]*?)```/g, (m, code) => `\u0000CB${btoa(unescape(encodeURIComponent(code)))}CB\u0000`);
  const lines = s.split('\n');
  const out = [];
  let para = [];
  let list = null;
  const flushPara = () => {
    if (para.length) { out.push(`<p>${para.map(inline).join('<br>')}</p>`); para = []; }
  };
  const flushList = () => {
    if (list) { out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.tag}>`); list = null; }
  };
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) { flushPara(); flushList(); continue; }
    const cb = line.match(/^\u0000CB(.+)CB\u0000$/);
    if (cb) {
      flushPara(); flushList();
      out.push(`<pre><code>${esc(decodeURIComponent(escape(atob(cb[1]))))}</code></pre>`);
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) { flushPara(); flushList(); const n = h[1].length; out.push(`<h${n}>${inline(h[2])}</h${n}>`); continue; }
    if (/^>\s?/.test(line)) { flushPara(); flushList(); out.push(`<blockquote>${inline(line.replace(/^>\s?/, ''))}</blockquote>`); continue; }
    if (/^[-*+]\s+/.test(line)) { flushPara(); if (!list || list.tag !== 'ul') { flushList(); list = { tag: 'ul', items: [] }; } list.items.push(line.replace(/^[-*+]\s+/, '')); continue; }
    if (/^\d+\.\s+/.test(line)) { flushPara(); if (!list || list.tag !== 'ol') { flushList(); list = { tag: 'ol', items: [] }; } list.items.push(line.replace(/^\d+\.\s+/, '')); continue; }
    if (/^(-{3,}|\*{3,})$/.test(line)) { flushPara(); flushList(); out.push('<hr>'); continue; }
    flushList();
    para.push(line);
  }
  flushPara(); flushList();
  return out.join('\n');
}

/* 纯文本摘要 */
function plain(src) {
  return String(src || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/[*_`~]/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function excerptOf(p) {
  let t = plain(p.excerpt || p.content || '');
  const rawTitle = plain(p.title || '');
  const bareTitle = rawTitle.replace(/[。！？!?：:，,、.\s]+$/, '');
  if (bareTitle && t.startsWith(bareTitle)) {
    t = t.slice(bareTitle.length).replace(/^[。！？!?：:，,、.\s—\-]+/, '');
  }
  if (!t) t = plain(p.excerpt || p.content || '');
  return t.length > 60 ? t.slice(0, 60) + '…' : t;
}

/* ---------------- 样式（复刻 Simplecho 暗色） ---------------- */
const CSS = `
:root{--bg:#151617;--card:#1d1e1f;--card2:#222426;--fg:#e0eaef;--mut:#8a9095;--acc:#64b587;--accbg:rgba(100,181,135,.14);--line:#383a3e}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:400 17px/1.7 Helvetica,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}
a{color:var(--acc);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:860px;margin:0 auto;padding:0 24px 60px}
/* 顶部 */
.navbar{display:flex;align-items:center;padding:38px 0 26px}
.brand{display:flex;align-items:center;text-decoration:none;color:var(--fg)}
.user-avatar{width:44px;height:44px;border-radius:50%;object-fit:cover;background:var(--card);border:1px solid var(--line);flex:none}
.site-name{display:flex;flex-direction:column;justify-content:center;margin-left:14px;min-width:0}
.site-name-main{font-size:26px;font-weight:700;letter-spacing:.5px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.site-name-sub{font-size:14px;font-weight:400;line-height:1.35;color:#8b959d;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nav-menu{margin-left:auto;display:flex;flex-wrap:wrap;gap:4px 18px;font-size:16px;justify-content:flex-end}
.nav-menu a{color:var(--fg);white-space:nowrap;padding:3px 0;border-bottom:2px solid transparent}
.nav-menu a.on{color:var(--acc);border-bottom-color:var(--acc)}
.mobile-menu{display:none}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.head-actions{display:flex;align-items:center;gap:10px;margin-left:14px;flex:none}
.icon-search{width:44px;height:44px;display:flex;align-items:center;justify-content:center;background:transparent;border:0;border-radius:0;color:var(--fg);flex:none;text-decoration:none;padding:0;cursor:pointer;font-family:inherit;-webkit-appearance:none;appearance:none}
.icon-search:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}
.search-pop{display:none;margin:0 0 20px}
.search-box{display:none}
.search-pop.on{display:block}
.icon-search:hover{color:var(--acc);border-color:var(--acc);text-decoration:none}
.icon-search:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.search-form{display:flex;gap:10px;margin:0 0 26px}
.search-input{flex:1;min-width:0;background:var(--card);border:1px solid var(--line);border-radius:6px;color:var(--fg);font-size:16px;padding:12px 14px;font-family:inherit;-webkit-appearance:none}
.search-input::placeholder{color:var(--mut)}
.search-input:focus{outline:none;border-color:var(--acc)}
.search-btn{background:var(--accbg);border:1px solid var(--acc);color:var(--acc);border-radius:6px;padding:0 22px;font-size:16px;cursor:pointer;font-family:inherit;font-weight:600}
.search-hint{color:var(--mut);font-size:15px;margin:0 0 24px}
mark{background:var(--accbg);color:var(--acc);padding:0 2px;border-radius:2px}
.cat-title{font-size:26px;font-weight:400;margin:6px 0 28px;color:#e8eef1;text-align:center;letter-spacing:.02em;line-height:1.4}
.cat-title span{color:var(--acc)}
.pin-flag{display:inline-block;font-size:12px;line-height:1;padding:4px 7px;border-radius:3px;background:rgba(100,181,135,.18);color:var(--acc);vertical-align:1px}
/* 分页 */
.pagination-container{padding:24px 32px 32px;align-self:center;text-align:center;font-size:14px;color:#8a9095;line-height:1.9}
.pagination-container .prev,.pagination-container .next{margin:0 16px;font-size:14px;color:#9aa1a6;position:relative;background:linear-gradient(180deg,transparent 75%,rgba(139,149,159,.4) 0);text-decoration:none}
.pagination-container .prev:hover,.pagination-container .next:hover{color:#e6eef2;text-decoration:none}
.pagination-container .prev:focus-visible,.pagination-container .next:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pagination-container .dot{margin:0 6px;color:#5e5e5e}
/* 卡片列表 */
.post{background:#202122;border:0;border-radius:8px;padding:26px 24px;margin-bottom:20px;transition:background .2s}
.post:hover{background:var(--card2)}
.post a.post-link{display:block;color:inherit}
.post-title{font-size:25px;font-weight:500;color:#f0f4f6;display:block;background:none;padding:0;line-height:1.55;text-decoration:none;letter-spacing:.01em}
a.post-title:hover{text-decoration:none;color:var(--acc)}
.post-abstract{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:14px;font-size:17px;line-height:1.85;color:#9aa1a6;text-decoration:none}
.post-abstract:hover{color:var(--fg);text-decoration:none}
.post-abstract mark{background:var(--accbg);color:var(--acc);padding:0 2px;border-radius:2px}
.post-info{margin-top:16px;font-size:14px;color:var(--mut);display:flex;align-items:center;gap:12px}
.pi-text{flex:1;min-width:0;line-height:1.6;display:flex;flex-wrap:wrap;align-items:center;gap:2px 12px}
.post-info .cat{color:var(--acc)}
.post-meta{margin-top:16px;font-size:15px;color:#e2ebef;line-height:1.6}
.post-meta .cat{color:var(--acc)}
/* 文章页 */
.post-page{background:var(--card);border-radius:6px;padding:34px 32px}
.post-page h1{font-size:28px;line-height:1.45;margin:0 0 12px}
.post-page h2{font-size:23px;margin:32px 0 12px;display:inline-block;background:linear-gradient(180deg,transparent 75%,rgba(100,181,135,.35) 0);line-height:1.5}
.post-page h3{font-size:20px;margin:24px 0 10px}
.post-page p{margin:18px 0}
.post-page li{margin:8px 0}
.post-page img{max-width:100%;height:auto;border-radius:6px;margin:18px 0}
.post-page blockquote{margin:20px 0;padding:12px 18px;background:var(--accbg);border-left:3px solid var(--acc);border-radius:0 6px 6px 0;color:#c3cdd3}
.post-page pre{background:#101112;padding:16px;border-radius:6px;overflow:auto;border:1px solid var(--line)}
.post-page code{background:var(--accbg);padding:2px 6px;border-radius:4px;font-size:15px}
.post-page pre code{background:none;padding:0}
/* 表单 */
input[type=text],input[type=password],textarea,select{width:100%;background:var(--card);border:1px solid var(--line);color:var(--fg);padding:12px 14px;border-radius:6px;font-size:16px;font-family:inherit}
textarea{min-height:380px;line-height:1.7;resize:vertical}
.ed-wrap{border:1px solid var(--line);border-radius:8px;overflow:hidden;background:var(--bg)}
.ed-toolbar{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-bottom:1px solid var(--line);background:#1a1b1d;position:sticky;top:0;z-index:5}
.ed-toolbar button{background:var(--card);border:1px solid var(--line);color:var(--fg);font-size:14px;padding:7px 11px;border-radius:6px;cursor:pointer;min-width:38px;font-family:inherit;line-height:1.2}
.ed-toolbar button:hover{border-color:var(--acc);color:var(--acc)}
.ed-toolbar button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ed-toolbar .sep{width:1px;background:var(--line);margin:2px 4px}
.rt-editor{min-height:380px;padding:16px;line-height:1.85;font-size:16px;outline:none;overflow-wrap:anywhere}
.rt-editor:focus{outline:2px solid var(--acc);outline-offset:-2px}
.rt-editor h2{font-size:22px;margin:18px 0 10px}
.rt-editor h3{font-size:18px;margin:16px 0 8px}
.rt-editor p{margin:0 0 14px}
.rt-editor blockquote{border-left:3px solid var(--acc);margin:12px 0;padding:6px 14px;color:var(--mut)}
.rt-editor ul,.rt-editor ol{padding-left:26px;margin:0 0 14px}
.rt-editor img{max-width:100%;height:auto;border-radius:6px}
.rt-editor a{color:var(--acc)}
.ed-hint{font-size:13px;color:var(--mut);margin:8px 0 0}
label{display:block;margin:18px 0 8px;color:var(--mut);font-size:15px}
input[type=email],input[type=url]{width:100%;background:var(--card);border:1px solid var(--line);color:var(--fg);padding:12px 14px;border-radius:6px;font-size:16px;font-family:inherit}
.post-nav{display:flex;flex-direction:column;gap:14px;margin:38px 0 8px}
.post-nav a.pn{display:block;background:linear-gradient(135deg,rgba(100,181,135,.12),rgba(100,181,135,.03));border:1px solid rgba(100,181,135,.3);border-left:3px solid var(--acc);border-radius:8px;padding:15px 18px 16px;text-decoration:none;color:var(--fg);transition:background .18s ease,border-color .18s ease}
.post-nav a.pn:hover{background:rgba(100,181,135,.17);border-color:var(--acc);text-decoration:none;color:var(--fg)}
.post-nav a.pn:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.pn-lbl{display:block;font-size:13px;letter-spacing:.06em;color:var(--acc);margin-bottom:8px;font-weight:500}
.pn-title{display:block;font-size:19px;font-weight:600;line-height:1.55;color:#eef6f1}
.comments{margin-top:48px}
.cmt-list{margin-bottom:30px}
.cmt{border-bottom:1px solid #2b2d30;padding:16px 0}
.cmt:last-child{border-bottom:0}
.cmt-head{font-size:14px;color:var(--mut);margin-bottom:8px}
.cmt-head strong{color:var(--fg);font-weight:600;font-size:15px}
.cmt-body{color:var(--fg);white-space:pre-wrap;word-break:break-word;line-height:1.85;font-size:16px}
.cmt-empty{color:var(--mut);font-size:15px;margin:0 0 26px}
.cmt-title{font-size:20px;color:var(--fg);font-weight:600;margin:0 0 18px}
.cbox{border:1px solid #3a3c40;border-radius:6px;padding:0 18px 18px;background:transparent}
.cmt-form .cline{display:block;width:100%;background:transparent;border:0;border-bottom:1px solid #3a3c40;border-radius:0;color:var(--fg);font-size:17px;font-family:inherit;padding:18px 0;margin:0;-webkit-appearance:none}
.cmt-form .cline::placeholder{color:#8a9095;opacity:1}
.cmt-form .cline:focus{outline:none;border-bottom-color:var(--acc)}
.cmt-form textarea.cline{min-height:118px;line-height:1.75;resize:none;padding-top:18px;padding-bottom:14px}
.crow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:18px}
.emo-wrap{position:relative;display:inline-block}
.emo-toggle{background:#2b2d30;border:0;color:#d5d8da;border-radius:9px;padding:10px 16px;font-size:14px;font-family:inherit;cursor:pointer;min-height:42px}
.emo-toggle:hover{background:#34373b}
.emo-toggle:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.emo-panel{position:absolute;left:0;bottom:calc(100% + 10px);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:8px;display:flex;flex-wrap:wrap;gap:2px;width:252px;z-index:30;box-shadow:0 8px 24px rgba(0,0,0,.5)}
.emo-panel[hidden]{display:none}
.emo{background:none;border:0;font-size:22px;line-height:1;padding:7px;border-radius:6px;cursor:pointer;color:var(--fg)}
.emo:hover,.emo:focus-visible{background:rgba(100,181,135,.22);outline:none}
.csubmit{background:#f0f0f0;border:0;color:#151617;border-radius:26px;padding:13px 30px;font-size:17px;font-family:inherit;font-weight:500;cursor:pointer;min-height:48px}
.csubmit:hover{background:#fff}
.csubmit:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.speak-icon{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;margin-left:auto;flex:none;background:rgba(100,181,135,.12);border:1px solid rgba(100,181,135,.4);color:var(--acc);font-size:15px;line-height:1;padding:0;cursor:pointer;border-radius:12px;width:38px;height:30px;transition:background .18s ease}
.speak-icon:hover{background:rgba(100,181,135,.26)}
.speak-icon:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.speak-icon.on{background:rgba(100,181,135,.3);color:#fff}
button,.btn{display:inline-block;background:var(--acc);color:#0d1712;border:none;padding:10px 22px;border-radius:6px;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit}
button.ghost,.btn.ghost{background:transparent;color:var(--fg);border:1px solid var(--line);font-weight:400}
button.danger{background:#ff6b6b;color:#1a0000}
.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:22px}
.card{background:var(--card);border-radius:6px;padding:26px;margin:18px 0}
.notice{padding:12px 16px;border-radius:6px;background:var(--accbg);color:#a9d8bf;margin:16px 0;font-size:15px}
.err{background:#2a1618;color:#ffb3b3}
.tag{display:inline-block;font-size:12px;padding:2px 8px;border-radius:3px;background:var(--accbg);color:var(--acc);margin-left:8px;vertical-align:middle}
footer.site{margin-top:50px;padding:24px 0 0;border-top:1px solid var(--line);color:var(--fg);font-size:12px;text-align:center;line-height:1.9}
.social-container{display:flex;justify-content:center;align-items:center;gap:0;margin:0;padding-bottom:16px}
.social-container a{display:inline-flex;align-items:center;justify-content:center;padding:0 10px;color:#b9c2c7;transition:color .2s}
.social-container a:hover{color:var(--acc);text-decoration:none}
.social-container svg{width:18px;height:18px;fill:currentColor;display:block}
.social-container a:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.contact-line{font-size:12px;color:var(--fg);margin:0;line-height:1.9}
.icp-line{font-size:12px;margin:0;line-height:1.9}
.icp-line a{color:var(--acc);text-decoration:underline}
.icp-line a:hover{color:var(--acc);text-decoration:underline}
.footer-info{font-size:12px;color:var(--fg);margin:0;line-height:1.9}
.footer-info a{color:var(--acc)}
.footer-info a:hover{color:var(--acc)}
.chk-line{display:flex;align-items:center;gap:10px;margin:22px 0 6px;font-size:16px;color:var(--fg);cursor:pointer}
.chk-line input[type=checkbox]{width:20px;height:20px;margin:0;flex:none;accent-color:#64b587;cursor:pointer}
.chk-line span{line-height:1.4}
.footer-quote{font-size:12px;margin:0;line-height:1.9}
.footer-quote .q{color:var(--acc);text-decoration:underline}
.empty{color:var(--mut);text-align:center;padding:70px 0}
@media(max-width:991.98px){body{font-size:16px}.wrap{padding:0 16px 50px}.navbar{padding:24px 16px 14px;flex-wrap:nowrap;position:relative;align-items:center}.site-name{margin-left:12px}.site-name-main{font-size:22px}.site-name-sub{font-size:12.5px}.nav-menu{display:none}
.head-actions{margin-left:auto}.mobile-menu{display:block;margin-left:0;flex:none;position:static}
.mobile-menu summary{list-style:none;cursor:pointer;width:42px;height:42px;display:flex;align-items:center;justify-content:center;padding:0;background:transparent;border:0;border-radius:0;color:var(--fg);line-height:1}
.mobile-menu summary:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.ham{display:block;width:20px;height:2px;background:currentColor;border-radius:1px;position:relative;transition:background .2s}
.ham::before,.ham::after{content:'';position:absolute;left:0;width:20px;height:2px;background:currentColor;border-radius:1px;transition:transform .2s}
.ham::before{top:-6px}.ham::after{top:6px}
.mobile-menu[open] .ham{background:transparent}
.mobile-menu[open] .ham::before{transform:translateY(6px) rotate(45deg)}
.mobile-menu[open] .ham::after{transform:translateY(-6px) rotate(-45deg)}
.mobile-menu summary::-webkit-details-marker{display:none}
.mobile-menu summary::marker{content:''}
.mobile-menu[open] summary{color:var(--acc)}
.mobile-menu nav{position:fixed;left:12px;right:12px;top:110px;z-index:60;display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:8px;overflow:hidden;box-shadow:0 12px 32px rgba(0,0,0,.6);text-align:center}
.mobile-menu nav a{display:block;padding:15px 20px;color:var(--fg);font-size:17px;border-bottom:1px solid var(--line);white-space:nowrap;text-align:center}
.mobile-menu nav a:last-child{border-bottom:none}
.mobile-menu nav a.on{color:var(--acc)}.mobile-menu nav .nav-search-txt{display:inline}.search-form{margin-bottom:22px}.search-input{padding:11px 12px;font-size:15px}.search-btn{padding:0 16px;font-size:15px}.search-hint{font-size:14px}.post{padding:24px 20px;margin-bottom:16px}.post-title{font-size:22px}.post-page{padding:24px 20px}.post-page h1{font-size:24px}.pagination-container{padding:18px 16px 24px}.pagination-container .prev,.pagination-container .next{margin:0 10px}.post-page{padding:16px 22px 30px;border-radius:0}.post-page h1{font-size:21px;line-height:1.5;text-align:left;margin:0 0 10px}.post-page .post-info{margin-top:0;font-size:12.5px}.post-page .post-body{font-size:16px;line-height:1.9}.post-page .post-body p{margin:0 0 20px}.navbar.hide-hdr{display:none}.navbar.hide-hdr + .search-pop{display:none!important}}
/* 桌面端布局 */
@media(min-width:992px){
body{font-size:17px}
.wrap{max-width:1000px;padding:0 0 60px}
.navbar{padding:38px 96px;flex-wrap:nowrap;align-items:center}
.brand{flex:none;max-width:none}
.user-avatar{width:40px;height:40px}
.site-name{display:flex;flex-direction:row;align-items:baseline;margin-left:16px;min-width:0;white-space:nowrap}
.site-name-main{font-size:28px;font-weight:700;line-height:1.5;letter-spacing:0;overflow:visible;white-space:nowrap;text-overflow:clip}
.site-name-sub{font-size:28px;font-weight:700;line-height:1.5;color:inherit;margin-top:0;overflow:visible;white-space:nowrap;text-overflow:clip}
.site-name-sub::before{content:"，"}
.nav-menu{display:flex;flex:1 1 auto;justify-content:flex-end;gap:0;margin-left:24px;font-size:15px;flex-wrap:nowrap}
.nav-menu a{display:block;padding:16px 32px;font-size:15px;line-height:1.5;color:var(--fg);border-bottom:0;white-space:nowrap;text-decoration:none}
.nav-menu a:hover{color:var(--acc);text-decoration:none}
.nav-menu a.on{color:var(--acc);border-bottom-color:transparent}
.head-actions{display:none}
.search-box{display:block;flex:none;margin:0 0 0 0;position:relative}
.search-box-input{width:180px;height:30px;background:#1d1e1f;border:0;border-radius:15px;color:var(--fg);font-size:12px;font-family:inherit;padding:0 12px 0 35px;-webkit-appearance:none;appearance:none;line-height:30px}
.search-box-input::placeholder{color:#7d8489}
.search-box-input:focus{outline:none;box-shadow:0 0 0 1px var(--acc)}
.search-box::before{content:"";position:absolute;left:13px;top:50%;width:13px;height:13px;margin-top:-7px;background:no-repeat center/13px 13px url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237d8489' stroke-width='2.4' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='6.5'/%3E%3Cpath d='M15.6 15.6 21 21'/%3E%3C/svg%3E");pointer-events:none}
.post{width:940px;max-width:100%;margin:0 auto 30px;padding:28px;border-radius:4px}
.post-title{font-size:22px;line-height:1.5;font-weight:400;letter-spacing:0}
.post-abstract{margin-top:20px;font-size:13px;line-height:1.725;color:#62686b;-webkit-line-clamp:3}
.post-meta{margin-top:20px;font-size:12px;color:#8a9095}
.post-page{width:100%;margin:0 auto;padding:0 32px 28px;border-radius:4px}
.post-page h1{font-size:26px;line-height:1.2;font-weight:400;text-align:center;margin:0;padding:24px 0 10px}
.post-page .post-info{font-size:12px;padding:0 0 24px;margin:0;justify-content:flex-start}
.post-page .pi-text{font-size:12px;gap:0 14px}
.post-page .post-body{font-size:16px}
.post-page .post-body p{font-size:16px;line-height:1.725;margin:0 0 16px}
.post-page h2{font-size:22px}
.post-page h3{font-size:19px}
.comments{width:100%}
footer.site{font-size:12px;padding:24px 0 0;margin-top:44px}
.cat-title{font-size:26px;margin:10px 0 30px}
.post-nav{flex-direction:row;gap:20px}
.post-nav a.pn{flex:1 1 0;min-width:0}
}
@media(min-width:992px) and (max-width:1620px){
.navbar{padding:32px 40px}
.site-name-main,.site-name-sub{font-size:24px}
.nav-menu{margin-left:16px}
.nav-menu a{padding:15px 13px;font-size:14px}
.search-box-input{width:150px}
.user-avatar{width:36px;height:36px}
}
@media(min-width:992px) and (max-width:1400px){
.navbar{padding:28px 28px}
.site-name-main,.site-name-sub{font-size:22px}
.nav-menu{margin-left:12px}
.nav-menu a{padding:15px 9px;font-size:13.5px}
.search-box-input{width:140px}
.user-avatar{width:34px;height:34px}
}
@media(min-width:992px) and (max-width:1120px){
.navbar{padding:22px 20px}
.site-name-main,.site-name-sub{font-size:20px}
.nav-menu{margin-left:10px}
.nav-menu a{padding:14px 5px;font-size:12.5px}
.search-box-input{width:110px}
.search-box::before{left:10px}
.user-avatar{width:32px;height:32px}
.post{padding:22px}
}
`;

function yearBJT() {
  // 用北京时间判断年份，1 月 1 日零点即切换
  return new Date(Date.now() + 8 * 3600 * 1000).getUTCFullYear();
}

function layout(title, body, opts = {}) {
  const site = opts.site || '博客';
  const desc = opts.desc || '';
  const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  return `<!DOCTYPE html>
<html lang="zh-CN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="color-scheme" content="dark">
<style>${CSS}
*:focus,*:focus-visible{outline:none !important}</style>
</head><body>
<header class="navbar${opts.hideHeader ? ' hide-hdr' : ''}">
  <a class="brand" href="/">
    <img class="user-avatar" src="${AVATAR}" alt="头像">
    <span class="site-name"><span class="site-name-main">${esc(site)}</span><span class="site-name-sub">${esc(opts.sub || '')}</span></span>
  </a>
  <nav class="nav-menu">${opts.nav || ''}</nav>
  <form class="search-box" method="GET" action="/search" role="search">
    <label class="sr-only" for="qs">搜索文章</label>
    <input class="search-box-input" id="qs" type="search" name="q" placeholder="搜索文章" autocomplete="off">
  </form>
  <div class="head-actions">
    <button class="icon-search" id="searchToggle" type="button" aria-label="搜索文章" aria-expanded="false" aria-controls="search-pop"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.6 15.6 21 21"></path></svg></button>
    <details class="mobile-menu">
      <summary><span class="sr-only">导航菜单</span><span class="ham" aria-hidden="true"></span></summary>
      <nav>${opts.nav || ''}</nav>
    </details>
  </div>
</header>
<div class="wrap">
<div class="search-pop" id="search-pop">
  <form class="search-form" method="GET" action="/search" role="search">
    <label class="sr-only" for="pop-q">搜索文章</label>
    <input class="search-input" id="pop-q" type="search" name="q" placeholder="搜索文章，回车确认" autocomplete="off">
    <button class="search-btn" type="submit">搜索</button>
  </form>
</div>
${body}
<footer class="site">
<div class="social-container">
  <a href="mailto:you@example.com" target="_blank" rel="noopener"><span class="sr-only">邮件</span>${IC.mail}</a>
  <a href="/img/wechat-qr.png" target="_blank" rel="noopener"><span class="sr-only">微信</span>${IC.wechat}</a>
  <a href="https://wpa.qq.com/msgrd?v=3&amp;uin=10001&amp;site=qq&amp;menu=yes" target="_blank" rel="noopener"><span class="sr-only">QQ</span>${IC.qq}</a>
  <a href="https://www.douyin.com/user/your-douyin-id" target="_blank" rel="noopener"><span class="sr-only">抖音</span>${IC.douyin}</a>
  <a href="https://github.com/yourname" target="_blank" rel="noopener"><span class="sr-only">GitHub</span>${IC.github}</a>
</div>
<p class="contact-line">联系 QQ、微信：10001</p>
<p class="footer-quote"><span class="q">${esc(quote)}</span></p>
<p class="footer-info">© 2022 - ${yearBJT()} 站长 版权所有</p>
</footer>
</div>
<script>
(function(){
  document.addEventListener('click',function(e){
    var b=e.target.closest?e.target.closest('#searchToggle'):null;
    if(!b) return;
    var pop=document.getElementById('search-pop');
    if(!pop) return;
    e.preventDefault();
    var on=pop.classList.toggle('on');
    b.setAttribute('aria-expanded',on?'true':'false');
    if(on){var i=pop.querySelector('input');if(i)i.focus();}
  },true);
})();
(function(){
  var d=document.querySelector('.mobile-menu');
  if(!d) return;
  var n=d.querySelector('nav');
  d.addEventListener('toggle',function(){
    if(d.open){var h=document.querySelector('.navbar');if(h){n.style.top=(h.getBoundingClientRect().bottom+8)+'px';}}
  });
})();
</script>
<script>
(function(){
  function vis(el){
    if(!el) return false;
    if(el.getAttribute('aria-hidden')==='true') return false;
    if(el.hasAttribute('disabled')) return false;
    if(el.classList && el.classList.contains('sr-only')) return false;
    return el.offsetParent !== null;
  }
  function isPost(){ return !!document.querySelector('.post-body, .post-content'); }
  function titleEl(){
    var t=document.querySelector('article.post-page h1')||document.querySelector('h1.post-title')||document.querySelector('.post-title')||document.querySelector('h1');
    return (t&&vis(t))?t:null;
  }
  function bodyEl(){
    var b=document.querySelector('.post-body, .post-content');
    return (b&&vis(b))?b:null;
  }
  function commentEl(){
    var sels=['#cbody','#textarea','#comment-form textarea','section#comments textarea','.respond textarea','.cmt-form textarea'];
    for(var i=0;i<sels.length;i++){
      var el=document.querySelector(sels[i]);
      if(el&&vis(el)) return el;
    }
    return null;
  }
  function commentBlockEl(){
    var sels=['.cmt-list','ol.comment-list','#pllb','.comment-content','section#comments','#comments'];
    for(var i=0;i<sels.length;i++){
      var el=document.querySelector(sels[i]);
      if(el&&vis(el)) return el;
    }
    return null;
  }
  function navEls(){
    var groups=[document.querySelectorAll('.nav-menu a[href]'),document.querySelectorAll('nav.navbar .navbar-nav a[href]')];
    for(var g=0;g<groups.length;g++){
      var list=groups[g],out=[];
      for(var i=0;i<list.length;i++){
        var a=list[i];
        if(vis(a)&&out.indexOf(a)===-1) out.push(a);
      }
      if(out.length>=2) return out;
    }
    return [];
  }
  function listX(){
    var out=[],i;
    if(isPost()){
      var t=titleEl(),b=bodyEl(),cb=commentBlockEl();
      if(t) out.push(t);
      if(b) out.push(b);
      if(cb) out.push(cb);
      return out;
    }
    var ts=document.querySelectorAll('.post-list-container .post-title');
    for(i=0;i<ts.length;i++){
      var el=ts[i].closest?ts[i].closest('a'):null;
      if(!el) el=ts[i];
      if(vis(el)&&out.indexOf(el)===-1) out.push(el);
    }
    return out;
  }
  function listZ(){
    var c=commentEl();
    if(isPost()){
      var out=[],nav=navEls();
      if(nav.length){
        out.push(nav[0]);
        if(c) out.push(c);
        return out;
      }
      var t=titleEl();
      if(t) out.push(t);
      if(c) out.push(c);
      return out;
    }
    return navEls();
  }
  function go(list,step,start){
    if(!list||!list.length) return;
    var cur=document.activeElement,idx=list.indexOf(cur),next;
    if(idx===-1){ next = step>0 ? (start>=0?start:list.length-1) : 0; }
    else{
      next=idx+step;
      if(next>=list.length) next=0;
      if(next<0) next=list.length-1;
    }
    var el=list[next];
    if(!el.matches('a[href],button,input,select,textarea,[tabindex]')) el.setAttribute('tabindex','-1');
    try{ el.focus({preventScroll:true}); }catch(err){ el.focus(); }
    var r=el.getBoundingClientRect(),vh=window.innerHeight||document.documentElement.clientHeight;
    if(r.top<80||r.bottom>vh-40){
      try{ el.scrollIntoView({block:'center'}); }catch(err2){ el.scrollIntoView(); }
    }
  }
  document.addEventListener('keydown',function(e){
    if(!e.altKey||e.ctrlKey||e.metaKey) return;
    var k=(e.key||'').toLowerCase();
    if(k!=='x'&&k!=='z') return;
    e.preventDefault();
    var step=e.shiftKey?-1:1;
    if(k==='x') go(listX(),step,isPost()?1:-1);
    else go(listZ(),step,isPost()?-1:0);
  },true);
})();
</script>
</body></html>`;
}

/* ---------------- 视图 ---------------- */
function fmtDate(ts) {
  if (!ts) return '';
  const d = new Date(new Date(ts).getTime() + 8 * 3600 * 1000);
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
}

function navItems(cats, active) {
  const parts = [`<a href="/"${!active ? ' class="on"' : ''}>🏠 首页</a>`];
  for (const c of cats || []) {
    const isAbout = c.slug === 'guanyulonglong';
    const href = isAbout ? '/about' : `/c/${c.slug}`;
    const on = isAbout ? active === 'about' : active === c.slug;
    parts.push(`<a href="${href}"${on ? ' class="on"' : ''}>${c.icon ? esc(c.icon) + ' ' : ''}${esc(c.name)}</a>`);
  }
  return parts.join('');
}

function cardLabel(p) {
  const t = String(p.title || '').trim();
  const sep = /[。！？!?：:，,、.…]$/.test(t) ? '' : '。';
  return t + sep + excerptOf(p);
}

function pagerHtml(page, pages, base) {
  if (!pages || pages < 1) return '';
  const root = base || '/';
  const link = (n) => (n <= 1 ? root : `${root}${root.includes('?') ? '&' : '?'}page=${n}`);
  const prev = page > 1 ? `<a class="prev" href="${link(page - 1)}" rel="prev">上一页</a>` : '';
  const next = page < pages ? `<a class="next" href="${link(page + 1)}" rel="next">下一页</a>` : '';
  return `<div class="pagination-container">${prev}当前页码：${page}<span class="dot">·</span>总页码：${pages}${next}</div>`;
}

function listPage(posts, env, cats, active, heading, pageInfo) {
  const items = posts.length
    ? posts.map((p) => `<article class="post">
  <a class="post-title" href="/p/${p.id}">${esc(p.title)}</a>
  <a class="post-abstract" href="/p/${p.id}">${esc(excerptOf(p))}</a>
  <div class="post-meta">${Number(p.pin) > 0 ? '<span class="pin-flag">置顶</span> ' : ''}发布于 · ${fmtDate(p.created_at)}${p.cat_name ? ` · <span class="cat"><span aria-hidden="true">#</span> ${esc(p.cat_name)}</span>` : ''}${p.status === 'draft' ? '<span class="tag">草稿</span>' : ''}</div>
</article>`).join('')
    : `<div class="empty">${heading ? '这个分类下还没有文章。' : '还没有文章。访问 /admin 进去写第一篇。'}</div>`;
  const nav = navItems(cats, active);
  const title = heading ? `分类 ${heading} 下的文章 · ${env.SITE_TITLE}` : env.SITE_TITLE;
  const head = heading ? `<h1 class="cat-title">分类 ${esc(heading)} 下的文章</h1>` : '';
  const pager = (pageInfo && posts.length) ? pagerHtml(pageInfo.page, pageInfo.pages, pageInfo.base) : '';
  return layout(title, `${head}<div class="post-list-container">${items}</div>${pager}`, { site: env.SITE_TITLE, sub: env.SITE_DESC, desc: env.SITE_DESC, nav });
}

function hl(text, q) {
  const e = esc(text);
  if (!q) return e;
  const t = esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  try { return e.replace(new RegExp(t, 'gi'), (m) => `<mark>${m}</mark>`); } catch (_) { return e; }
}

function snippetOf(p, q) {
  let raw = plain(p.content || '');
  const bareTitle = plain(p.title || '').replace(/[。！？!?：:，,、.\s]+$/, '');
  if (bareTitle && raw.startsWith(bareTitle)) {
    raw = raw.slice(bareTitle.length).replace(/^[。！？!?：:，,、.\s—\-]+/, '');
  }
  const idx = q ? raw.toLowerCase().indexOf(String(q).toLowerCase()) : -1;
  if (idx < 0) {
    const base = p.excerpt || raw;
    return hl(base.slice(0, 110) + (base.length > 110 ? '…' : ''), q);
  }
  const start = Math.max(0, idx - 30);
  const body = raw.slice(start, start + 110);
  return (start > 0 ? '…' : '') + hl(body, q) + (start + 110 < raw.length ? '…' : '');
}

function searchPage(q, posts, env, cats) {
  const form = `<form class="search-form" method="get" action="/search" role="search">
  <input class="search-input" type="search" name="q" value="${esc(q)}" placeholder="搜索文章" aria-label="搜索文章"${q ? '' : ' autofocus'}>
  <button class="search-btn" type="submit">搜索</button>
</form>`;
  let list;
  if (!q) list = '<div class="search-hint">输入关键词，标题和正文都会搜。</div>';
  else if (!posts.length) list = `<div class="empty">没找到和「${esc(q)}」有关的文章。</div>`;
  else list = `<div class="post-list-container">${posts.map((p) => `<article class="post">
  <a class="post-title" href="/p/${p.id}">${hl(p.title, q)}</a>
  <a class="post-abstract" href="/p/${p.id}">${snippetOf(p, q)}</a>
  <div class="post-info">发布于 · ${fmtDate(p.created_at)}${p.cat_name ? ` · <span aria-hidden="true">#</span> ${esc(p.cat_name)}` : ''}</div>
</article>`).join('')}</div>`;
  const title = q ? `搜索「${q}」` : '搜索';
  const count = q && posts.length ? `<div class="search-hint">找到 ${posts.length} 篇</div>` : '';
  return layout(`${title} · ${env.SITE_TITLE}`, `<h1 class="cat-title"><span aria-hidden="true">#</span> ${esc(title)}</h1>${form}${count}${list}`, { site: env.SITE_TITLE, sub: env.SITE_DESC, desc: env.SITE_DESC, nav: navItems(cats, ''), q });
}

function hostOf(u) {
  try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
}

function aboutPage(p, env, cats) {
  return layout(p.title, `<article class="post-page about-page">
  <h1>${esc(p.title)}</h1>
  <div class="post-body" style="margin-top:22px">${md(p.content)}</div>
</article>`, { site: env.SITE_TITLE, sub: env.SITE_DESC, desc: (p.excerpt || '').slice(0, 120), nav: navItems(cats, 'about') });
}

function postPage(p, env, isAdmin, cats, older, newer, comments) {
  const cmts = (comments || []).map((c) => `<div class="cmt">
  <div class="cmt-head"><strong>${esc(c.name)}</strong> · ${fmtDate(c.created_at)}${c.url ? ` · <a href="${esc(c.url)}" rel="nofollow noopener" target="_blank">${esc(hostOf(c.url))}</a>` : ''}</div>
  <div class="cmt-body">${esc(c.content)}</div>
</div>`).join('');

  const nav = [];
  if (newer) nav.push(`<a class="pn" href="/p/${newer.id}"><span class="pn-lbl">← 上一篇</span><span class="pn-title">${esc(newer.title)}</span></a>`);
  if (older) nav.push(`<a class="pn" href="/p/${older.id}"><span class="pn-lbl">下一篇 →</span><span class="pn-title">${esc(older.title)}</span></a>`);

  return layout(p.title, `<article class="post-page">
  <h1>${esc(p.title)}</h1>
  <div class="post-info"><span class="pi-text">${Number(p.pin) > 0 ? '<span class="pin-flag">置顶</span>' : ''}<span>作者：站长</span><span>${fmtDate(p.created_at)}</span>${p.cat_name ? `<a href="/c/${p.cat_slug}" class="cat"><span aria-hidden="true">#</span> ${esc(p.cat_name)}</a>` : ''}${p.status === 'draft' ? '<span class="tag">草稿（仅自己可见）</span>' : ''}</span><button class="speak-icon" id="speakBtn" type="button" aria-label="朗读全文">📢</button></div>
  <div class="post-body" style="margin-top:26px">${md(p.content)}</div>

  ${nav.length ? `<nav class="post-nav">${nav.join('')}</nav>` : ''}

  <section class="comments" id="comments">
    <h2 class="sr-only">评论</h2>
    ${cmts ? `<div class="cmt-list">${cmts}</div>` : '<p class="cmt-empty">还没有评论。</p>'}
    <h3 class="cmt-title">添加新评论</h3>
    <form class="cmt-form" method="POST" action="/p/${p.id}/comment">
      <div class="cbox">
        <label class="sr-only" for="cname">你的名字（必填）</label>
        <input class="cline" id="cname" name="name" required maxlength="40" placeholder="你的名字(*)">
        <label class="sr-only" for="cemail">邮箱（必填）</label>
        <input class="cline" id="cemail" name="email" type="email" required maxlength="120" placeholder="邮箱(*)">
        <label class="sr-only" for="curl">网址（选填）</label>
        <input class="cline" id="curl" name="url" type="url" maxlength="200" placeholder="网址(https://)">
        <label class="sr-only" for="cbody">评论内容（必填）</label>
        <textarea class="cline" id="cbody" name="content" required maxlength="2000" placeholder="相遇即是缘 ~ 留下足迹？"></textarea>
        <input name="hp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
        <div class="crow">
          <div class="emo-wrap">
            <button type="button" class="emo-toggle" id="emoToggle" aria-expanded="false" aria-controls="emoPanel" aria-label="表情符号">OwO表情</button>
            <div class="emo-panel" id="emoPanel" role="group" aria-label="表情符号" hidden>
              ${['😄','😁','😂','🤣','😊','😍','🥰','😘','😜','🤔','🙃','😅','😭','😡','👍','👏','🙏','💪','🎉','❤️','🌹','☕','🍜','🌙'].map((e) => `<button type="button" class="emo" data-e="${e}">${e}</button>`).join('')}
            </div>
          </div>
          <button type="submit" class="csubmit">发表评论</button>
        </div>
      </div>
    </form>
  </section>

</article>
<script>
(function(){
  var b=document.getElementById('speakBtn');
  if(!b||!window.speechSynthesis) { if(b) b.style.display='none'; return; }
  var body=document.querySelector('.post-body');
  b.addEventListener('click',function(){
    if(window.speechSynthesis.speaking){window.speechSynthesis.cancel();b.textContent='📢';b.classList.remove('on');b.setAttribute('aria-label','朗读全文');return;}
    var t=(body?body.innerText:'').replace(/\s+/g,' ').trim();
    if(!t) return;
    var u=new SpeechSynthesisUtterance(t);
    u.lang='zh-CN';u.rate=1;
    u.onend=function(){b.textContent='📢';b.classList.remove('on');b.setAttribute('aria-label','朗读全文');};
    b.textContent='⏹';b.classList.add('on');b.setAttribute('aria-label','停止朗读');
    window.speechSynthesis.speak(u);
  });
})();
(function(){
  var tg=document.getElementById('emoToggle'),pn=document.getElementById('emoPanel'),ta=document.getElementById('cbody');
  if(!tg||!pn||!ta) return;
  tg.addEventListener('click',function(){var o=pn.hidden;pn.hidden=!o;tg.setAttribute('aria-expanded',String(o));});
  pn.addEventListener('click',function(ev){
    var b=ev.target.closest?ev.target.closest('.emo'):null;
    if(!b) return;
    ta.value+=b.getAttribute('data-e');
    ta.focus();
  });
})();
</script>`, { site: env.SITE_TITLE, sub: env.SITE_DESC, hideHeader: true, desc: (p.excerpt || '').slice(0, 120), nav: navItems(cats, p.cat_slug) });
}

function loginPage(env, err) {
  return layout('登录 · ' + env.SITE_TITLE, `
  <div class="card">
    <h2 style="margin-top:0">登录后台</h2>
    ${err ? `<div class="notice err">${esc(err)}</div>` : ''}
    <form method="POST" action="/admin/login">
      <label for="pw">密码</label>
      <input type="password" id="pw" name="pw" autocomplete="current-password" autofocus required>
      <div class="row"><button type="submit">登录</button></div>
    </form>
  </div>`, { site: env.SITE_TITLE, desc: env.SITE_DESC });
}

function passwordPage(env, msg, isErr) {
  return layout('改密码 · ' + env.SITE_TITLE, `
  ${msg ? `<div class="notice"${isErr ? ' style="border-color:#c05a5a;color:#e08a8a"' : ''}>${esc(msg)}</div>` : ''}
  <div class="card">
  <h2 style="margin-top:0">改登录密码</h2>
  <form method="POST" action="/admin/password">
    <label for="old">当前密码</label>
    <input type="password" id="old" name="old" required autocomplete="current-password">
    <label for="np">新密码（至少 6 位）</label>
    <input type="password" id="np" name="np" required minlength="6" autocomplete="new-password">
    <label for="np2">再输一次新密码</label>
    <input type="password" id="np2" name="np2" required minlength="6" autocomplete="new-password">
    <div class="row">
      <button type="submit">保存新密码</button>
      <a class="btn ghost" href="/admin">返回列表</a>
    </div>
  </form>
  </div>`, { site: env.SITE_TITLE, desc: env.SITE_DESC });
}

function adminList(posts, env, msg, aboutId) {
  const rows = posts.map((p) => `<article class="post">
    <a class="post-link" href="/p/${p.id}"><span class="post-title">${esc(p.title)}</span></a>
    <div class="post-info">${fmtDate(p.created_at)} · ${p.status === 'draft' ? '草稿' : '已发布'}</div>
    <div class="row" style="margin-top:16px">
      <a class="btn ghost" href="/admin/edit/${p.id}">编辑</a>
      <form method="POST" action="/admin/del" onsubmit="return confirm('确定删除这篇？删了就找不回来。')">
        <input type="hidden" name="id" value="${p.id}">
        <button class="danger" type="submit">删除</button>
      </form>
    </div>
  </article>`).join('');
  return layout('管理 · ' + env.SITE_TITLE, `
  ${msg ? `<div class="notice">${esc(msg)}</div>` : ''}
  <div class="row" style="margin:0 0 24px">
    <a class="btn" href="/admin/new">写新文章</a>
    <a class="btn ghost" href="/admin/password">改密码</a>
    ${aboutId ? `<a class="btn ghost" href="/admin/edit/${aboutId}">编辑关于页面</a>` : ''}
    <a class="btn ghost" href="/">看首页</a>
    <form method="POST" action="/admin/logout"><button class="ghost" type="submit">退出登录</button></form>
  </div>
  ${rows || '<div class="empty">还没有文章</div>'}`,
  { site: env.SITE_TITLE, desc: env.SITE_DESC });
}

function editPage(p, env, isNew, msg, cats) {
  return layout((isNew ? '写文章' : '编辑文章') + ' · ' + env.SITE_TITLE, `
  ${msg ? `<div class="notice">${esc(msg)}</div>` : ''}
  <div class="card">
  <form id="postform" method="POST" action="/admin/save">
    ${p.id ? `<input type="hidden" name="id" value="${p.id}">` : ''}
    <label for="title">标题</label>
    <input type="text" id="title" name="title" value="${esc(p.title || '')}" required>
    <label for="content">正文</label>
    <div class="ed-wrap">
      <div class="ed-toolbar" id="edtb" role="toolbar" aria-label="正文工具栏">
        <button type="button" data-cmd="bold" aria-label="加粗" title="加粗"><b>B</b></button>
        <button type="button" data-cmd="italic" aria-label="斜体" title="斜体"><i>I</i></button>
        <span class="sep" aria-hidden="true"></span>
        <button type="button" data-cmd="h2" aria-label="大标题">大标题</button>
        <button type="button" data-cmd="h3" aria-label="小标题">小标题</button>
        <button type="button" data-cmd="p" aria-label="普通正文">正文</button>
        <span class="sep" aria-hidden="true"></span>
        <button type="button" data-cmd="insertUnorderedList" aria-label="圆点列表">圆点列表</button>
        <button type="button" data-cmd="insertOrderedList" aria-label="数字列表">数字列表</button>
        <button type="button" data-cmd="formatBlock" data-val="blockquote" aria-label="引用块">引用</button>
        <span class="sep" aria-hidden="true"></span>
        <button type="button" data-cmd="createLink" aria-label="插入超链接">链接</button>
        <button type="button" id="edImgBtn" aria-label="插入图片">图片</button>
        <button type="button" data-cmd="removeFormat" aria-label="清除格式">清格式</button>
        <button type="button" id="edSrcBtn" aria-label="切换到源码模式">源码</button>
      </div>
      <div class="rt-editor" id="editor" contenteditable="true" role="textbox" aria-multiline="true" aria-label="正文编辑区">${md(p.content || '')}</div>
      <textarea id="content" name="content" style="display:none">${esc(p.content || '')}</textarea>
    </div>
    <input type="file" id="edFile" accept="image/*" style="display:none">
    <p class="ed-hint">可视化模式：选中文字再点按钮就能加粗、加链接。想改 HTML 原码点“源码”。</p>
    <label for="excerpt">摘要（可选，列表页显示的那段话）</label>
    <input type="text" id="excerpt" name="excerpt" value="${esc(p.excerpt || '')}">
    <label for="category_id">分类</label>
    <select id="category_id" name="category_id">
      <option value=""${!p.category_id ? ' selected' : ''}>不分类</option>
      ${(cats || []).map((c) => `<option value="${c.id}"${Number(p.category_id) === c.id ? ' selected' : ''}>${c.icon ? esc(c.icon) + ' ' : ''}${esc(c.name)}</option>`).join('')}
    </select>
    <label for="pin">置顶序号（填 0 就是不置顶；数字越大越靠前）</label>
    <input type="number" id="pin" name="pin" min="0" step="1" value="${Number(p.pin || 0)}">
    <label for="status">状态</label>
    ${p.status === 'page'
      ? `<input type="hidden" name="status" value="page"><p class="post-info" style="margin:0 0 4px">这是独立页面，保存后只在“关于”里显示，不会进文章列表和首页。</p>`
      : `<select id="status" name="status">
      <option value="published"${p.status !== 'draft' ? ' selected' : ''}>发布</option>
      <option value="draft"${p.status === 'draft' ? ' selected' : ''}>存为草稿</option>
    </select>`}
    ${p.status === 'page' ? '' : `<label class="chk-line" for="sync_remote">
      <input type="checkbox" id="sync_remote" name="sync_remote" value="1" checked>
      <span>同时发布到老站</span>
    </label>`}
    ${p.remote_id ? `<p class="post-info" style="margin:6px 0 0">这篇已经和老站第 ${p.remote_id} 号文章绑定了，保存会直接更新那一篇，不会重复发。</p>` : ''}
    <div class="row">
      <button type="submit">保存</button>
      <a class="btn ghost" href="/admin">返回列表</a>
    </div>
  </form>
  </div>

  <div class="card">
    <h3 style="margin-top:0">插入图片</h3>
    <p class="post-info" style="margin-top:8px">选一张图上传，会自动把图片代码插到正文末尾，然后点上面的“保存”才生效。支持 jpg、png、webp、gif，单张不超过 6MB。</p>
    <form id="upform" method="POST" action="/admin/upload" enctype="multipart/form-data">
      ${p.id ? `<input type="hidden" name="id" value="${p.id}">` : ''}
      <input type="hidden" name="title" id="up_title" value="${esc(p.title || '')}">
      <input type="hidden" name="content" id="up_content" value="">
      <input type="hidden" name="excerpt" id="up_excerpt" value="${esc(p.excerpt || '')}">
      <input type="hidden" name="status" id="up_status" value="${statusOf(p.status)}">
      <input type="hidden" name="category_id" id="up_cat" value="${p.category_id || ''}">
      <input type="hidden" name="pin" id="up_pin" value="${Number(p.pin || 0)}">
      <input type="file" name="file" accept="image/*" required style="width:100%;padding:10px;background:var(--bg);border:1px solid var(--line);border-radius:6px;color:var(--fg)">
      <div class="row"><button type="submit">上传并插入</button></div>
    </form>
  </div>
  <script>
  document.getElementById('upform').addEventListener('submit', function(){
    document.getElementById('up_content').value = document.getElementById('content').value;
    document.getElementById('up_title').value = document.getElementById('title').value;
    document.getElementById('up_excerpt').value = document.getElementById('excerpt').value;
    var stEl=document.getElementById('status'); if(stEl) document.getElementById('up_status').value = stEl.value;
    document.getElementById('up_cat').value = document.getElementById('category_id').value;
    document.getElementById('up_pin').value = document.getElementById('pin').value;
  });
  </script>
  <script>
  (function(){
    var ed=document.getElementById('editor'), ta=document.getElementById('content'), form=document.getElementById('postform');
    var bar=document.getElementById('edtb'), srcBtn=document.getElementById('edSrcBtn'), imgBtn=document.getElementById('edImgBtn'), file=document.getElementById('edFile');
    if(!ed||!ta||!bar) return;
    var srcMode=false, savedRange=null;
    function syncText(){ if(!srcMode) ta.value=ed.innerHTML.trim(); }
    document.addEventListener('selectionchange', function(){
      var sel=window.getSelection();
      if(sel && sel.rangeCount && ed.contains(sel.anchorNode)){ try{ savedRange=sel.getRangeAt(0).cloneRange(); }catch(e){} }
    });
    function restoreSel(){
      ed.focus();
      if(!savedRange) return;
      var sel=window.getSelection();
      try{ sel.removeAllRanges(); sel.addRange(savedRange); }catch(e){}
    }
    function toSource(){ if(srcMode) return; ta.value=ed.innerHTML.trim(); ed.style.display='none'; ta.style.display='block'; ta.style.minHeight='380px'; srcMode=true; srcBtn.textContent='可视化'; srcBtn.setAttribute('aria-label','切换到可视化模式'); }
    function toVisual(){ if(!srcMode) return; ed.innerHTML=ta.value; ta.style.display='none'; ed.style.display='block'; srcMode=false; srcBtn.textContent='源码'; srcBtn.setAttribute('aria-label','切换到源码模式'); syncText(); }
    bar.addEventListener('mousedown', function(e){ if(e.target.closest('button')) e.preventDefault(); });
    bar.addEventListener('click', function(e){
      var b=e.target.closest('button'); if(!b||!bar.contains(b)) return;
      e.preventDefault();
      if(b===srcBtn){ srcMode?toVisual():toSource(); return; }
      if(b===imgBtn){ if(file) file.click(); return; }
      if(srcMode) return;
      var c=b.getAttribute('data-cmd'), v=b.getAttribute('data-val')||null;
      restoreSel();
      if(c==='createLink'){
        var u=window.prompt('链接地址（要 https:// 开头）','https://');
        if(!u) return;
        var sel=window.getSelection();
        if(sel && sel.rangeCount && String(sel).length) document.execCommand('createLink',false,u);
        else document.execCommand('insertHTML',false,'<a href="'+u+'">'+u+'</a>');
      } else if(c==='formatBlock'){ document.execCommand('formatBlock',false,v||'p'); }
      else if(c==='h2'||c==='h3'||c==='p'){ document.execCommand('formatBlock',false,c); }
      else { document.execCommand(c,false,null); }
      syncText();
    });
    if(file) file.addEventListener('change', function(){
      var f=file.files&&file.files[0]; if(!f) return;
      var fd=new FormData(); fd.append('file',f);
      imgBtn.disabled=true; imgBtn.textContent='上传中';
      fetch('/admin/upload?json=1',{method:'POST',body:fd,credentials:'same-origin'})
        .then(function(r){return r.json();})
        .then(function(d){
          if(!d||!d.ok) throw new Error((d&&d.err)||'上传失败');
          if(srcMode){ ta.value += '\\n\\n<img src="'+d.url+'" alt="">\\n'; }
          else { ed.focus(); document.execCommand('insertHTML',false,'<p><img src="'+d.url+'" alt=""></p>'); syncText(); }
          imgBtn.textContent='图片'; imgBtn.disabled=false; file.value='';
        })
        .catch(function(err){ imgBtn.textContent='图片'; imgBtn.disabled=false; file.value=''; alert('图片上传失败：'+(err&&err.message?err.message:'')); });
    });
    if(form) form.addEventListener('submit', function(){ if(!srcMode) ta.value=ed.innerHTML.trim(); });
    ed.addEventListener('input', syncText);
  })();
  </script>`, { site: env.SITE_TITLE, desc: env.SITE_DESC });
}

/* ---------------- 主逻辑 ---------------- */
let __catsCache = { at: 0, data: null };
async function getCats(env) {
  const now = Date.now();
  if (__catsCache.data && now - __catsCache.at < 120000) return __catsCache.data;
  const r = (await env.DB.prepare('SELECT id,name,slug,icon,sort FROM categories ORDER BY sort,id').all()).results || [];
  __catsCache = { at: now, data: r };
  return r;
}

export default {
  async fetch(request, env, ctx) {
    return this.handle(request, env);
  },

  async handle(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;
    const isAdmin = await checkSession(request.headers.get('cookie'), env.SESSION_SECRET || 'dev-secret');

    try {
      const cats = await getCats(env);

      // 老站 -> 新站 收文接口（Typecho 插件推送）
      if (path === '/hook/ingest' && method === 'POST') {
        const tok = String(request.headers.get('x-sync-token') || '');
        const want = String(env.INGEST_TOKEN || '');
        const sameTok = tok.length > 0 && want.length > 0 && tok.length === want.length && [...tok].every((c, i) => c === want[i]);
        if (!sameTok) return new Response(JSON.stringify({ ok: false, err: 'bad token' }), { status: 401, headers: { 'content-type': 'application/json' } });
        let body;
        try { body = await request.json(); } catch (_) { return new Response(JSON.stringify({ ok: false, err: 'bad json' }), { status: 400, headers: { 'content-type': 'application/json' } }); }
        const rid = Number(body.remoteId || 0) || null;
        const title = String(body.title || '').trim();
        const content = String(body.content || '');
        if (!title) return new Response(JSON.stringify({ ok: false, err: 'no title' }), { status: 400, headers: { 'content-type': 'application/json' } });
        if (rid) {
          const ex = await env.DB.prepare('SELECT id FROM posts WHERE remote_id=?').bind(rid).first();
          if (ex) return new Response(JSON.stringify({ ok: true, skipped: true, id: ex.id }), { headers: { 'content-type': 'application/json' } });
        }
        // 兜底去重：新站刚推送老站、老站立刻回推时，主流程还没写入 remote_id，
        // 单靠 remote_id 会漏判而多插一条。这里按“同标题 + 十分钟内”认作同一篇。
        const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
        const dup = await env.DB.prepare('SELECT id, remote_id FROM posts WHERE title=? AND created_at >= ? ORDER BY id DESC LIMIT 1').bind(title, since).first();
        if (dup) {
          if (rid && !dup.remote_id) await env.DB.prepare('UPDATE posts SET remote_id=? WHERE id=?').bind(rid, dup.id).run();
          return new Response(JSON.stringify({ ok: true, skipped: true, dedup: true, id: dup.id }), { headers: { 'content-type': 'application/json' } });
        }
        const oldSlug = String(body.category || '').split(',')[0].trim();
        const newSlug = OLD2NEW_CAT[oldSlug] || OLD2NEW_CAT.default;
        const catRow = await env.DB.prepare('SELECT id FROM categories WHERE slug=?').bind(newSlug).first();
        const now = new Date().toISOString();
        let created = now;
        try { const d = new Date(body.createdAt); if (!isNaN(d.getTime())) created = d.toISOString(); } catch (_) {}
        const pinIn = Number(body.pin || 0);
        const pinVal = Number.isFinite(pinIn) && pinIn > 0 ? Math.floor(pinIn) : 0;
        const r = await env.DB.prepare('INSERT INTO posts (title,content,excerpt,status,category_id,pin,created_at,updated_at,remote_id) VALUES (?,?,?,?,?,?,?,?,?)')
          .bind(title, content, '', 'published', catRow ? catRow.id : null, pinVal, created, now, rid).run();
        return new Response(JSON.stringify({ ok: true, id: r.meta ? r.meta.last_row_id : null, cat: newSlug }), { headers: { 'content-type': 'application/json' } });
      }

      if (path === '/robots.txt') return new Response('User-agent: *\nDisallow: /admin\nAllow: /\n', { headers: { 'content-type': 'text/plain;charset=utf-8' } });
      if (path === '/favicon.ico') return new Response(null, { status: 204 });

      // 登录
      if (path === '/admin/login') {
        if (method === 'GET') return html(loginPage(env, ''));
        if (method === 'POST') {
          const f = await request.formData();
          const pw = String(f.get('pw') || '');
          if (safeEqual(pw, await getAdminPass(env))) {
            const sid = await makeSession(env.SESSION_SECRET || 'dev-secret');
            return new Response(null, {
              status: 302,
              headers: {
                location: '/admin',
                'set-cookie': `sid=${encodeURIComponent(sid)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${7 * 86400}`,
              },
            });
          }
          await new Promise((r) => setTimeout(r, 800));
          return html(loginPage(env, '密码不对'), 401);
        }
      }

      if (path === '/admin/logout' && method === 'POST') {
        return new Response(null, { status: 302, headers: { location: '/', 'set-cookie': 'sid=; Path=/; Max-Age=0' } });
      }

      // 后台
      if (path.startsWith('/admin')) {
        if (!isAdmin) return Response.redirect(url.origin + '/admin/login', 302);

        if (path === '/admin') {
          const { results } = await env.DB.prepare("SELECT p.*, c.name AS cat_name FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE p.status<>'page' ORDER BY p.created_at DESC, p.id DESC").all();
          const aboutRow = await env.DB.prepare("SELECT id FROM posts WHERE status='page' ORDER BY id ASC LIMIT 1").first();
          return html(adminList(results || [], env, url.searchParams.get('msg') || '', aboutRow ? aboutRow.id : null));
        }
        if (path === '/admin/password' && method === 'GET') return html(passwordPage(env, '', false));
        if (path === '/admin/password' && method === 'POST') {
          const f = await request.formData();
          const oldPw = String(f.get('old') || '');
          const np1 = String(f.get('np') || '');
          const np2 = String(f.get('np2') || '');
          const cur = await getAdminPass(env);
          if (!safeEqual(oldPw, cur)) {
            await new Promise((r) => setTimeout(r, 600));
            return html(passwordPage(env, '当前密码不对', true), 401);
          }
          if (np1.length < 6) return html(passwordPage(env, '新密码至少 6 位', true), 400);
          if (np1 !== np2) return html(passwordPage(env, '两次输的不一样', true), 400);
          if (np1 === oldPw) return html(passwordPage(env, '新密码跟原来一样，换个别的', true), 400);
          await setAdminPass(env, np1);
          return Response.redirect(url.origin + '/admin?msg=' + encodeURIComponent('密码已改，下次登录用新的'), 302);
        }
        if (path === '/admin/new' && method === 'GET') return html(editPage({ status: 'published' }, env, true, '', cats));
        if (path.startsWith('/admin/edit/')) {
          const id = Number(path.split('/').pop());
          const p = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first();
          if (!p) return html(layout('没有这篇', '<div class="card">这篇不存在，可能被删了。<div class="row"><a class="btn" href="/admin">回后台</a></div></div>', { site: env.SITE_TITLE }), 404);
          return html(editPage(p, env, false, '', cats));
        }
        if (path === '/admin/save' && method === 'POST') {
          const f = await request.formData();
          const id = f.get('id') ? Number(f.get('id')) : null;
          const title = String(f.get('title') || '').trim();
          const content = String(f.get('content') || '');
          const excerpt = String(f.get('excerpt') || '').trim();
          const status = statusOf(String(f.get('status') || ''));
          const category_id = f.get('category_id') ? Number(f.get('category_id')) : null;
          const pinRaw = Number(f.get('pin') || 0);
          const pin = Number.isFinite(pinRaw) && pinRaw > 0 ? Math.floor(pinRaw) : 0;
          if (!title) return html(editPage({ id, title, content, excerpt, status, category_id, pin }, env, !id, '标题不能空', cats), 400);
          const now = new Date().toISOString();
          const syncWant = !!f.get('sync_remote');
          let savedId = id;
          if (id) {
            await env.DB.prepare('UPDATE posts SET title=?, content=?, excerpt=?, status=?, category_id=?, pin=?, updated_at=? WHERE id=?')
              .bind(title, content, excerpt, status, category_id, pin, now, id).run();
          } else {
            const r = await env.DB.prepare('INSERT INTO posts (title,content,excerpt,status,category_id,pin,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?)')
              .bind(title, content, excerpt, status, category_id, pin, now, now).run();
            savedId = r && r.meta && r.meta.last_row_id ? r.meta.last_row_id : null;
          }

          let note = '';
          if (status === 'published' && syncWant) {
            try {
              let rid = null;
              if (savedId) {
                const row = await env.DB.prepare('SELECT remote_id FROM posts WHERE id=?').bind(savedId).first();
                rid = row ? row.remote_id : null;
              }
              const cat = category_id ? ((cats || []).find((c) => c.id === category_id) || null) : null;
              const r = await pushRemote(env, { title, content }, cat ? cat.slug : '', rid);
              if (r.ok) {
                if (r.id && savedId) {
                  await env.DB.prepare('UPDATE posts SET remote_id=? WHERE id=?').bind(Number(r.id), savedId).run();
                }
                note = '，已同步到老站';
              } else {
                note = '，但老站没发出去：' + r.err;
              }
            } catch (e) {
              note = '，但老站没发出去：' + (e && e.message ? e.message : '未知错误');
            }
          }
          return Response.redirect(url.origin + '/admin?msg=' + encodeURIComponent((id ? '已保存' : '已发布') + note), 302);
        }
        if (path === '/admin/upload' && method === 'POST') {
          const f = await request.formData();
          if (url.searchParams.get('json') === '1') {
            const jf = f.get('file');
            if (!jf || typeof jf === 'string') return jsonOut({ ok: false, err: '没有收到文件' }, 400);
            if (!/^image\//.test(jf.type || '')) return jsonOut({ ok: false, err: '只能传图片' }, 400);
            const jbuf = await jf.arrayBuffer();
            if (jbuf.byteLength > 6 * 1024 * 1024) return jsonOut({ ok: false, err: '图片超过 6MB，压小一点再传' }, 400);
            const jm = (jf.name || '').match(/\.([a-zA-Z0-9]+)$/);
            const jext = (jm ? jm[1] : 'jpg').toLowerCase().replace('jpeg', 'jpg');
            const jsafe = ['jpg', 'png', 'webp', 'gif'].includes(jext) ? jext : 'jpg';
            const jkey = crypto.randomUUID().replace(/-/g, '') + '.' + jsafe;
            await env.BLOG_IMG.put(jkey, jbuf, { metadata: { ct: jf.type || 'image/jpeg' } });
            return jsonOut({ ok: true, url: '/img/' + jkey });
          }
          const id = f.get('id') ? Number(f.get('id')) : null;
          const title = String(f.get('title') || '');
          const content = String(f.get('content') || '');
          const excerpt = String(f.get('excerpt') || '');
          const status = statusOf(String(f.get('status') || ''));
          const category_id = f.get('category_id') ? Number(f.get('category_id')) : null;
          const file = f.get('file');
          const back = { id, title, content, excerpt, status, category_id };
          if (!file || typeof file === 'string') return html(editPage(back, env, !id, '没有收到文件，重选一张试试', cats), 400);
          if (!/^image\//.test(file.type || '')) return html(editPage(back, env, !id, '只能传图片文件', cats), 400);
          const buf = await file.arrayBuffer();
          if (buf.byteLength > 6 * 1024 * 1024) return html(editPage(back, env, !id, '图片超过 6MB，压小一点再传', cats), 400);
          const m = (file.name || '').match(/\.([a-zA-Z0-9]+)$/);
          const ext = (m ? m[1] : 'jpg').toLowerCase().replace('jpeg', 'jpg');
          const safeExt = ['jpg', 'png', 'webp', 'gif'].includes(ext) ? ext : 'jpg';
          const key = crypto.randomUUID().replace(/-/g, '') + '.' + safeExt;
          await env.BLOG_IMG.put(key, buf, { metadata: { ct: file.type || 'image/jpeg' } });
          const newContent = content + `\n\n![图片](/img/${key})\n`;
          return html(editPage({ ...back, content: newContent }, env, !id, '图片已插入正文末尾，往下滚点“保存”才生效', cats));
        }
        if (path === '/admin/del' && method === 'POST') {
          const f = await request.formData();
          const id = Number(f.get('id'));
          if (id) await env.DB.prepare('DELETE FROM posts WHERE id=?').bind(id).run();
          return Response.redirect(url.origin + '/admin?msg=' + encodeURIComponent('已删除'), 302);
        }
        return Response.redirect(url.origin + '/admin', 302);
      }

      // 图片
      if (path.startsWith('/img/')) {
        const key = decodeURIComponent(path.slice(5)).replace(/[^a-zA-Z0-9._-]/g, '');
        if (!key) return new Response('not found', { status: 404 });
        const obj = await env.BLOG_IMG.getWithMetadata(key, 'arrayBuffer');
        if (!obj || !obj.value) return new Response('not found', { status: 404 });
        return new Response(obj.value, {
          headers: {
            'content-type': (obj.metadata && obj.metadata.ct) || 'image/jpeg',
            'cache-control': 'public, max-age=31536000, immutable',
          },
        });
      }

      // 搜索
      if (path === '/search') {
        const q = (url.searchParams.get('q') || '').trim().slice(0, 60);
        let posts = [];
        if (q) {
          const { results } = await env.DB.prepare(
            isAdmin
              ? "SELECT p.*, c.name AS cat_name FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE p.status<>'page' ORDER BY p.created_at DESC"
              : "SELECT p.*, c.name AS cat_name FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE p.status='published' ORDER BY p.created_at DESC"
          ).all();
          const ql = q.toLowerCase();
          posts = (results || []).filter((p) => String(p.title || '').toLowerCase().includes(ql) || plain(p.content || '').toLowerCase().includes(ql));
          posts.sort((a, b) => (String(a.title || '').toLowerCase().includes(ql) ? 0 : 1) - (String(b.title || '').toLowerCase().includes(ql) ? 0 : 1));
        }
        return html(searchPage(q, posts, env, cats));
      }

      // 分类页
      if (path.startsWith('/c/')) {
        const slug = decodeURIComponent(path.slice(3)).replace(/[^a-zA-Z0-9_-]/g, '');
        const cat = cats.find((c) => c.slug === slug);
        if (!cat) return html(layout('没找到', '<div class="empty">没有这个分类。</div>', { site: env.SITE_TITLE, nav: navItems(cats, '') }), 404);
        const per = 20;
        const cnt = isAdmin
          ? await env.DB.prepare("SELECT COUNT(*) AS n FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE c.slug=? AND p.status<>'page'").bind(slug).first()
          : await env.DB.prepare("SELECT COUNT(*) AS n FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE c.slug=? AND p.status='published'").bind(slug).first();
        const total = cnt ? Number(cnt.n) : 0;
        const pages = Math.max(1, Math.ceil(total / per));
        let page = Number(url.searchParams.get('page') || 1) || 1;
        if (page < 1) page = 1;
        if (page > pages) page = pages;
        const q = isAdmin
          ? "SELECT p.*, c.name AS cat_name, c.slug AS cat_slug FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE c.slug=? AND p.status<>'page' ORDER BY COALESCE(p.pin,0) DESC, p.created_at DESC, p.id DESC LIMIT ? OFFSET ?"
          : "SELECT p.*, c.name AS cat_name, c.slug AS cat_slug FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE c.slug=? AND p.status='published' ORDER BY COALESCE(p.pin,0) DESC, p.created_at DESC, p.id DESC LIMIT ? OFFSET ?";
        const { results } = await env.DB.prepare(q).bind(slug, per, (page - 1) * per).all();
        return html(listPage(results || [], env, cats, slug, cat.name, { page, pages, base: '/c/' + slug }));
      }

      // 文章页
      // 提交评论
      if (/^\/p\/\d+\/comment$/.test(path) && method === 'POST') {
        const pid = Number(path.split('/')[2]);
        const f = await request.formData();
        const name = String(f.get('name') || '').trim().slice(0, 40);
        const email = String(f.get('email') || '').trim().slice(0, 120);
        const curl2 = String(f.get('url') || '').trim().slice(0, 200);
        const body2 = String(f.get('content') || '').trim().slice(0, 2000);
        const hp = String(f.get('hp') || '');
        const back = url.origin + '/p/' + pid + '#comments';
        if (hp) return Response.redirect(back, 302);
        const target = await env.DB.prepare("SELECT id FROM posts WHERE id=?").bind(pid).first();
        if (!target) return html(layout('没有这篇', '<div class="empty">这篇不存在。</div>', { site: env.SITE_TITLE }), 404);
        if (!name || !body2) return Response.redirect(url.origin + '/p/' + pid + '?cmterr=1#comments', 302);
        const dup = await env.DB.prepare("SELECT id FROM comments WHERE post_id=? AND name=? AND content=? AND created_at > ?").bind(pid, name, body2, new Date(Date.now() - 60000).toISOString()).first();
        if (dup) return Response.redirect(back, 302);
        await env.DB.prepare("INSERT INTO comments (post_id,name,email,url,content,status,created_at) VALUES (?,?,?,?,?,'approved',?)")
          .bind(pid, name, email, curl2, body2, new Date().toISOString()).run();
        return Response.redirect(url.origin + '/p/' + pid + '?cmtok=1#comments', 302);
      }

      if (path === '/about') {
        const ap = await env.DB.prepare("SELECT * FROM posts WHERE status='page' ORDER BY id ASC LIMIT 1").first();
        if (!ap) return html(layout('关于', '<div class="empty">还没有关于页面。</div>', { site: env.SITE_TITLE, nav: navItems(cats, 'about') }), 404);
        return html(aboutPage(ap, env, cats));
      }

      if (path.startsWith('/p/')) {
        const id = Number(path.split('/')[2]);
        if (!id) return html(layout('没有这篇', '<div class="empty">找不到这篇</div>', { site: env.SITE_TITLE }), 404);
        const p = await env.DB.prepare('SELECT p.*, c.name AS cat_name, c.slug AS cat_slug FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE p.id=?').bind(id).first();
        if (!p) return html(layout('没有这篇', '<div class="empty">这篇不存在，可能被删了。<div class="row" style="justify-content:center"><a class="btn" href="/">回首页</a></div></div>', { site: env.SITE_TITLE, nav: navItems(cats, '') }), 404);
        if (p.status === 'draft' && !isAdmin) return html(layout('没有这篇', '<div class="empty">这篇还没发布。</div>', { site: env.SITE_TITLE }), 404);
        const older = await env.DB.prepare("SELECT id,title FROM posts WHERE status='published' AND (created_at < ? OR (created_at = ? AND id < ?)) ORDER BY created_at DESC, id DESC LIMIT 1").bind(p.created_at, p.created_at, p.id).first();
        const newer = await env.DB.prepare("SELECT id,title FROM posts WHERE status='published' AND (created_at > ? OR (created_at = ? AND id > ?)) ORDER BY created_at ASC, id ASC LIMIT 1").bind(p.created_at, p.created_at, p.id).first();
        const cms = (await env.DB.prepare("SELECT name,email,url,content,created_at FROM comments WHERE post_id=? AND status='approved' ORDER BY created_at ASC, id ASC LIMIT 200").bind(p.id).all()).results || [];
        return html(postPage(p, env, isAdmin, cats, older, newer, cms));
      }

      // 首页
      if (path === '/' || path === '') {
        const per = 20;
        let page = Number(url.searchParams.get('page') || 1) || 1;
        if (page < 1) page = 1;
        const cols = "p.id,p.title,SUBSTR(COALESCE(p.excerpt,''),1,300) AS excerpt,SUBSTR(p.content,1,400) AS content,p.status,p.pin,p.created_at,p.category_id,c.name AS cat_name,c.slug AS cat_slug";
        const sql = isAdmin
          ? `SELECT ${cols}, COUNT(*) OVER() AS total_count FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE p.status<>'page' ORDER BY COALESCE(p.pin,0) DESC, p.created_at DESC, p.id DESC LIMIT ? OFFSET ?`
          : `SELECT ${cols}, COUNT(*) OVER() AS total_count FROM posts p LEFT JOIN categories c ON c.id=p.category_id WHERE p.status='published' ORDER BY p.created_at DESC, p.id DESC LIMIT ? OFFSET ?`;
        let rows = (await env.DB.prepare(sql).bind(per, (page - 1) * per).all()).results || [];
        if (!rows.length && page > 1) {
          page = 1;
          rows = (await env.DB.prepare(sql).bind(per, 0).all()).results || [];
        }
        const total = rows.length ? Number(rows[0].total_count || rows.length) : 0;
        const pages = Math.max(1, Math.ceil(total / per));
        return html(listPage(rows, env, cats, '', '', { page, pages, base: '/' }));
      }

      return html(layout('没找到', `<div class="empty">这个地址不存在。<div class="row" style="justify-content:center"><a class="btn" href="/">回首页</a></div></div>`, { site: env.SITE_TITLE }), 404);
    } catch (e) {
      return html(layout('出错了', `<div class="card"><h2 style="margin-top:0">服务出错了</h2><p>${esc(e.message)}</p><div class="row"><a class="btn" href="/">回首页</a></div></div>`, { site: env.SITE_TITLE }), 500);
    }
  },
};

function html(body, status = 200) {
  return new Response(body, { status, headers: { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-store' } });
}
