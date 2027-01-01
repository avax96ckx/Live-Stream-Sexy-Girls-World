/**
 * LIVE STREAM SEXY GIRL'S WORLD — Cloudflare Worker API proxy
 * Required Worker secrets/vars:
 *   STRIPCASH_API_KEY  (secret)
 *   STRIPCASH_USER_ID  (text variable; your Stripcash userId from your default link)
 */
const API_URL = "https://go.septaent.com/app/models-ext/models";
const HOME_HTML = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<meta name=\"theme-color\" content=\"#0b0912\">\n<meta name=\"description\" content=\"LIVE STREAM SEXY GIRL'S WORLD — watch public live streams.\">\n<title>LIVE STREAM SEXY GIRL'S WORLD</title>\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link href=\"https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@600;700;800&display=swap\" rel=\"stylesheet\">\n<style>\n:root{color-scheme:dark;--bg:#0b0912;--panel:#15121d;--line:#302638;--muted:#aaa0b1;--pink:#f16ca8;--purple:#a47af5}\n*{box-sizing:border-box}body{margin:0;background:var(--bg);color:#f9f5fa;font-family:\"DM Sans\",sans-serif}button,input{font:inherit}button{cursor:pointer}\n.layout{display:flex;min-height:100vh}.side{position:fixed;inset:0 auto 0 0;width:228px;padding:27px 18px;background:#100d17;border-right:1px solid var(--line);display:flex;flex-direction:column;z-index:2}\n.brand{display:flex;align-items:center;gap:11px;color:white;text-decoration:none;font-size:12px;font-weight:800;letter-spacing:1px;margin:0 5px 45px}.mark{width:37px;height:37px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(135deg,var(--pink),var(--purple));font:800 20px Manrope}.brand b{color:var(--pink)}\n.eyebrow{font-size:10px;letter-spacing:2px;color:#a99eaf;font-weight:800}.nav{display:block;width:100%;padding:12px;border:0;border-radius:9px;background:none;color:#b9b0c1;text-align:left;text-decoration:none;font-size:13px}.nav:hover,.nav.active{background:#261d2d;color:white}\n.side-foot{margin-top:auto}.safe{padding:13px;border:1px solid var(--line);border-radius:11px;background:#181521;font-size:11px}.safe small{display:block;color:var(--muted);margin-top:5px;line-height:1.5}\n.main{width:calc(100% - 228px);margin-left:228px;padding:0 5%}.top{height:76px;display:flex;align-items:center;border-bottom:1px solid var(--line);gap:16px}.search{width:min(420px,70%);padding:12px 15px;border:1px solid var(--line);border-radius:10px;background:#171420;color:white;outline:none}.search:focus{border-color:#a65d89}.top-right{margin-left:auto;color:#cbbdce;font-size:10px;letter-spacing:1px}.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#f15c91;margin-right:7px;box-shadow:0 0 10px #f15c91}\n\n.hero em,h2 em{font-style:normal;color:#f18ab9}.hero p{font-size:13px;color:#c7bdca;margin:0}\n.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 35px}.metric{padding:16px 18px;border:1px solid var(--line);border-radius:11px;background:linear-gradient(140deg,#191521,#13111a)}.metric strong{display:block;font:800 25px Manrope;color:#f3a2c5}.metric span{display:block;margin-top:4px;color:var(--muted);font-size:10px;letter-spacing:1px;text-transform:uppercase}\n.heading{display:flex;align-items:end;justify-content:space-between;gap:14px;margin-bottom:18px}.heading h2{font:800 27px Manrope;margin:8px 0 0}.count{font-size:11px;color:#bdb2c3}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}\n.card{overflow:hidden;border:1px solid var(--line);border-radius:12px;background:var(--panel);transition:transform .18s,border-color .18s;cursor:pointer}.card:hover{transform:translateY(-3px);border-color:#875273}.thumb{height:175px;position:relative;display:grid;place-items:center;background:linear-gradient(135deg,#38233e,#995276);overflow:hidden}.thumb img{width:100%;height:100%;object-fit:cover}.live,.viewers,.hd{position:absolute;top:10px;padding:5px 8px;border-radius:5px;background:#17131dcc;font-size:9px}.live{left:10px;background:#df477e}.viewers{right:10px}.hd{left:10px;top:auto;bottom:10px;background:#211b2dcc}.info{padding:13px}.info h3{margin:0 0 5px;font-size:13px}.info p{margin:0;color:var(--muted);font-size:10px}.info-foot{display:flex;align-items:center;justify-content:space-between;margin-top:14px}.tag{font-size:9px;color:#e7a6c6;background:#342334;padding:5px 7px;border-radius:5px}.watch{border:0;background:none;color:#f18ab9;font-size:10px;font-weight:800}.empty{padding:30px;border:1px dashed var(--line);border-radius:12px;color:var(--muted);font-size:12px;grid-column:1/-1}\nfooter{margin-top:45px;padding:19px 0 25px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;color:#80798a;font-size:9px}\n.age{position:fixed;inset:0;z-index:8;background:radial-gradient(ellipse at center,#302039,#08070d 70%);display:grid;place-items:center;padding:20px}.agebox{width:min(410px,100%);padding:32px;text-align:center;background:#17141f;border:1px solid #50334b;border-radius:18px}.agebox h1{font:800 32px Manrope;margin:12px 0}.agebox p{font-size:11px;line-height:1.7;color:#bcb4c5}.agebox button{width:100%;margin-top:10px;padding:13px;border:0;border-radius:8px;background:linear-gradient(100deg,#ed5b9b,#a56de8);color:white;font-weight:800;font-size:11px}.agebox .leave{background:transparent;border:1px solid #514456}\n.player-overlay{display:none;position:fixed;inset:0;z-index:10;background:#05040bea;overflow:auto;padding:24px}.player-overlay.open{display:flex;justify-content:center;align-items:flex-start}.player-shell{width:min(1120px,100%);margin:auto}.player-head{display:flex;align-items:center;gap:12px;margin-bottom:13px}.player-title{min-width:0;flex:1}.player-title h2{font:800 20px Manrope;margin:0 0 4px}.player-title p{font-size:11px;color:var(--muted);margin:0}.player-actions{display:flex;gap:8px}.ctrl{border:1px solid #493448;border-radius:8px;background:#1c1722;color:#fff;padding:10px 13px;font-size:11px}.ctrl.primary{background:linear-gradient(100deg,#e85b98,#9c69df);border:0}.player-frame{width:100%;aspect-ratio:16/9;min-height:260px;background:#000;border:1px solid #4a3548;border-radius:12px;overflow:hidden}.player-frame iframe{width:100%;height:100%;border:0}.player-bottom{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:13px;color:#aaa0b1;font-size:11px}.player-bottom strong{color:#f3a2c5}.player-hint{font-size:10px;color:#968b9b;margin-top:12px}\n@media(max-width:1000px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.main{padding:0 3%}}\n@media(max-width:680px){.side{display:none}.main{margin:0;width:100%;padding:0 14px}.top{height:64px}.hero h1{font-size:39px}.metrics{gap:7px}.metric{padding:12px 9px}.metric strong{font-size:20px}.metric span{font-size:8px;letter-spacing:.5px}.heading h2{font-size:24px}.grid{gap:9px}.thumb{height:132px}.info{padding:10px}.info h3{font-size:11px}.player-overlay{padding:10px}.player-head{flex-wrap:wrap}.player-title{flex-basis:55%}.player-actions{margin-left:auto}.ctrl{padding:9px}.player-frame{aspect-ratio:16/9;min-height:210px}.player-bottom{align-items:flex-start}footer{display:block;line-height:2.1}footer span{display:block}}\n@media(max-width:390px){.grid{grid-template-columns:1fr}.thumb{height:190px}}\n</style>\n</head>\n<body>\n<div class=\"age\" id=\"age\"><div class=\"agebox\"><div class=\"mark\" style=\"margin:auto\">18+</div><div class=\"eyebrow\" style=\"margin-top:15px\">ADULTS ONLY</div><h1>Welcome to<br><em>your world.</em></h1><p>This website is intended only for adults aged 18 and over. By entering, you confirm that you are at least 18 and that viewing this type of content is legal where you live.</p><button id=\"enter\">I AM 18 OR OLDER — ENTER</button><button class=\"leave\" id=\"leave\">I AM UNDER 18 — LEAVE</button></div></div>\n<div class=\"layout\">\n<aside class=\"side\"><a class=\"brand\" href=\"#\"><span class=\"mark\">S</span><span>SEXY GIRL'S <b>WORLD</b></span></a><div class=\"eyebrow\" style=\"padding:0 11px 12px\">BROWSE</div><a class=\"nav active\" href=\"#home\">⌂ &nbsp; Home</a><a class=\"nav\" href=\"#live\">◉ &nbsp; Live streams</a><div class=\"side-foot\"><div class=\"safe\">✓ &nbsp; <b>18+ viewing space</b><small>Public streams only. Respect creator privacy and regional restrictions.</small></div></div></aside>\n<main class=\"main\" id=\"home\">\n<header class=\"top\"><input class=\"search\" id=\"search\" placeholder=\"⌕  Search creators or country...\" aria-label=\"Search creators\"><span class=\"top-right\"><i class=\"dot\"></i>LIVE STREAMS</span></header>\n<section class=\"metrics\"><div class=\"metric\"><strong id=\"liveCount\">—</strong><span>Live creators</span></div><div class=\"metric\"><strong id=\"viewerCount\">—</strong><span>People watching</span></div><div class=\"metric\"><strong id=\"countryCount\">—</strong><span>Countries online</span></div></section>\n<section id=\"live\"><div class=\"heading\"><div><div class=\"eyebrow\">WATCH PUBLIC BROADCASTS</div><h2>Live <em>right now</em></h2></div><div class=\"count\" id=\"updated\">Updating live status…</div></div><div class=\"grid\" id=\"grid\"><div class=\"empty\">Loading live streams…</div></div></section>\n<footer><span>© 2027 LIVE STREAM SEXY GIRL'S WORLD</span><span>18+ ONLY · PUBLIC STREAMS · BROWSE RESPONSIBLY</span></footer>\n</main></div>\n<div class=\"player-overlay\" id=\"playerOverlay\" aria-label=\"Live stream player\"><div class=\"player-shell\">\n<div class=\"player-head\"><div class=\"player-title\"><h2 id=\"playerName\">Live stream</h2><p id=\"playerMeta\">Public broadcast</p></div><div class=\"player-actions\"><button class=\"ctrl\" id=\"prevBtn\">← Previous</button><button class=\"ctrl primary\" id=\"nextBtn\">Next →</button><button class=\"ctrl\" id=\"closePlayer\" aria-label=\"Close player\">✕</button></div></div>\n<div class=\"player-frame\" id=\"playerFrame\"></div><div class=\"player-bottom\"><span id=\"playerViewers\"></span><strong id=\"playerPosition\"></strong></div><div class=\"player-hint\">The selected creator is played in the official Stripchat Player. Autoplay may be restricted by your browser; use the player's play control if needed.</div>\n</div></div>\n<script>\nconst USER_ID=\"1bf6f7f63cc8a75ea647c34077c1160bfe19d92df23bdc6413ccce109c813aa2\";\nlet items=[],visibleItems=[],selectedIndex=0,playerFrame=null;\nconst grid=document.getElementById(\"grid\");\nfunction pick(o,keys,fallback=\"\"){for(const k of keys){if(o&&o[k]!==undefined&&o[k]!==null&&o[k]!==\"\")return o[k]}return fallback}\nfunction escapeHtml(s){return String(s).replace(/[&<>\"']/g,ch=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[ch]))}\nfunction escapeAttr(s){return escapeHtml(s)}\nfunction isAllowed(o){return o&&String(o.status??\"\").trim().toLowerCase()===\"public\"}\nfunction normalize(o){const username=String(pick(o,[\"username\",\"modelName\",\"name\",\"nickname\",\"id\"],\"\")).trim();return {username,name:String(pick(o,[\"username\",\"modelName\",\"name\",\"nickname\",\"displayName\"],username||\"Creator\")),image:String(pick(o,[\"snapshotUrl\",\"popularSnapshotUrl\",\"verifiedPopularSnapshotUrl\",\"previewUrlThumbSmall\",\"avatarUrl\",\"previewUrl\",\"imageUrl\",\"snapshot\",\"image\"],\"\")),country:String(pick(o,[\"modelsCountry\",\"country\",\"countryName\",\"location\"],\"\")),viewers:Number(pick(o,[\"viewersCount\",\"viewers\",\"users\",\"numUsers\"],0))||0,tags:Array.isArray(o.tags)?o.tags:(Array.isArray(o.categories)?o.categories:[]),hd:!!(o.broadcastHD||o.hd),clickUrl:String(pick(o,[\"clickUrl\",\"roomUrl\",\"profileUrl\",\"url\",\"link\"],\"\")),languages:Array.isArray(o.languages)?o.languages:[]}}\nfunction render(){const q=document.getElementById(\"search\").value.trim().toLowerCase();visibleItems=items.filter(x=>(x.name+\" \"+x.country+\" \"+x.tags.join(\" \")+\" \"+x.languages.join(\" \")).toLowerCase().includes(q));grid.innerHTML=visibleItems.length?visibleItems.map((x,i)=>'<article class=\"card\" data-index=\"'+i+'\" tabindex=\"0\" role=\"button\" aria-label=\"Watch '+escapeAttr(x.name)+'\"><div class=\"thumb\">'+(/^https:\\/\\//i.test(x.image)?'<img src=\"'+escapeAttr(x.image)+'\" alt=\"\" loading=\"lazy\">':'')+'<span class=\"live\">● LIVE</span><span class=\"viewers\">◉ '+x.viewers.toLocaleString()+'</span>'+(x.hd?'<span class=\"hd\">HD</span>':'')+'</div><div class=\"info\"><h3>'+escapeHtml(x.name)+'</h3><p>'+escapeHtml(x.country||\"International creator\")+'</p><div class=\"info-foot\"><span class=\"tag\">'+escapeHtml(x.tags[0]||\"Public stream\")+'</span><span class=\"watch\">WATCH LIVE ↗</span></div></div></article>').join(\"\"):'<div class=\"empty\">No live creators match your search right now.</div>';grid.querySelectorAll(\".card\").forEach(card=>{const open=()=>openPlayer(Number(card.dataset.index));card.addEventListener(\"click\",open);card.addEventListener(\"keydown\",e=>{if(e.key===\"Enter\"||e.key===\" \"){e.preventDefault();open()}})})}\nfunction updateMetrics(){document.getElementById(\"liveCount\").textContent=items.length.toLocaleString();document.getElementById(\"viewerCount\").textContent=items.reduce((n,x)=>n+x.viewers,0).toLocaleString();document.getElementById(\"countryCount\").textContent=new Set(items.map(x=>x.country).filter(Boolean)).size.toLocaleString()}\nfunction playerUrl(model){const u=new URL(\"https://creative.septaent.com/widgets/Player\");u.searchParams.set(\"modelName\",model.username);u.searchParams.set(\"userId\",USER_ID);u.searchParams.set(\"strict\",\"1\");u.searchParams.set(\"autoplay\",\"all\");u.searchParams.set(\"volumeControl\",\"1\");u.searchParams.set(\"fullscreen\",\"1\");return u.toString()}\nfunction openPlayer(index){if(!visibleItems.length)return;selectedIndex=Math.max(0,Math.min(index,visibleItems.length-1));const m=visibleItems[selectedIndex];document.getElementById(\"playerName\").textContent=m.name;document.getElementById(\"playerMeta\").textContent=[m.country,...m.languages.slice(0,2)].filter(Boolean).join(\" · \")||\"Public live broadcast\";document.getElementById(\"playerViewers\").textContent=\"◉ \"+m.viewers.toLocaleString()+\" watching\";document.getElementById(\"playerPosition\").textContent=(selectedIndex+1)+\" / \"+visibleItems.length;const frame=document.getElementById(\"playerFrame\");frame.innerHTML=\"\";const iframe=document.createElement(\"iframe\");iframe.src=playerUrl(m);iframe.title=\"Live stream: \"+m.name;iframe.allow=\"autoplay; fullscreen; picture-in-picture\";iframe.allowFullscreen=true;iframe.referrerPolicy=\"strict-origin-when-cross-origin\";frame.appendChild(iframe);playerFrame=iframe;document.getElementById(\"playerOverlay\").classList.add(\"open\");document.body.style.overflow=\"hidden\"}\nfunction closePlayer(){document.getElementById(\"playerOverlay\").classList.remove(\"open\");document.getElementById(\"playerFrame\").innerHTML=\"\";playerFrame=null;document.body.style.overflow=\"\"}\nfunction stepPlayer(delta){if(!visibleItems.length)return;const next=(selectedIndex+delta+visibleItems.length)%visibleItems.length;openPlayer(next)}\nasync function loadLive(){try{const response=await fetch(\"/api/models\",{headers:{Accept:\"application/json\"},cache:\"no-store\"});if(!response.ok)throw new Error(\"HTTP \"+response.status);const payload=await response.json();const rows=Array.isArray(payload)?payload:(payload.models||payload.data||payload.results||[]);if(!Array.isArray(rows))throw new Error(\"Invalid API data\");items=rows.filter(isAllowed).map(normalize).filter(x=>x.username);render();updateMetrics();document.getElementById(\"updated\").textContent=\"Live data · refreshed just now\"}catch(error){document.getElementById(\"updated\").textContent=\"Connection issue · keeping last live results\";if(!items.length){grid.innerHTML='<div class=\"empty\">Live streams are temporarily unavailable. Please try again shortly.</div>'}}}\ndocument.getElementById(\"search\").addEventListener(\"input\",render);document.getElementById(\"prevBtn\").onclick=()=>stepPlayer(-1);document.getElementById(\"nextBtn\").onclick=()=>stepPlayer(1);document.getElementById(\"closePlayer\").onclick=closePlayer;document.getElementById(\"playerOverlay\").addEventListener(\"click\",e=>{if(e.target.id===\"playerOverlay\")closePlayer()});document.addEventListener(\"keydown\",e=>{if(e.key===\"Escape\")closePlayer();if(document.getElementById(\"playerOverlay\").classList.contains(\"open\")&&e.key===\"ArrowRight\")stepPlayer(1);if(document.getElementById(\"playerOverlay\").classList.contains(\"open\")&&e.key===\"ArrowLeft\")stepPlayer(-1)});\ndocument.getElementById(\"enter\").onclick=()=>{document.getElementById(\"age\").style.display=\"none\";sessionStorage.setItem(\"age-ok\",\"1\")};document.getElementById(\"leave\").onclick=()=>{document.querySelector(\".agebox\").innerHTML=\"<h2>Access unavailable</h2><p>This website is for adults aged 18 and over.</p>\"};if(sessionStorage.getItem(\"age-ok\"))document.getElementById(\"age\").style.display=\"none\";\nloadLive();setInterval(loadLive,30000);\n</script>\n</body></html>";

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
      ...extra
    }
  });
}

function isAllowedForViewer(model, request) {
  if (!model || String(model.status ?? "").trim().toLowerCase() !== "public") return false;
  const cf = request.cf || {};
  const country = String(cf.country || "").toLowerCase();
  const region = String(cf.regionCode || "").toLowerCase();
  const languageHeader = String(request.headers.get("Accept-Language") || "").toLowerCase();
  const geo = model.geobans || {};
  const blockedCountries = Array.isArray(geo.blockedCountries) ? geo.blockedCountries.map(x => String(x).toLowerCase()) : [];
  const blockedLanguages = Array.isArray(geo.blockedLanguages) ? geo.blockedLanguages.map(x => String(x).toLowerCase()) : [];
  const blockedRegions = geo.blockedRegions || {};
  if (country && blockedCountries.includes(country)) return false;
  if (country && region) {
    const regions = Array.isArray(blockedRegions[country]) ? blockedRegions[country].map(x => String(x).toLowerCase()) : [];
    if (regions.includes(region)) return false;
  }
  if (blockedLanguages.some(lang => new RegExp("(?:^|[,;\\s])" + lang.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&") + "(?:[-,;\\s]|$)", "i").test(languageHeader))) return false;
  return true;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/diagnostics") {
      if (!env.STRIPCASH_API_KEY || !env.STRIPCASH_USER_ID) {
        return json({ ok: false, apiKeyConfigured: !!env.STRIPCASH_API_KEY, userIdConfigured: !!env.STRIPCASH_USER_ID }, 500);
      }
      const upstream = new URL(API_URL);
      upstream.searchParams.set("userId", env.STRIPCASH_USER_ID);
      upstream.searchParams.set("tag", "girls");
      try {
        const response = await fetch(upstream.toString(), {
          headers: { "Authorization": "Bearer " + env.STRIPCASH_API_KEY, "Accept": "application/json" }
        });
        const body = await response.json().catch(() => null);
        const models = Array.isArray(body?.models) ? body.models : [];
        const statuses = {};
        for (const model of models) {
          const key = String(model?.status ?? "(missing)");
          statuses[key] = (statuses[key] || 0) + 1;
        }
        return json({
          ok: response.ok,
          upstreamStatus: response.status,
          payloadKeys: body && typeof body === "object" ? Object.keys(body) : [],
          modelsCount: models.length,
          statusCounts: statuses,
          publicCount: models.filter(m => String(m?.status ?? "").trim().toLowerCase() === "public").length,
          usernameCount: models.filter(m => !!(m?.username || m?.modelName || m?.name || m?.nickname || m?.id)).length,
          sampleFields: models[0] ? Object.keys(models[0]) : [],
          error: response.ok ? undefined : (body?.message || body?.error || "Upstream API error")
        });
      } catch {
        return json({ ok: false, error: "Could not reach Stripcash API" }, 502);
      }
    }
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HOME_HTML, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
    }
    if (url.pathname !== "/api/models") {
      if (env.ASSETS) return env.ASSETS.fetch(request);
      return new Response("Not found", { status: 404 });
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400"
      }});
    }
    if (request.method !== "GET") return json({ error: "Method not allowed" }, 405);
    if (!env.STRIPCASH_API_KEY) return json({ error: "Missing STRIPCASH_API_KEY Worker secret" }, 500);
    if (!env.STRIPCASH_USER_ID) return json({ error: "Missing STRIPCASH_USER_ID Worker variable" }, 500);

    // Cache for 25 seconds: Stripcash refreshes model data every 30 seconds
    // and its API rate limit is one request per 5 seconds.
    const cache = caches.default;
    const cacheKey = new Request(new URL("/_cache/stripcash-models", url.origin).toString(), { method: "GET" });
    const cached = await cache.match(cacheKey);
    if (cached) {
      const payload = await cached.json();
      payload.models = (payload.models || []).filter(m => isAllowedForViewer(m, request));
      return json(payload);
    }

    const upstream = new URL(API_URL);
    upstream.searchParams.set("userId", env.STRIPCASH_USER_ID);
    upstream.searchParams.set("tag", "girls");

    let response;
    try {
      response = await fetch(upstream.toString(), {
        headers: {
          "Authorization": "Bearer " + env.STRIPCASH_API_KEY,
          "Accept": "application/json"
        }
      });
    } catch {
      return json({ error: "Could not reach Stripcash API" }, 502);
    }
    if (!response.ok) {
      const detail = await response.text();
      return json({ error: "Stripcash API request failed", upstreamStatus: response.status, detail: detail.slice(0, 500) }, 502);
    }
    let payload;
    try { payload = await response.json(); }
    catch { return json({ error: "Stripcash returned invalid JSON" }, 502); }
    if (!payload || !Array.isArray(payload.models)) {
      return json({ error: "Unexpected Stripcash response: models array missing" }, 502);
    }

    const stored = new Response(JSON.stringify(payload), {
      headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=25" }
    });
    await cache.put(cacheKey, stored);
    payload.models = payload.models.filter(m => isAllowedForViewer(m, request));
    return json(payload);
  }
};
