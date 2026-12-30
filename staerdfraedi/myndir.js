/* Myndasafn fyrir veggspjöld og hugtakasafn.
   Notkun: MYNDIR.teikna({teg:"deiling", ...}) skilar HTML-streng. */
(function(){
  "use strict";

  /* ---------- Stílar fyrir myndirnar (settir inn einu sinni) ---------- */
  var CSS = [
    ".mynd{display:flex;justify-content:center;align-items:center;max-width:100%;overflow-x:auto}",
    ".mynd svg{display:block;max-width:100%;height:auto}",
    ".board{display:grid;grid-template-columns:auto 64px auto;grid-auto-rows:40px;justify-content:center;font-size:24px;font-weight:700;color:var(--ink);padding:10px 14px;background-color:#fff;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:20px 20px;border-radius:10px;font-variant-numeric:tabular-nums}",
    ".board .n{display:flex;justify-content:space-between;align-items:center;gap:6px;padding:0 10px 0 2px;min-width:110px}",
    ".board .d{display:flex;align-items:center;padding-left:6px;white-space:nowrap}",
    ".board .r{display:flex;justify-content:space-between;align-items:center;gap:6px;border-left:3px solid var(--ink);padding:0 4px 0 10px;min-width:110px}",
    ".board .u{border-bottom:2.5px solid currentColor}",
    ".board .uu{border-bottom:6px double currentColor}",
    ".board .hl{color:var(--acc-dark)}",
    ".board .ans{color:var(--acc)}",
    ".board .afg{font-size:16px}",
    ".upps{border-collapse:collapse;font-size:26px;font-weight:700;font-variant-numeric:tabular-nums;margin:0 auto}",
    ".upps td{width:15px;height:34px;padding:0;text-align:center;vertical-align:bottom}",
    ".upps td.k{width:6px;padding:0}",
    ".upps td.ux{width:auto;text-align:left;padding-left:8px;white-space:nowrap}",
    ".upps tr.minni td{height:18px;font-size:15px;color:var(--acc-dark);vertical-align:bottom}",
    ".upps tr.lina td.c{border-top:2.5px solid var(--ink)}",
    ".upps .nytt{color:var(--acc-dark)}",
    ".lodrett{border-collapse:collapse;font-size:27px;font-weight:700;font-variant-numeric:tabular-nums;margin:0 auto}",
    ".lodrett td{width:17px;height:36px;padding:0;text-align:center;vertical-align:middle}",
    ".lodrett td.b{width:6px}",
    ".lodrett td.f{width:30px;text-align:left}",
    ".lodrett tr.g td{height:20px;font-size:15px;color:var(--acc-dark);vertical-align:bottom;white-space:nowrap}",
    ".lodrett tr.sv td{border-top:2.5px solid var(--ink);border-bottom:5px double var(--ink)}",
    ".lodrett .lan{position:relative}",
    ".lodrett .lan::after{content:'';position:absolute;left:0;right:0;top:50%;height:2.5px;background:var(--acc);transform:rotate(-28deg)}",
    ".lodrett .vid{color:var(--acc)}",
    ".lodrett .merkt{background:var(--acc-bg);color:var(--acc-dark)}",
    ".treiknir{border-collapse:collapse;font-size:17px;margin:0 auto;background:#fff}",
    ".treiknir th{background:#EDF6EE;font-weight:400;border:1.5px solid #59647A;padding:3px 9px;min-width:26px;text-align:center}",
    ".treiknir td{border:1.5px solid #59647A;padding:3px 9px;min-width:58px;height:28px;white-space:nowrap}",
    ".treiknir td.t{text-align:right;font-variant-numeric:tabular-nums}",
    ".treiknir td.m{text-align:center}",
    ".treiknir td.on{background:var(--acc-bg);color:var(--acc-dark);font-weight:700;outline:2.5px solid var(--acc);outline-offset:-2px}",
    ".treiknir td.ljos{background:#FDF3D0}",
    ".treiknir th.on{background:var(--acc);color:#fff;font-weight:700}",
    ".jofnur{display:flex;flex-direction:column;gap:6px;align-items:flex-start;margin:0 auto;width:max-content;max-width:100%}",
    ".jofnur .j{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap}",
    ".jofnur .e{font-size:24px;font-weight:700;white-space:nowrap}",
    ".jofnur .e .t{color:var(--muted)}",
    ".jofnur mark{background:var(--acc-bg);color:var(--acc-dark);border-radius:6px;padding:0 4px}",
    ".jofnur .a{font-size:15px;color:var(--muted)}",
    ".mtafla{border-collapse:collapse;font-size:19px;margin:0 auto}",
    ".mtafla th{font-size:14px;color:var(--muted);text-align:left;padding:6px 12px;border-bottom:2px solid var(--line)}",
    ".mtafla td{white-space:nowrap;padding:6px 12px;border-bottom:1px solid var(--line);font-weight:700}",
    ".mtafla td.q{color:var(--acc)}",
    ".mtafla tr.hl td{background:var(--acc-bg);color:var(--acc-dark)}",
    ".saeti{border-collapse:collapse;margin:0 auto}",
    ".saeti td{font-size:34px;font-weight:700;text-align:center;min-width:44px;padding:0 4px;border-bottom:2px solid var(--line)}",
    ".saeti th{font-size:12px;font-weight:400;color:var(--muted);vertical-align:top;padding:4px 3px;line-height:1.2}",
    ".saeti .k{min-width:10px;padding:0}",
    ".saeti .on{color:var(--acc-dark);background:var(--acc-bg)}",
    ".ausa{display:inline-grid;font-size:30px;line-height:1.3;grid-auto-rows:1.3em;font-weight:400;font-variant-numeric:tabular-nums;padding:4px 6px 4px 34px}",
    ".ausa .h{position:relative;display:flex;align-items:center;justify-content:center;white-space:nowrap}",
    ".ausa .dm{justify-content:flex-end;padding-right:.35ch;border-right:3px solid var(--ink);color:var(--acc-dark);font-weight:700}",
    ".ausa .st{border-top:3px solid var(--ink)}",
    ".ausa .sv{color:var(--acc-dark);font-weight:700}",
    ".ausa .strik{border-bottom:2px solid var(--ink)}",
    ".ausa .minus::before{content:'−';position:absolute;right:100%;margin-right:.08ch;color:#2E9E5B;font-weight:700}",
    ".ausa .dauft{color:transparent}",
    ".ausa .or{color:#2E9E5B;font-size:.7em;font-weight:700}",
    ".ausa .nytt{background:var(--acc-bg);color:var(--acc-dark);font-weight:700;border-radius:4px}",
    ".tsp{display:flex;flex-direction:column;gap:8px;width:100%;max-width:570px;margin:0 auto;padding:5px}",
    ".tsp .h{font-size:16px;color:var(--muted);text-align:center}",
    ".tsp .rod{display:flex;gap:6px;justify-content:center}",
    ".tsp .sp{flex:0 1 62px;min-width:0;height:54px;display:flex;align-items:center;justify-content:center;font:inherit;font-size:23px;font-weight:700;font-variant-numeric:tabular-nums;color:var(--ink);background:#fff;border:2px solid #8A93A6;border-radius:10px;padding:0}",
    ".tsp button.sp{cursor:pointer;border-color:var(--ink);box-shadow:0 2px 0 var(--ink)}",
    ".tsp button.sp:hover{background:var(--acc-bg);border-color:var(--acc);box-shadow:0 2px 0 var(--acc)}",
    ".tsp .autt{border:2px dashed #B8BECB;background:none}",
    ".tsp .strik{color:#5B6478;border-color:var(--line);background:var(--soft)}",
    ".tsp .merkt{color:var(--acc-dark);background:var(--acc-bg);border-color:var(--acc)}",
    ".tsp .rangt,.tsp button.rangt:hover{color:#8A1C1C;background:#FDECEC;border-color:#B42318;box-shadow:none;animation:tsp-hrista .35s ease}",
    ".tsp .hlid{display:grid;gap:6px;width:100%;margin:0 auto;font-size:15px;font-weight:700;text-align:center;color:var(--muted)}",
    ".tsp .hlid span{border-top:3px solid #B8BECB;padding-top:3px;white-space:nowrap}",
    ".tsp .hlid .m{border-color:var(--acc);color:var(--acc-dark);overflow:visible;display:flex;justify-content:center}",
    "@keyframes tsp-hrista{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}",
    "@media (prefers-reduced-motion:reduce){ .tsp .rangt{animation:none} }",
    "@media (max-width:600px){ .tsp .rod,.tsp .hlid{gap:4px} .tsp .sp{height:46px;font-size:19px;border-radius:8px} .tsp.long .sp{font-size:15px} }",
    ".frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;margin:0 2px;font-size:.85em}",
    ".frac span:first-child{border-bottom:2px solid currentColor;padding:0 3px 2px}",
    ".frac span:last-child{padding:2px 3px 0}"
  ].join("\n");
  if(typeof document !== "undefined" && !document.getElementById("myndir-css")){
    var st = document.createElement("style"); st.id = "myndir-css"; st.textContent = CSS; document.head.appendChild(st);
  }

  /* ---------- Hjálparföll ---------- */
  var NB = " "; var EKKIBIL = "\u2060";
  function thus(s){
    return String(s).replace(/\d+(?:,\d+)?/g, function(m){
      var p = m.split(","); if(p[0].length >= 4) p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, NB);
      return p.join(",");
    });
  }
  function talaStr(v, dec){ var t = (dec ? v.toFixed(dec) : String(v)).replace(".", ","); if(dec) t = t.replace(/,?0+$/, ""); return thus(t); }
  function fmt(s){
    return String(s).replace(/(\d) (?=\d{3}(?!\d))/g, "$1" + NB).replace(/([\d)]°?) : ([\d(])/g, "$1" + NB + ":" + NB + "$2")
      .replace(/(\d) (?=(?:km\/klst\.|m\/sek\.|mm|cm|dm|km|m|klst\.|mín\.|sek\.|kr\.|kg|g)[²³]?(?![A-Za-zÀ-ÿ]))/g, "$1" + NB)
      /* margfeldi eins og 22 · 12 brotnar ekki á milli lína */
      .replace(/([\d)]°?) · (?=[\d(])/g, "$1" + NB + "·" + NB)
      .replace(/(∠[A-Z]) = (?=[\d∠])/g, "$1" + NB + "=" + NB)
      /* hnit, t.d. (−2, 3), og orð eins og y-ásinn og x-in brotna ekki á milli lína */
      .replace(/\((−?\d+), (?=−?\d+\))/g, "($1," + NB).replace(/(^|[^A-Za-zÀ-ÿ])([xy]|_x_)-(?=[a-záðéíóúýþæö])/g, "$1$2-" + EKKIBIL)
      .replace(/(\d+)(\{[^{}\/]+\/[^{}\/]+\})/g, "<span style=\"white-space:nowrap\">$1$2</span>")
      .replace(/\{([^{}\/]+)\/([^{}\/]+)\}/g, "<span class=\"frac\"><span>$1</span><span>$2</span></span>")
      .replace(/_([A-Za-z])_/g, "<i>$1</i>");
  }
  function MYNDIR_FMT(t){ return String(t).replace(/(\d) (?=\d{3}(?!\d))/g, "$1" + NB); }
  var F = "font-family:Andika,sans-serif;";
  function txt(x, y, t, o){
    o = o || {};
    var halo = o.halo ? "paint-order:stroke;stroke:#fff;stroke-width:5px;stroke-linejoin:round;" : "";
    t = String(t).replace(/_([A-Za-z])_/g, "<tspan style=\"font-style:italic\">$1</tspan>");
    return "<text x=\"" + x.toFixed(1) + "\" y=\"" + y.toFixed(1) + "\" text-anchor=\"" + (o.a || "middle") + "\" dominant-baseline=\"middle\" style=\"" + F + halo + "font-size:" + (o.s || 16) + "px;font-weight:" + (o.w || 700) + ";fill:" + (o.c || "var(--ink)") + "\">" + t + "</text>";
  }
  function L(p, q, st){ return "<line x1=\"" + p[0].toFixed(1) + "\" y1=\"" + p[1].toFixed(1) + "\" x2=\"" + q[0].toFixed(1) + "\" y2=\"" + q[1].toFixed(1) + "\" style=\"" + (st || "stroke:var(--ink);stroke-width:2.5;stroke-linecap:round") + "\"/>"; }
  function P(c, r, d){ var t = d * Math.PI / 180; return [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)]; }
  function boga(c, r, a1, a2, st){
    var s = P(c, r, a1), e = P(c, r, a2), big = Math.abs(a2 - a1) > 180 ? 1 : 0;
    return "<path d=\"M" + s[0].toFixed(1) + " " + s[1].toFixed(1) + " A" + r + " " + r + " 0 " + big + " 0 " + e[0].toFixed(1) + " " + e[1].toFixed(1) + "\" fill=\"none\" style=\"" + st + "\"/>";
  }
  function geiri(c, r, a1, a2, st){
    var s = P(c, r, a1), e = P(c, r, a2), big = (a2 - a1) > 180 ? 1 : 0;
    return "<path d=\"M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + s[0].toFixed(1) + " " + s[1].toFixed(1) + " A" + r + " " + r + " 0 " + big + " 0 " + e[0].toFixed(1) + " " + e[1].toFixed(1) + " Z\" style=\"" + st + "\"/>";
  }
  function svg(w, h, lab, inner){ return "<svg viewBox=\"0 0 " + w + " " + h + "\" width=\"" + w + "\" role=\"img\" aria-label=\"" + lab + "\">" + inner + "</svg>"; }
  function poly(pts, st){ return "<polygon points=\"" + pts.map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + "\" style=\"" + st + "\"/>"; }
  function dot(p, r, c){ return "<circle cx=\"" + p[0].toFixed(1) + "\" cy=\"" + p[1].toFixed(1) + "\" r=\"" + (r || 4) + "\" style=\"fill:" + (c || "var(--ink)") + "\"/>"; }
  function norm2(v){ var l = Math.sqrt(v[0]*v[0] + v[1]*v[1]); return [v[0]/l, v[1]/l]; }
  function mid(pts){ var c = [0, 0]; pts.forEach(function(p){ c[0] += p[0]/pts.length; c[1] += p[1]/pts.length; }); return c; }
  function utfra(v, m, d){ var u = norm2([v[0]-m[0], v[1]-m[1]]); return [v[0] + u[0]*d, v[1] + u[1]*d]; }
  var ACC = "stroke:var(--acc);stroke-width:3;stroke-linecap:round";
  var BOGI = "#7C8DB5";
  var FYLL = "fill:#EEF1F7;stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round";
  var LITIR = ["#F6C3A3","#BFE3F5","#FCEFB4","#D7EFD9","#F3D9F0"];

  function rettHorn(v, a, b, sz){
    var ua = norm2([a[0]-v[0], a[1]-v[1]]), ub = norm2([b[0]-v[0], b[1]-v[1]]);
    var p1 = [v[0] + ua[0]*sz, v[1] + ua[1]*sz], p3 = [v[0] + ub[0]*sz, v[1] + ub[1]*sz], p2 = [p1[0] + ub[0]*sz, p1[1] + ub[1]*sz];
    return "<path d=\"M" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1) + " L" + p3[0].toFixed(1) + " " + p3[1].toFixed(1) + "\" fill=\"none\" style=\"stroke:var(--ink);stroke-width:2\"/>";
  }
  function hornBogi(v, a, b, r, lit, fylla){
    var u1 = norm2([a[0]-v[0], a[1]-v[1]]), u2 = norm2([b[0]-v[0], b[1]-v[1]]);
    var p1 = [v[0] + u1[0]*r, v[1] + u1[1]*r], p2 = [v[0] + u2[0]*r, v[1] + u2[1]*r];
    var sweep = (u1[0]*u2[1] - u1[1]*u2[0]) > 0 ? 1 : 0;
    var d = "M" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " A" + r + " " + r + " 0 0 " + sweep + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
    if(fylla) return "<path d=\"M" + v[0].toFixed(1) + " " + v[1].toFixed(1) + " L" + d.slice(1) + " Z\" style=\"fill:" + fylla + ";stroke:none\"/>";
    return "<path d=\"" + d + "\" fill=\"none\" style=\"stroke:" + (lit || BOGI) + ";stroke-width:2.2\"/>";
  }
  function hornStaerd(v, a, b){
    var u1 = norm2([a[0]-v[0], a[1]-v[1]]), u2 = norm2([b[0]-v[0], b[1]-v[1]]);
    return Math.acos(Math.max(-1, Math.min(1, u1[0]*u2[0] + u1[1]*u2[1])));
  }
  function strikMerki(p, q, teg, n){
    var dx = q[0] - p[0], dy = q[1] - p[1], len = Math.sqrt(dx*dx + dy*dy), u = [dx/len, dy/len], nn = [-u[1], u[0]];
    var m = [(p[0] + q[0])/2, (p[1] + q[1])/2], s = "";
    for(var k = 0; k < n; k++){
      var o = (k - (n - 1)/2) * 8, c = [m[0] + u[0]*o, m[1] + u[1]*o];
      if(teg === "samsida") s += "<path d=\"M" + (c[0] - u[0]*6 + nn[0]*6).toFixed(1) + " " + (c[1] - u[1]*6 + nn[1]*6).toFixed(1) + " L" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + (c[0] - u[0]*6 - nn[0]*6).toFixed(1) + " " + (c[1] - u[1]*6 - nn[1]*6).toFixed(1) + "\" fill=\"none\" style=\"stroke:var(--acc-dark);stroke-width:2.5\"/>";
      else s += L([c[0] + nn[0]*8, c[1] + nn[1]*8], [c[0] - nn[0]*8, c[1] - nn[1]*8], "stroke:var(--acc-dark);stroke-width:2.5");
    }
    return s;
  }

  /* ---------- Marghyrningur (skjáhnit) ---------- */
  function marghyrningur(pts, o){
    o = o || {};
    var n = pts.length, cen = mid(pts), s = "", merkt = o.merkt || "";
    s += poly(pts, o.fylla ? "fill:" + o.fylla + ";stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round" : FYLL);
    (o.litHorn || []).forEach(function(lh){ s += hornBogi(pts[lh[0]], pts[(lh[0]+n-1)%n], pts[(lh[0]+1)%n], lh[2] || 26, null, lh[1]); });
    if(o.hornalina) s += L(pts[o.hornalina[0]], pts[o.hornalina[1]], "stroke:var(--acc);stroke-width:2.5;stroke-dasharray:8 5");
    (o.samsida || []).forEach(function(e){ s += strikMerki(pts[e[0]], pts[(e[0]+1)%n], "samsida", e[1]); });
    (o.jafnar || []).forEach(function(e){ s += strikMerki(pts[e[0]], pts[(e[0]+1)%n], "jafn", e[1] || 1); });
    (o.rett || []).forEach(function(i){ s += rettHorn(pts[i], pts[(i+1)%n], pts[(i+n-1)%n], o.rettSz || 15); });
    var hornL = o.horn || {};
    Object.keys(hornL).forEach(function(k){
      var i = Number(k), lab = hornL[k];
      if(!lab || (o.rett || []).indexOf(i) !== -1) return;
      var on = lab === "?" || merkt.indexOf("a" + i) !== -1;
      var a = pts[(i+n-1)%n], b = pts[(i+1)%n], th = hornStaerd(pts[i], a, b);
      s += hornBogi(pts[i], a, b, 20, on ? "var(--acc)" : BOGI);
      var u1 = norm2([a[0]-pts[i][0], a[1]-pts[i][1]]), u2 = norm2([b[0]-pts[i][0], b[1]-pts[i][1]]), bi = norm2([u1[0]+u2[0], u1[1]+u2[1]]);
      var d = Math.max(38, Math.min(66, 20 / Math.sin(th/2))) + (String(lab).length > 4 ? 8 : 0);   /* 62,5° þarf meira pláss en 62° */
      s += txt(pts[i][0] + bi[0]*d, pts[i][1] + bi[1]*d, lab, {s:15, c: on ? "var(--acc-dark)" : "var(--ink)"});
    });
    var hl = o.hlidar || {};
    Object.keys(hl).forEach(function(k){
      var i = Number(k), p = pts[i], q = pts[(i+1)%n], lab = hl[k];
      var m = [(p[0]+q[0])/2, (p[1]+q[1])/2], u = norm2([q[0]-p[0], q[1]-p[1]]), nn = [-u[1], u[0]];
      if((m[0]-cen[0])*nn[0] + (m[1]-cen[1])*nn[1] < 0) nn = [-nn[0], -nn[1]];
      var d = 13 + Math.abs(nn[0]) * String(lab).length * 4.2;
      var on = lab === "?" || merkt.indexOf("h" + i) !== -1;
      if(on) s += L(p, q, "stroke:var(--acc);stroke-width:4;stroke-linecap:round");
      s += txt(m[0] + nn[0]*d, m[1] + nn[1]*d, lab, {s:15, c: on ? "var(--acc-dark)" : "var(--ink)"});
    });
    (o.nofn || []).forEach(function(nm, i){ var p = utfra(pts[i], cen, 18); s += txt(p[0], p[1], nm, {s:16}); });
    if(o.titill) s += txt(cen[0], cen[1], o.titill, {s:20, c:"var(--acc-dark)"});
    return s;
  }
  /* Þríhyrningur út frá hornunum við grunnlínuna, fellt inn í kassa w × h */
  function thriPunktar(A, B, w, h, pad){
    var a = A * Math.PI/180, b = B * Math.PI/180, d = Math.sin(b) / Math.sin(a + b);
    var raw = [[0, 0], [1, 0], [d*Math.cos(a), d*Math.sin(a)]];
    var minx = Math.min(0, raw[2][0]), maxx = Math.max(1, raw[2][0]), maxy = raw[2][1];
    var sc = Math.min((w - 2*pad)/(maxx - minx), (h - 2*pad)/maxy);
    var ox = pad + ((w - 2*pad) - (maxx - minx)*sc)/2, oy = h - pad - ((h - 2*pad) - maxy*sc)/2;
    return raw.map(function(p){ return [ox + (p[0] - minx)*sc, oy - p[1]*sc]; });
  }

  /* ================= MYNDIR ================= */
  var M = {};

  /* Deiling með Stikuaðferð: sama uppsetning og í aðferðinni */
  M.deiling = function(m){
    var dec = (String(m.tala).split(",")[1] || "").length, sc = Math.pow(10, dec);
    var rem = Math.round(parseFloat(String(m.tala).replace(",", ".")) * sc);
    var n = m.skref.length, syn = (m.syna === undefined) ? n : m.syna, sum = 0;
    function f(v){ return talaStr(v / sc, dec); }
    function N(t, cls){ var neg = t && t.charAt(0) === "−"; return "<div class=\"n " + (cls || "") + "\"><span>" + (neg ? "−" : "") + "</span><span>" + (neg ? t.slice(2) : (t || "")) + "</span></div>"; }
    function D(t){ return "<div class=\"d\">" + (t || "") + "</div>"; }
    function R(sign, t, cls){ return "<div class=\"r " + (cls || "") + "\"><span>" + (sign || "") + "</span><span>" + (t || "") + "</span></div>"; }
    function hluti(i){ return i < syn ? R(n > 1 && i === n - 1 ? "+" : "", talaStr(m.skref[i], 2), "hl") : R(); }
    var h = "<div class=\"board\">" + N(thus(m.tala)) + D(":" + NB + m.deilir) + hluti(0);
    for(var i = 0; i < Math.min(syn, n); i++){
      var p = Math.round(m.deilir * m.skref[i] * sc);
      rem -= p; sum += m.skref[i];
      var last = (i === n - 1);
      h += N("− " + f(p), "u") + D() + (last ? R("=", talaStr(Math.round(sum * 100) / 100, 2), "uu ans") : R());
      var afg = last && rem > 0;
      h += N(f(rem), afg ? "hl" : "") + D(afg ? "<span class=\"hl afg\">afg.</span>" : "") + (last ? R() : hluti(i + 1));
    }
    return h + "</div>";
  };

  /* Uppsetning margföldunar: raðir hægrijafnaðar undir fyrri þættinum */
  M.uppsetning = function(m){
    var radir = [m.thattur].concat(m.linur || []).concat(m.svar ? [m.svar] : []);
    var W = Math.max.apply(null, radir.map(function(r){ return r.length; }));
    function rod(str, cls, x, nytt){
      var h = "<tr" + (cls ? " class=\"" + cls + "\"" : "") + ">";
      for(var c = 0; c < W; c++){
        var k = c - (W - str.length), ch = k >= 0 ? str.charAt(k) : "";
        h += "<td class=\"c" + (ch === "," ? " k" : "") + (nytt && ch ? " nytt" : "") + "\">" + ch + "</td>";
      }
      return h + "<td class=\"ux\">" + (x || "") + "</td></tr>";
    }
    var h = "<table class=\"upps\" aria-label=\"Uppsetning\">";
    (m.minni || []).forEach(function(mr){
      var str = ""; for(var c = 0; c < m.thattur.length; c++) str += " ";
      var arr = str.split("");
      Object.keys(mr).forEach(function(k){ arr[m.thattur.length - 1 - Number(k)] = mr[k]; });
      h += rod(arr.join("").replace(/ /g, " "), "minni");
    });
    h += rod(m.thattur, "", "· " + m.sinnum);
    (m.linur || []).forEach(function(l, i){ h += rod(l, "", "", m.nytt === i); });
    if(m.svar) h += rod(m.svar, "lina", "", m.nytt === "svar");
    return h.replace(/<td class="c"> <\/td>/g, "<td class=\"c\"></td>") + "</table>";
  };

  /* Tómt rúðunet (flatarmálslíkan) */
  M.rudunet = function(m){
    var cw = m.a.map(function(v, i){ return m.a.length > 2 ? (i === 0 ? 150 : 100) : (i === 0 ? 190 : 120); }), rh = m.b.map(function(v, i){ return i === 0 ? 92 : 64; });
    var x0 = 60, y0 = 16, s = "", W = x0 + cw.reduce(function(a, b){ return a + b; }, 0) + 16, H = y0 + rh.reduce(function(a, b){ return a + b; }, 0) + 40;
    var y = y0;
    m.b.forEach(function(bv, r){
      var x = x0;
      m.a.forEach(function(av, c){
        var on = m.merkt && m.merkt[0] === c && m.merkt[1] === r;
        s += "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + cw[c] + "\" height=\"" + rh[r] + "\" style=\"fill:" + (on ? "var(--acc-bg)" : LITIR[(r*2 + c) % 4]) + ";stroke:var(--ink);stroke-width:2\"/>";
        s += txt(x + cw[c]/2, y + rh[r]/2 - 11, talaStr(av, 2) + " · " + talaStr(bv, 2), {s:15, w:400});
        s += txt(x + cw[c]/2, y + rh[r]/2 + 12, talaStr(Math.round(av * bv * 100) / 100, 2), {s:18, c: on ? "var(--acc-dark)" : "var(--ink)"});
        if(r === m.b.length - 1) s += txt(x + cw[c]/2, y + rh[r] + 20, talaStr(av, 2), {s:17, c:"var(--muted)"});
        x += cw[c];
      });
      s += txt(x0 - 26, y + rh[r]/2, talaStr(bv, 2), {s:17, c:"var(--muted)"});
      y += rh[r];
    });
    return svg(W, H, "Rúðunet", s);
  };

  /* Hopp á talnalínu */
  M.hopp = function(m){
    var Lx = 24, Rx = 396, Y = 92, s = "", id = "hp" + Math.floor(Math.random()*1e6), bil = m.bil || 3;
    function x(v){ return Lx + v / m.max * (Rx - Lx); }
    s += "<defs><marker id=\"" + id + "\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M1 1L9 5L1 9z\" style=\"fill:var(--acc)\"/></marker></defs>";
    s += L([Lx - 8, Y], [Rx + 8, Y], "stroke:var(--ink);stroke-width:2");
    for(var v = 0; v <= m.max; v++){ var st = v % bil === 0; s += L([x(v), Y - (st ? 7 : 4)], [x(v), Y + (st ? 7 : 4)], "stroke:var(--ink);stroke-width:" + (st ? 2 : 1.2)); if(st) s += txt(x(v), Y + 24, v, {s:16, w:400, c:"var(--muted)"}); }
    for(var i = 0; i < m.fjoldi; i++){
      var a = x(i * m.skref), b = x((i + 1) * m.skref), mm = (a + b)/2;
      s += "<path d=\"M" + a.toFixed(1) + " " + (Y - 8) + " Q" + mm.toFixed(1) + " " + (Y - 58) + " " + (b - 2).toFixed(1) + " " + (Y - 9) + "\" fill=\"none\" style=\"stroke:var(--acc);stroke-width:2.5\" marker-end=\"url(#" + id + ")\"/>";
      if(i === 0) s += txt(mm, Y - 46, "+" + talaStr(m.skref, 2), {s:16, c:"var(--acc-dark)"});
    }
    var end = m.skref * m.fjoldi;
    s += dot([x(end), Y], 6, "var(--acc)") + txt(x(end), Y + 46, talaStr(end, 2), {s:20, c:"var(--acc-dark)"});
    return svg(420, 150, "Hopp á talnalínu", s);
  };

  /* Flatarmál: heil tafla skipt í 10 × 10 litla reiti */
  M.flatarmal = function(m){
    var x0 = 60, y0 = 14, S = 220, c = S/10, s = "";
    s += "<rect x=\"" + x0 + "\" y=\"" + y0 + "\" width=\"" + S + "\" height=\"" + S + "\" style=\"fill:#fff;stroke:var(--ink);stroke-width:2\"/>";
    s += "<rect x=\"" + x0 + "\" y=\"" + (y0 + S - m.b*c) + "\" width=\"" + (m.a*c) + "\" height=\"" + (m.b*c) + "\" style=\"fill:var(--acc-bg);stroke:var(--acc);stroke-width:2.5\"/>";
    for(var k = 1; k < 10; k++){ s += L([x0 + k*c, y0], [x0 + k*c, y0 + S], "stroke:#C9CEDA;stroke-width:1") + L([x0, y0 + k*c], [x0 + S, y0 + k*c], "stroke:#C9CEDA;stroke-width:1"); }
    s += txt(x0 + m.a*c/2, y0 + S + 18, "0," + m.a, {s:16, c:"var(--acc-dark)"}) + txt(x0 - 26, y0 + S - m.b*c/2, "0," + m.b, {s:16, c:"var(--acc-dark)"});
    s += txt(x0 + S/2, y0 + S + 40, "Heil tafla = 1. Hver lítill reitur er 0,01.", {s:14, w:400, c:"var(--muted)"});
    return svg(320, 290, "Flatarmál", s);
  };

  /* Jöfnur / skref; [texti] er merktur */
  M.jofnur = function(m){
    var h = "<div class=\"jofnur\">";
    m.linur.forEach(function(l, i){
      var e = fmt(l.s).replace(/\[/g, "<mark>").replace(/\]/g, "</mark>");
      var pre = i > 0 && m.orvar ? "<span class=\"t\">→ </span>" : (i > 0 && m.jafnt ? "<span class=\"t\">= </span>" : "");
      h += "<div class=\"j\"><span class=\"e\">" + pre + e + "</span>" + (l.a ? "<span class=\"a\">" + fmt(l.a) + "</span>" : "") + "</div>";
    });
    return h + "</div>";
  };

  /* Tafla */
  M.tafla = function(m){
    var h = "<table class=\"mtafla\"><tr>" + m.haus.map(function(x){ return "<th>" + fmt(x) + "</th>"; }).join("") + "</tr>";
    m.radir.forEach(function(r, i){
      h += "<tr" + (i === m.hl ? " class=\"hl\"" : "") + ">" + r.map(function(x){ return "<td" + (x === "?" ? " class=\"q\"" : "") + ">" + fmt(x) + "</td>"; }).join("") + "</tr>";
    });
    return h + "</table>";
  };

  /* Þríhyrningur út frá hornum */
  M.thri = function(m){
    var w = m.w || 360, h = m.h || 220, pts = thriPunktar(m.A, m.B, w, h, m.pad || 44), nofn = m.nofn || ["A","B","C"];
    var hornL = {}, merki = m.merki || {};
    nofn.forEach(function(nm, i){ if(merki[nm]) hornL[i] = merki[nm]; });
    var rett = m.rett ? [nofn.indexOf(m.rett)] : [];
    var merkt = (m.merkt || "").split("").map(function(c){ return "a" + nofn.indexOf(c); }).join(" ");
    return svg(w, h, "Þríhyrningur", marghyrningur(pts, {nofn:nofn, horn:hornL, rett:rett, jafnar:(m.jafnar || []).map(function(i){ return [i, 1]; }), merkt:merkt, litHorn:m.litHorn, fylla:m.fylla}));
  };

  /* Marghyrningur í skjáhnitum */
  M.form = function(m){ return svg(m.w, m.h, m.lab || "Form", marghyrningur(m.pts, m)); };

  /* Horn */
  M.horn = function(m){
    var V = [m.horn > 100 ? 120 : 40, 110], s = "", w = 240, h = 130;
    s += L(V, P(V, 150, 0)) + L(V, P(V, 120, m.horn));
    if(m.horn === 90) s += rettHorn(V, P(V, 10, 0), P(V, 10, 90), 16);
    else s += boga(V, 30, 0, m.horn, "stroke:var(--acc);stroke-width:2.5");
    if(m.merki){ var p = P(V, 54, m.horn/2); s += txt(p[0], p[1], m.merki, {s:15, c:"var(--acc-dark)"}); }
    return svg(w, h, "Horn", s + dot(V, 3.5));
  };

  /* Grannhorn */
  M.grannhorn = function(m){
    var V = [130, 110], s = "";
    s += L([14, V[1]], [246, V[1]]) + L(V, P(V, 100, m.t));
    s += boga(V, 28, 0, m.t, "stroke:var(--acc);stroke-width:2.5") + boga(V, 40, m.t, 180, "stroke:" + BOGI + ";stroke-width:2.5");
    var a = P(V, 64, m.t/2), b = P(V, 64, (m.t + 180)/2);
    s += txt(a[0], a[1], m.t + "°", {s:15, c:"var(--acc-dark)", halo:true}) + txt(b[0], b[1], (180 - m.t) + "°", {s:15, halo:true});
    return svg(260, 130, "Grannhorn", s + dot(V, 3.5));
  };

  /* Topphorn */
  M.topphorn = function(m){
    var C = [130, 90], s = "", t = m.t;
    s += L(P(C, 120, 0), P(C, 120, 180)) + L(P(C, 100, t), P(C, 100, t + 180));
    s += boga(C, 26, 0, t, "stroke:var(--acc);stroke-width:2.5") + boga(C, 26, 180, 180 + t, "stroke:var(--acc);stroke-width:2.5");
    s += boga(C, 34, t, 180, "stroke:" + BOGI + ";stroke-width:2.5") + boga(C, 34, 180 + t, 360, "stroke:" + BOGI + ";stroke-width:2.5");
    var lab = m.merki || ["a","b","c","d"], sv = [[0, t], [t, 180], [180, 180 + t], [180 + t, 360]];
    sv.forEach(function(v, i){ var p = P(C, 58, (v[0] + v[1])/2); s += txt(p[0], p[1], lab[i], {s:15, c: i % 2 ? "var(--ink)" : "var(--acc-dark)", halo:true}); });
    return svg(260, 180, "Topphorn", s);
  };

  /* Horn við beint strik (gerd:"strik") eða þar sem tvö strik skerast (gerd:"skurdur").
     horn: stærð hornanna í röð, talið rangsælis · merki: textinn við hvert horn · merkt: sæti hornanna sem spurt er um · snua: halli myndarinnar í gráðum */
  M.hornin = function(m){
    var C = [0, 0], a = m.snua || 0, s = "", R = 130, yst = [P(C, R, a), P(C, R, a + 180)], merkt = m.merkt || [];
    s += L(yst[0], yst[1]);
    if(m.gerd === "skurdur"){ yst.push(P(C, R, a + m.horn[0]), P(C, R, a + 180 + m.horn[0])); s += L(yst[2], yst[3]); }
    var horf = a;
    m.horn.forEach(function(h, i){
      var on = merkt.indexOf(i) !== -1, r = i % 2 ? 36 : 28, mid2 = horf + h / 2, d = Math.max(56, Math.min(84, 19 / Math.sin(h * Math.PI / 360)));
      if(m.gerd !== "skurdur" && i > 0){ var e = P(C, R - 8, horf); yst.push(e); s += L(C, e); }
      if(h === 90 && !on) s += rettHorn(C, P(C, 10, horf), P(C, 10, horf + 90), 18);
      else s += boga(C, r, horf, horf + h, "stroke:" + (on ? "var(--acc)" : BOGI) + ";stroke-width:2.5");
      if(m.merki[i]){ var p = P(C, h === 90 && !on ? 46 : d, mid2); s += txt(p[0], p[1], m.merki[i], {s:18, c:on ? "var(--acc-dark)" : "var(--ink)", halo:true}); }
      horf += h;
    });
    s += dot(C, 3.5);
    var x0 = Math.min.apply(null, yst.map(function(p){ return p[0]; })) - 8, x1 = Math.max.apply(null, yst.map(function(p){ return p[0]; })) + 8,
        y0 = Math.min.apply(null, yst.map(function(p){ return p[1]; })) - 8, y1 = Math.max(26, Math.max.apply(null, yst.map(function(p){ return p[1]; }))) + 8;
    var w = Math.round(x1 - x0), h = Math.round(y1 - y0);
    return "<svg viewBox=\"" + Math.round(x0) + " " + Math.round(y0) + " " + w + " " + h + "\" width=\"" + w + "\" role=\"img\" aria-label=\"" + (m.gerd === "skurdur" ? "Tvö strik sem skerast" : "Horn við beint strik") + "\">" + s + "</svg>";
  };

  /* Hornrétt og samsíða */
  M.hornrett = function(){
    var C = [130, 90], s = L([20, 90], [240, 90]) + L([130, 10], [130, 170]);
    return svg(260, 180, "Hornréttar línur", s + rettHorn(C, [160, 90], [130, 60], 16));
  };
  M.samsida = function(){
    var s = L([20, 60], [240, 40]) + L([20, 130], [240, 110]);
    s += strikMerki([20, 60], [240, 40], "samsida", 1) + strikMerki([20, 130], [240, 110], "samsida", 1);
    return svg(260, 170, "Samsíða línur", s);
  };

  /* Réttsælis og rangsælis */
  M.att = function(){
    var s = "", id = "at" + Math.floor(Math.random()*1e6);
    s += "<defs><marker id=\"" + id + "\" viewBox=\"0 0 10 10\" refX=\"7\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M1 1L9 5L1 9z\" style=\"fill:var(--acc)\"/></marker></defs>";
    [[70, "Réttsælis", 1], [200, "Rangsælis", 0]].forEach(function(a){
      var C = [a[0], 70], st = P(C, 42, 120), en = P(C, 42, a[2] ? 30 : 210);
      s += "<circle cx=\"" + C[0] + "\" cy=\"" + C[1] + "\" r=\"42\" style=\"fill:#fff;stroke:#C9CEDA;stroke-width:2\"/>";
      s += "<path d=\"M" + st[0].toFixed(1) + " " + st[1].toFixed(1) + " A42 42 0 0 " + a[2] + " " + en[0].toFixed(1) + " " + en[1].toFixed(1) + "\" fill=\"none\" style=\"stroke:var(--acc);stroke-width:3.5\" marker-end=\"url(#" + id + ")\"/>";
      s += txt(C[0], 140, a[1], {s:15});
    });
    return svg(270, 156, "Réttsælis og rangsælis", s);
  };

  /* Hringur og hlutar hans */
  M.hringur = function(m){
    var C = [130, 100], R = 76, s = "", k = m.merkt;
    s += "<circle cx=\"" + C[0] + "\" cy=\"" + C[1] + "\" r=\"" + R + "\" style=\"fill:#fff;stroke:" + (k === "ferill" ? "var(--acc)" : "var(--ink)") + ";stroke-width:" + (k === "ferill" ? 4 : 2.5) + "\"/>";
    if(k === "geiri") s += geiri(C, R, 20, 85, "fill:var(--acc-bg);stroke:var(--acc);stroke-width:3");
    if(k === "bogi") s += boga(C, R, 20, 85, "stroke:var(--acc);stroke-width:5;stroke-linecap:round");
    if(k === "thvermal") s += L(P(C, R, 180), P(C, R, 0), ACC) + txt(C[0], C[1] + 16, "þvermál", {s:14, c:"var(--acc-dark)"});
    if(k === "geisli"){ s += L(C, P(C, R, 50), ACC); var g = P(C, R/2, 50); s += txt(g[0] + 26, g[1] + 6, "geisli", {s:14, c:"var(--acc-dark)"}); }
    if(k === "midja") s += txt(C[0], C[1] + 18, "miðja", {s:14, c:"var(--acc-dark)"});
    if(k === "allt"){
      s += L(P(C, R, 200), P(C, R, 20), "stroke:var(--acc);stroke-width:3;stroke-linecap:round");
      s += L(C, P(C, R, 110), "stroke:#2563EB;stroke-width:3;stroke-linecap:round");
      var gg = P(C, R*0.55, 110); s += txt(gg[0] - 30, gg[1], "geisli", {s:14, c:"#1E4C8A", halo:true});
      var tt = P(C, R*0.5, 200); s += txt(tt[0] + 4, tt[1] + 20, "þvermál", {s:14, c:"var(--acc-dark)", halo:true});
      var ff = P(C, R + 14, 300); s += txt(ff[0] + 14, ff[1] + 4, "hringferill", {s:14, w:400, c:"var(--muted)"});
      s += txt(C[0] + 26, C[1] - 14, "miðja", {s:13, w:400, c:"var(--muted)", halo:true});
    }
    s += dot(C, k === "midja" ? 6 : 4, k === "midja" ? "var(--acc)" : "var(--ink)");
    return svg(260, 200, "Hringur", s);
  };

  /* Geirar */
  M.geirar = function(m){
    var C = [100, 100], R = 80, s = "", n = m.n;
    for(var j = 0; j < n; j++) s += geiri(C, R, 90 - (j+1)*360/n, 90 - j*360/n, "fill:" + (j === 0 ? "var(--acc-bg)" : "#fff") + ";stroke:var(--ink);stroke-width:2");
    var g = P(C, R*0.6, 90 - 180/n); s += txt(g[0], g[1], m.gildi || "", {s:16, c:"var(--acc-dark)"});
    return svg(200, 200, "Hringur skiptur í geira", s);
  };

  /* Miðþverill */
  M.midthverill = function(){
    var A = [40, 110], B = [220, 110], s = L(A, B) + L([130, 20], [130, 190], "stroke:var(--acc);stroke-width:3");
    s += rettHorn([130, 110], B, [130, 20], 14) + strikMerki(A, [130, 110], "jafn", 1) + strikMerki([130, 110], B, "jafn", 1);
    s += dot(A) + dot(B) + txt(A[0] - 14, A[1], "A", {s:16}) + txt(B[0] + 14, B[1], "B", {s:16});
    return svg(260, 210, "Miðþverill", s);
  };

  /* Skífurit, súlurit og talnalína */
  M.skifurit = function(m){
    var C = [100, 100], R = 82, s = "", a = 90, merki = "";
    m.hlutar.forEach(function(h, i){
      s += geiri(C, R, a - h, a, "fill:" + LITIR[i % 5] + ";stroke:var(--ink);stroke-width:2");
      if(m.nofn && m.nofn[i]){ var p = P(C, h < 45 ? R * 0.74 : R * 0.55, a - h/2); merki += txt(p[0], p[1], m.nofn[i], {s: h < 45 ? 10 : 13, halo:true}); }
      a -= h;
    });
    return svg(200, 200, "Skífurit", s + merki);
  };
  M.sulurit = function(m){
    var s = "", x0 = 40, y0 = 150, mx = m.max || 5, h = 130 / mx;
    for(var k = 0; k <= mx; k++){ s += L([x0, y0 - k*h], [230, y0 - k*h], "stroke:#E1E4EA;stroke-width:1"); s += txt(x0 - 12, y0 - k*h, k, {s:12, w:400, c:"var(--muted)"}); }
    m.gildi.forEach(function(v, i){ s += "<rect x=\"" + (x0 + 18 + i*48) + "\" y=\"" + (y0 - v*h) + "\" width=\"30\" height=\"" + (v*h) + "\" style=\"fill:" + LITIR[i % 5] + ";stroke:var(--ink);stroke-width:1.5\"/>"; });
    s += L([x0, y0], [230, y0], "stroke:var(--ink);stroke-width:2") + L([x0, y0], [x0, 14], "stroke:var(--ink);stroke-width:2");
    if(m.lina) s += L([x0, y0 - m.lina*h], [230, y0 - m.lina*h], "stroke:var(--acc);stroke-width:2.5;stroke-dasharray:7 5") + txt(232, y0 - m.lina*h - 12, String(m.lina).replace(".", ","), {a:"end", s:14, c:"var(--acc-dark)"});
    (m.nofn || []).forEach(function(nm, i){ s += txt(x0 + 33 + i*48, y0 + 14, nm, {s:12, w:400, c:"var(--muted)"}); });
    return svg(250, m.nofn ? 172 : 160, "Súlurit", s);
  };
  M.talnalina = function(m){
    var Lx = 24, Rx = (m.w || 320) - 24, Y = m.stokk ? 86 : 50, s = "", a = m.fra, b = m.til, bil = m.bil || 1, id = "tl" + Math.floor(Math.random()*1e6);
    function x(v){ return Lx + (v - a) / (b - a) * (Rx - Lx); }
    /* deilir: tölurnar eru heiltölur sem eru sýndar deildar, t.d. 346 með deili 100 verður 3,46 */
    function lab(v){ if(m.deilir) return talaStr(v / m.deilir, m.aukastafir || 2); return v < 0 ? "−" + thus(-v) : thus(v); }
    s += "<defs><marker id=\"" + id + "\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M1 1L9 5L1 9z\" style=\"fill:var(--acc)\"/></marker></defs>";
    s += L([Lx - 6, Y], [Rx + 6, Y], "stroke:var(--ink);stroke-width:2");
    for(var v = a; v <= b; v += bil){
      var syna = !m.merkiHvert || (v - a) % m.merkiHvert === 0;
      s += L([x(v), Y - (syna ? 7 : 4)], [x(v), Y + (syna ? 7 : 4)], "stroke:var(--ink);stroke-width:" + (syna ? 1.8 : 1.2));
      if(syna) s += txt(x(v), Y + 22, lab(v), {s:13, w: v === 0 ? 700 : 400, c: v < 0 ? "var(--acc-dark)" : "var(--muted)"});
    }
    (m.stokk || []).forEach(function(k){
      var p = x(k.fra), q = x(k.til), mm = (p + q)/2, hh = Math.min(60, Math.abs(q - p)/2 + 10);
      s += "<path d=\"M" + p.toFixed(1) + " " + (Y - 8) + " Q" + mm.toFixed(1) + " " + (Y - 8 - hh*1.4).toFixed(1) + " " + q.toFixed(1) + " " + (Y - 9) + "\" fill=\"none\" style=\"stroke:var(--acc);stroke-width:2.5\" marker-end=\"url(#" + id + ")\"/>";
      if(k.t) s += txt(mm, Y - 8 - hh*0.75 - 8, k.t, {s:15, c:"var(--acc-dark)", halo:true});
    });
    (m.merki || []).forEach(function(v, i){ s += dot([x(v), Y], 6, "var(--acc)"); if(m.merkiTexti && m.merkiTexti[i]) s += txt(x(v), Y + 40, m.merkiTexti[i], {s:15, c:"var(--acc-dark)"}); });
    if(m.titill) s += txt((Lx + Rx)/2, Y + 50, MYNDIR_FMT(m.titill), {s:20});
    return svg(m.w || 320, Y + (m.titill ? 70 : m.merkiTexti ? 56 : 40), "Talnalína", s);
  };

  /* Sætisgildi: hver tölustafur með heiti sætisins */
  M.saeti = function(m){
    var heil = ["einingar","tugir","hundruð","þúsundir","tug-<br>þúsundir","hundruð<br>þúsunda","milljónir"], brot = ["tíundu<br>hlutar","hundraðs-<br>hlutar","þúsund-<br>ustu<br>hlutar"];
    var p = String(m.tala).split(","), h = "<table class=\"saeti\"><tr>", lab = "<tr>";
    var cells = [];
    p[0].split("").forEach(function(d, i){ cells.push({d:d, l:heil[p[0].length - 1 - i]}); });
    if(p[1]){ cells.push({d:",", l:"", k:true}); p[1].split("").forEach(function(d, i){ cells.push({d:d, l:brot[i]}); }); }
    cells.forEach(function(c, i){
      var on = (m.merkt || []).indexOf(i) !== -1;
      h += "<td class=\"" + (c.k ? "k" : "") + (on ? " on" : "") + "\">" + c.d + "</td>";
      lab += "<th class=\"" + (c.k ? "k" : "") + (on ? " on" : "") + "\">" + c.l + "</th>";
    });
    return h + "</tr>" + lab + "</tr></table>";
  };

  /* Plómur í poka */
  M.plomur = function(m){
    var s = "", n = m.gular + m.raudar, cols = Math.min(6, n), r = 15;
    for(var i = 0; i < n; i++){
      var cx = 30 + (i % cols) * 40, cy = 30 + Math.floor(i / cols) * 40, gul = i < m.gular;
      s += "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" style=\"fill:" + (gul ? "#FACC15" : "#DC2626") + ";stroke:" + (gul && m.merkja ? "var(--ink)" : "rgba(0,0,0,.25)") + ";stroke-width:" + (gul && m.merkja ? 3 : 1.5) + "\"/>";
    }
    return svg(cols * 40 + 20, Math.ceil(n / cols) * 40 + 20, "Plómur", s);
  };

  /* Hornasumma: horn þríhyrnings lögð saman á beina línu */
  M.hornasumma = function(m){
    var s = "", pts = thriPunktar(m.A, m.B, 250, 210, 30), lit = ["#F6C3A3","#BFE3F5","#FCEFB4"], hornin = [m.A, m.B, 180 - m.A - m.B];
    for(var i = 0; i < 3; i++) s += hornBogi(pts[i], pts[(i+2)%3], pts[(i+1)%3], 28, null, lit[i]);
    s += poly(pts, "fill:none;stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round");
    ["A","B","C"].forEach(function(nm, i){ var p = utfra(pts[i], mid(pts), 16); s += txt(p[0], p[1], nm, {s:15}); });
    var V = [430, 150], a = 0;
    s += L([290, V[1]], [570, V[1]]);
    [0, 2, 1].forEach(function(i){ s += geiri(V, 70, a, a + hornin[i], "fill:" + lit[i] + ";stroke:var(--ink);stroke-width:1.5"); var p = P(V, 46, a + hornin[i]/2); s += txt(p[0], p[1], (m.merki ? m.merki[i] : ["A","B","C"][i]), {s:15}); a += hornin[i]; });
    s += txt(V[0], V[1] + 22, "beint strik = 180°", {s:14, w:400, c:"var(--muted)"});
    s += txt(270, 100, "→", {s:28, c:"var(--acc)"});
    return svg(580, 200, "Hornasumma þríhyrnings", s);
  };

  /* Tvær einslaga myndir (rétthyrningar) */
  M.einslaga = function(m){
    var s = "", sc = m.sc || 10, gap = 80, x = 40, base = 34 + Math.max(m.a[1], m.b[1])*sc;
    [[1, m.a], [2, m.b]].forEach(function(g, i){
      var w = g[1][0]*sc, h = g[1][1]*sc;
      var pts = [[x, base], [x + w, base], [x + w, base - h], [x, base - h]];
      s += marghyrningur(pts, {titill:String(i + 1), hlidar:{0:g[1][2], 1:g[1][3]}, merkt:g[1][4] || "", fylla: i ? "#FFF4ED" : "#EEF1F7", nofn: i ? ["E","F","G","H"] : ["A","B","C","D"]});
      x += w + gap;
    });
    return svg(Math.round(x - gap + 90), Math.round(base + 40), "Einslaga myndir", s);
  };

  /* Ausuaðferð: sama uppsetning og í aðferðinni Deiling – Ausuaðferð.
     skref segir hve mörgum aðgerðum er lokið (byrja, deila, margfalda, draga frá, færa niður …). */
  M.ausa = function(m){
    var dig = String(m.tala).split("").map(Number), d = m.deilir, n = dig.length;
    var S = {idx:-1, cur:0, q:{}, rows:[], orvar:[], fasi:"byrja", fyrsti:0, nytt:null};
    function tala(a, b){ var v = 0; for(var i = a; i <= b; i++) v = v*10 + dig[i]; return v; }
    function adgerd(){
      var q, p, r;
      if(S.fasi === "byrja"){
        var e = n - 1, v = 0; for(var i = 0; i < n; i++){ v = v*10 + dig[i]; if(v >= d){ e = i; break; } }
        S.idx = e; S.fyrsti = e; S.cur = tala(0, e); S.fasi = "deila"; S.nytt = {teg:"stofn", upp:e};
      } else if(S.fasi === "deila"){
        q = Math.floor(S.cur / d); S.q[S.idx] = q; S.nytt = {teg:"q", i:S.idx};
        S.fasi = q === 0 ? (S.idx < n - 1 ? "faera" : "lokid") : "margfalda";
      } else if(S.fasi === "margfalda"){
        p = S.q[S.idx] * d; S.rows.push({teg:"marg", s:String(p), end:S.idx}); S.fasi = "draga"; S.nytt = {teg:"rod", k:S.rows.length - 1};
      } else if(S.fasi === "draga"){
        p = S.q[S.idx] * d; S.cur = S.cur - p; S.rows.push({teg:"mism", s:String(S.cur), end:S.idx});
        S.fasi = S.idx < n - 1 ? "faera" : "lokid"; S.nytt = {teg:"rod", k:S.rows.length - 1};
      } else if(S.fasi === "faera"){
        r = S.rows[S.rows.length - 1];
        if(!r){ r = {teg:"mism", s:String(S.cur), end:S.idx}; S.rows.push(r); }
        r.s += String(dig[S.idx + 1]); r.end = S.idx + 1;
        var ofar = S.rows[S.rows.length - 2];
        if(ofar && ofar.teg === "marg") S.orvar.push({rod:S.rows.length - 2, col:S.idx + 1});
        S.cur = S.cur*10 + dig[S.idx + 1]; S.idx++; S.fasi = "deila"; S.nytt = {teg:"rod", k:S.rows.length - 1, faert:S.idx};
      }
    }
    var fjoldi = m.skref === undefined ? 999 : m.skref;
    for(var k = 0; k < fjoldi && S.fasi !== "lokid"; k++) adgerd();
    if(m.skref === undefined) S.nytt = null;

    var h = "", nyttR = S.nytt && S.nytt.teg === "rod" ? S.nytt.k : -1;
    function holf(row, col, t, cls){ h += "<div class=\"h " + (cls || "") + "\" style=\"grid-row:" + row + ";grid-column:" + col + "\">" + (t === undefined || t === null ? "" : t) + "</div>"; }
    function dalkur(i){ return 2 + 2*i; }
    function bil(i){ return 3 + 2*i; }
    for(var i = 0; i < n; i++){
      var qv = S.q[i];
      holf(1, dalkur(i), qv !== undefined ? qv : "", "sv" + (S.nytt && S.nytt.teg === "q" && S.nytt.i === i ? " nytt" : ""));
    }
    holf(2, 1, d, "dm");
    for(var j = 0; j < n; j++){
      var upp = S.nytt && S.nytt.teg === "stofn" && j <= S.nytt.upp;
      holf(2, dalkur(j), dig[j], "st" + (upp ? " nytt" : ""));
      holf(2, bil(j), "", "st");
    }
    S.rows.forEach(function(r, k){
      var row = 3 + k, start = r.end - r.s.length + 1;
      for(var c = 0; c < r.s.length; c++){
        var cls = r.teg === "marg" ? "strik" + (c === 0 ? " minus" : "") : "";
        if(r.teg === "mism" && c < r.s.length - 1 && /^0+$/.test(r.s.slice(0, c + 1))) cls += " dauft";
        if(k === nyttR && !(S.nytt.faert !== undefined && start + c !== S.nytt.faert)) cls += " nytt";
        holf(row, dalkur(start + c), r.s.charAt(c), cls);
        if(c < r.s.length - 1) holf(row, bil(start + c), "", r.teg === "marg" ? "strik" : "");
      }
    });
    S.orvar.forEach(function(o){ holf(3 + o.rod, dalkur(o.col), "↓", "or"); });
    return "<div class=\"ausa\" style=\"grid-template-columns:auto repeat(" + n + ", 1.25ch .5ch)\" aria-label=\"Ausuaðferð\">" + h + "</div>";
  };

  /* Talnaruna: tölur í kössum og reglan á bogunum á milli. nytt: fyrsti vísir sem er merktur sem ný tala */
  M.runa = function(m){
    var n = m.tolur.length, bw = m.bw || 78, gap = 34, w = n * bw + (n - 1) * gap + 20, s = "", id = "ru" + Math.floor(Math.random()*1e6);
    s += "<defs><marker id=\"" + id + "\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M1 1L9 5L1 9z\" style=\"fill:var(--acc)\"/></marker></defs>";
    m.tolur.forEach(function(t, i){
      var x = 10 + i * (bw + gap), nytt = m.nytt !== undefined && i >= m.nytt, q = t === "?";
      s += "<rect x=\"" + x + "\" y=\"52\" width=\"" + bw + "\" height=\"46\" rx=\"10\" style=\"fill:" + (nytt || q ? "var(--acc-bg)" : "#fff") + ";stroke:" + (nytt || q ? "var(--acc)" : "var(--ink)") + ";stroke-width:2;" + (q ? "stroke-dasharray:6 4" : "") + "\"/>";
      s += txt(x + bw/2, 75, MYNDIR_FMT(t), {s:19, c: nytt || q ? "var(--acc-dark)" : "var(--ink)"});
      if(i < n - 1 && m.merki && m.merki[i]){
        var a = x + bw/2 + 6, b = x + bw + gap + bw/2 - 6, mm = (a + b)/2;
        s += "<path d=\"M" + a + " 50 Q" + mm + " 14 " + b + " 49\" fill=\"none\" style=\"stroke:var(--acc);stroke-width:2.2\" marker-end=\"url(#" + id + ")\"/>";
        s += txt(mm, 18, MYNDIR_FMT(m.merki[i]), {s:14, c:"var(--acc-dark)", halo:true});
      }
    });
    return svg(w, 108, "Talnaruna", s);
  };

  /* Línurit: punktar tengdir með ferli. gildi, nofn (x-ás), max, skref (bil á lóðrétta ásnum), min */
  M.linurit = function(m){
    var x0 = 46, y0 = 176, W = m.w || 300, H = 136, mn = m.min || 0, mx = m.max, sk = m.skref || (mx - mn) / 5, s = "";
    function y(v){ return y0 - (v - mn) / (mx - mn) * H; }
    for(var k = mn; k <= mx + 1e-9; k += sk){ s += L([x0, y(k)], [W - 8, y(k)], "stroke:#E1E4EA;stroke-width:1") + txt(x0 - 8, y(k), String(k).replace(".", ","), {s:12, w:400, c:"var(--muted)", a:"end"}); }
    var dx = (W - x0 - 30) / Math.max(1, m.gildi.length - 1), pts = m.gildi.map(function(v, i){ return [x0 + 16 + i*dx, y(v)]; });
    s += L([x0, y0], [W - 8, y0], "stroke:var(--ink);stroke-width:2") + L([x0, y0], [x0, y0 - H - 10], "stroke:var(--ink);stroke-width:2");
    s += "<polyline points=\"" + pts.map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + "\" fill=\"none\" style=\"stroke:var(--acc);stroke-width:3;stroke-linejoin:round\"/>";
    pts.forEach(function(p, i){ s += dot(p, 5, "var(--acc)"); if(m.nofn) s += txt(p[0], y0 + 15, m.nofn[i], {s:12, w:400, c:"var(--muted)"}); });
    if(m.xas) s += txt((x0 + W)/2, y0 + 34, m.xas, {s:13, w:700, c:"var(--muted)"});
    if(m.yas) s += txt(x0 - 4, y0 - H - 20, m.yas, {s:13, w:700, c:"var(--muted)", a:"start"});
    return svg(W, y0 + (m.xas ? 46 : 26), "Línurit", s);
  };

  /* Perlur: r rauðar og b bláar perlur. hopur: perlunum skipt í hópa af þeirri stærð */
  M.perlur = function(m){
    var rad = 11, d = 26, s = "", x = 16, y = 32, g = m.hopur || 0, RAUD = "#DC2626", BLA = "#2563EB";
    [[RAUD, m.r], [BLA, m.b]].forEach(function(lit, li){
      var n = lit[1], st = g || n;
      for(var k = 0; k < n; k += st){
        var fj = Math.min(st, n - k);
        if(g) s += "<rect x=\"" + (x - 4) + "\" y=\"" + (y - rad - 6) + "\" width=\"" + (fj * d + 6) + "\" height=\"" + (2*rad + 12) + "\" rx=\"12\" style=\"fill:none;stroke:var(--muted);stroke-width:1.5;stroke-dasharray:5 4\"/>";
        for(var q = 0; q < fj; q++) s += "<circle cx=\"" + (x + rad + q*d) + "\" cy=\"" + y + "\" r=\"" + rad + "\" style=\"fill:" + lit[0] + ";stroke:rgba(0,0,0,.25);stroke-width:1.5\"/>";
        x += fj * d + (g ? 14 : 0);
      }
      if(li === 0) x += g ? 14 : 18;
    });
    return svg(x + 8, 64, "Perlukeðja", s);
  };

  /* Tré sem sýnir alla möguleika: a = fyrsta safn, b = annað safn */
  M.trjamynd = function(m){
    var na = m.a.length, nb = m.b.length, lh = m.lh || 24, H = na * nb * lh + 16, s = "", x1 = 20, x2 = 120, x3 = 210;
    m.a.forEach(function(a, i){
      var ya = 8 + (i + 0.5) * nb * lh;
      s += L([x1 + 8, H/2], [x2 - 6, ya], "stroke:var(--muted);stroke-width:1.5");
      s += "<rect x=\"" + (x2 - 4) + "\" y=\"" + (ya - 13) + "\" width=\"" + (m.aw || 70) + "\" height=\"26\" rx=\"8\" style=\"fill:#F6C3A3;stroke:var(--ink);stroke-width:1.5\"/>" + txt(x2 - 4 + (m.aw || 70)/2, ya, a, {s:13});
      m.b.forEach(function(b, j){
        var yb = 8 + (i * nb + j + 0.5) * lh;
        s += L([x2 + (m.aw || 70) - 4, ya], [x3 - 4, yb], "stroke:var(--muted);stroke-width:1.5");
        s += "<rect x=\"" + x3 + "\" y=\"" + (yb - 10) + "\" width=\"" + (m.bw || 70) + "\" height=\"20\" rx=\"7\" style=\"fill:#BFE3F5;stroke:var(--ink);stroke-width:1.2\"/>" + txt(x3 + (m.bw || 70)/2, yb, b, {s:12, w:400});
        s += txt(x3 + (m.bw || 70) + 18, yb, String(i * nb + j + 1), {s:12, c:"var(--acc-dark)"});
      });
    });
    s += dot([x1 + 4, H/2], 6, "var(--ink)");
    return svg(x3 + (m.bw || 70) + 34, H, "Allir möguleikarnir", s);
  };

  /* Þáttatré: {t:36, b:[{t:4, b:[2,2]}, {t:9, b:[3,3]}]}. Frumtölur í hring. */
  M.thattatre = function(m){
    var s = "", lag = 64, W = m.w || 240;
    function dypt(h){ return (typeof h === "object" && h.b) ? 1 + Math.max.apply(null, h.b.map(dypt)) : 0; }
    var D = dypt(m.tre);
    function teikna(h, x, y, breidd){
      var t = typeof h === "object" ? h.t : h, frum = typeof h !== "object" || !h.b;
      if(!frum){
        var n = h.b.length;
        h.b.forEach(function(c, i){
          var cx = x - breidd/2 + breidd * (i + 0.5) / n, cy = y + lag;
          s += L([x, y + 14], [cx, cy - 16], "stroke:var(--muted);stroke-width:1.8");
          teikna(c, cx, cy, breidd / n);
        });
      }
      if(frum) s += "<circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"17\" style=\"fill:var(--acc-bg);stroke:var(--acc);stroke-width:2.5\"/>";
      s += txt(x, y, t, {s:20, c: frum ? "var(--acc-dark)" : "var(--ink)"});
    }
    teikna(m.tre, W/2, 24, W - 30);
    return svg(W, 24 + D * lag + 30, "Þáttatré", s);
  };

  /* Talnatafla 1–til með merktum tölum, t.d. frumtölum */
  M.talnatafla = function(m){
    var cols = m.dalkar || 10, c = 34, s = "", n = m.til;
    for(var i = 1; i <= n; i++){
      var x = 6 + ((i - 1) % cols) * c, y = 6 + Math.floor((i - 1) / cols) * c, on = (m.merkt || []).indexOf(i) !== -1;
      s += "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + (c - 4) + "\" height=\"" + (c - 4) + "\" rx=\"6\" style=\"fill:" + (on ? "var(--acc-bg)" : "#fff") + ";stroke:" + (on ? "var(--acc)" : "#D9DCE3") + ";stroke-width:" + (on ? 2 : 1) + "\"/>";
      s += txt(x + (c - 4)/2, y + (c - 4)/2, i, {s:14, w: on ? 700 : 400, c: on ? "var(--acc-dark)" : "var(--muted)"});
    }
    return svg(cols * c + 8, Math.ceil(n / cols) * c + 8, "Talnatafla", s);
  };

  /* ================= MÆLINGAR (5. kafli, Stika 3b) =================
     Litir eins og í bókinni: gulir fletir, bleikur/blár/gulur kassi. */
  var GULT = "#FCEFB4", BLEIKT = "#F9D0E1", BLATT = "#BFE3F5", FJOLUBLATT = "#E3D7F3";
  var FALIN = "stroke:var(--ink);stroke-width:1.6;stroke-dasharray:5 5";
  var HAEDARLINA = "stroke:var(--ink);stroke-width:1.8;stroke-dasharray:6 5";
  var RUDA = "#B9E2F2";
  var ODD_N = 0;
  function oddur(lit){ ODD_N++; var id = "mo" + ODD_N + "x" + Math.floor(Math.random()*1e6); return {id:id, def:"<defs><marker id=\"" + id + "\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M1 1L9 5L1 9z\" style=\"fill:" + (lit || "var(--acc)") + "\"/></marker></defs>"}; }
  function bogaOr(a, b, haed, lit, od, strikad){
    var mm = [(a[0] + b[0])/2, (a[1] + b[1])/2 - haed];
    return "<path d=\"M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " Q" + mm[0].toFixed(1) + " " + mm[1].toFixed(1) + " " + b[0].toFixed(1) + " " + b[1].toFixed(1) + "\" fill=\"none\" style=\"stroke:" + (lit || "var(--acc)") + ";stroke-width:2.5;" + (strikad ? "stroke-dasharray:6 4;" : "") + "\" marker-end=\"url(#" + od.id + ")\"/>";
  }
  function breiddTexta(t, s){ return String(t).replace(/<[^>]*>/g, "").replace(/_([A-Za-z])_/g, "$1").length * (s || 15) * 0.52; }
  /* Merki á hlið, utan við myndina (cen er miðja myndarinnar) */
  function snuningur(S){ var a = 0; for(var i = 0; i < S.length; i++){ var p = S[i], q = S[(i+1) % S.length]; a += p[0]*q[1] - q[0]*p[1]; } return a < 0 ? 1 : -1; }
  function hlidMerki(p, q, att, lab, o){
    o = o || {};
    var m = [(p[0]+q[0])/2, (p[1]+q[1])/2], u = norm2([q[0]-p[0], q[1]-p[1]]), nn = [-u[1]*att, u[0]*att];
    if(o.inn) nn = [-nn[0], -nn[1]];
    var d = 13 + (o.fjaer || 0) + Math.abs(nn[0]) * breiddTexta(lab, 15) / 2;
    return txt(m[0] + nn[0]*d, m[1] + nn[1]*d, lab, {s:15, c:o.c || "var(--ink)", halo:o.halo});
  }
  function tMin(t){ var p = String(t).split(":"); return Number(p[0])*60 + Number(p[1]); }
  function tStr(min){ min = ((min % 1440) + 1440) % 1440; var h = Math.floor(min/60), mm = min % 60; return (h < 10 ? "0" : "") + h + ":" + (mm < 10 ? "0" : "") + mm; }

  /* Flatarmynd með málum. Hnit eru í einingum með y upp.
     pts: horn myndarinnar · hlidar: {i:"4 cm"} merki á hlið i (frá horni i að horni i+1)
     svaedi: [{pts, lit, texti, utlina, strikad}] litaðir hlutar · strik: [{a, b, merki, hlid:"h"|"v", rettVid, framlengja:[p,q]}]
     rett: horn með réttu horni · nofn: {i:"A"} · punktar: [{p, t, dx, dy}] · rudunet: true (1 eining = 1 reitur)
     orv: {fra, til} bogin ör undir myndinni · max: [breidd, hæð] í dílum · fylla: litur */
  M.flatarmynd = function(m){
    var pts = m.pts, allir = pts.slice();
    (m.svaedi || []).forEach(function(r){ allir = allir.concat(r.pts); });
    (m.strik || []).forEach(function(k){ allir.push(k.a, k.b); if(k.framlengja) allir = allir.concat(k.framlengja); });
    var xs = allir.map(function(p){ return p[0]; }), ys = allir.map(function(p){ return p[1]; });
    var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
    if(m.rudunet){ var mg = m.rudunet === true ? 1 : (m.rudunet === "inni" ? 0 : m.rudunet); minx -= mg; maxx += mg; miny -= mg; maxy += mg; }
    var mx = m.max || [260, 170], px = m.padX === undefined ? 62 : m.padX, py = m.padY === undefined ? 32 : m.padY;
    var sc = m.kvardi || Math.min(mx[0] / Math.max(maxx - minx, 1e-9), mx[1] / Math.max(maxy - miny, 1e-9));
    function f(p){ return [px + (p[0] - minx) * sc, py + (maxy - p[1]) * sc]; }
    var S = pts.map(f), cen = mid(S), s = "", n = S.length;
    s += poly(S, "fill:" + (m.fylla || GULT) + ";stroke:none");
    (m.svaedi || []).forEach(function(r){
      s += poly(r.pts.map(f), "fill:" + (r.lit || "none") + ";stroke:" + (r.utlina || r.strikad ? "var(--ink)" : "none") + ";stroke-width:1.8;stroke-linejoin:round;" + (r.strikad ? "stroke-dasharray:6 5;" : ""));
    });
    if(m.rudunet){
      for(var gx = Math.ceil(minx - 1e-9); gx <= maxx + 1e-9; gx++) s += L(f([gx, miny]), f([gx, maxy]), "stroke:" + RUDA + ";stroke-width:1");
      for(var gy = Math.ceil(miny - 1e-9); gy <= maxy + 1e-9; gy++) s += L(f([minx, gy]), f([maxx, gy]), "stroke:" + RUDA + ";stroke-width:1");
    }
    (m.strik || []).forEach(function(k){
      if(k.framlengja) s += L(f(k.framlengja[0]), f(k.framlengja[1]), FALIN);
      s += L(f(k.a), f(k.b), k.stil || HAEDARLINA);
      if(k.rettVid) s += rettHorn(f(k.b), f(k.rettVid), f(k.a), 11);
    });
    s += poly(S, "fill:none;stroke:var(--ink);stroke-width:2.5;stroke-linejoin:round");
    (m.rett || []).forEach(function(i){ s += rettHorn(S[i], S[(i+1)%n], S[(i+n-1)%n], 12); });
    (m.jafnar || []).forEach(function(e){ s += strikMerki(S[e[0]], S[(e[0]+1)%n], "jafn", e[1] || 1); });
    var hl = m.hlidar || {};
    var medStrikum = {}; (m.jafnar || []).forEach(function(e){ medStrikum[e[0]] = 1; });
    var att = snuningur(S);
    Object.keys(hl).forEach(function(k){ var i = Number(k); s += hlidMerki(S[i], S[(i+1)%n], att, hl[k], {halo:!!m.rudunet, fjaer:medStrikum[i] ? 9 : 0}); });
    (m.strik || []).forEach(function(k){
      if(!k.merki) return;
      var a = f(k.a), b = f(k.b), mm = [(a[0]+b[0])/2, (a[1]+b[1])/2], w = breiddTexta(k.merki, 15);
      s += txt(mm[0] + (k.hlid === "v" ? -(w/2 + 8) : (w/2 + 8)), mm[1], k.merki, {s:15, halo:true});
    });
    (m.svaedi || []).forEach(function(r){ if(r.texti){ var c = mid(r.pts.map(f)); s += txt(c[0] + (r.dx || 0), c[1] + (r.dy || 0), r.texti, {s:r.s || 16, halo:true, c:r.c || "var(--ink)"}); } });
    var nofn = m.nofn || {};
    Object.keys(nofn).forEach(function(k){ var p = utfra(S[Number(k)], cen, 16); s += txt(p[0], p[1], nofn[k], {s:16}); });
    (m.punktar || []).forEach(function(q){ var p = f(q.p); s += txt(p[0] + (q.dx || 0), p[1] + (q.dy || 0), q.t, {s:16}); });
    var H = (maxy - miny) * sc + 2*py;
    if(m.orv){
      var od = oddur(), a = f(m.orv.fra), b = f(m.orv.til), dyp = Math.max(a[1], b[1]) + 26;
      s += od.def + "<path d=\"M" + a[0].toFixed(1) + " " + (a[1] + 26).toFixed(1) + " Q" + ((a[0] + b[0])/2).toFixed(1) + " " + (dyp + 40).toFixed(1) + " " + b[0].toFixed(1) + " " + (b[1] + 26).toFixed(1) + "\" fill=\"none\" style=\"stroke:var(--acc);stroke-width:2.5\" marker-end=\"url(#" + od.id + ")\"/>";
      H += 34;
    }
    if(m.texti) s += txt(cen[0], cen[1], m.texti, {s:17, c:"var(--acc-dark)", halo:true});
    return svg(Math.round((maxx - minx) * sc + 2*px), Math.round(H), m.lab || "Flatarmynd", s);
  };

  /* Réttstrendingur (kassi) í skáteikningu eins og í bókinni: framhlið l × h og dýptin b skáhallt upp til hægri.
     merki: {l, b, h} · litir: true (blá framhlið, bleikur toppur, gul hlið) · falin: true (faldar brúnir strikaðar)
     textar: {fram, topp, hlid} texti á fleti · max: [breidd, hæð] */
  function skaKassi(l, b, h, mx){
    var t = 38 * Math.PI/180, dxu = b*0.5*Math.cos(t), dyu = b*0.5*Math.sin(t);
    var sc = Math.min(mx[0] / (l + dxu), mx[1] / (h + dyu));
    return {sc:sc, d:[dxu*sc, -dyu*sc], W:(l + dxu)*sc, H:(h + dyu)*sc};
  }
  M.kassi = function(m){
    var K = skaKassi(m.l, m.b, m.h, m.max || [230, 150]), px = m.padX || 64, py = 26, d = K.d;
    var A = [px, py + K.H], B = [px + m.l*K.sc, py + K.H], C = [B[0], B[1] - m.h*K.sc], D = [A[0], A[1] - m.h*K.sc];
    function t2(p){ return [p[0] + d[0], p[1] + d[1]]; }
    var A2 = t2(A), B2 = t2(B), C2 = t2(C), D2 = t2(D);
    var lit = m.litir ? {fram:BLATT, topp:BLEIKT, hlid:GULT} : {fram:"#F6F1DA", topp:"#FBF8EC", hlid:"#EDE4BE"};
    if(m.fylla) lit = {fram:m.fylla, topp:m.fylla, hlid:m.fylla};
    var st = "stroke:var(--ink);stroke-width:2;stroke-linejoin:round", s = "";
    s += poly([D, C, C2, D2], "fill:" + lit.topp + ";" + st) + poly([B, B2, C2, C], "fill:" + lit.hlid + ";" + st) + poly([A, B, C, D], "fill:" + lit.fram + ";" + st);
    if(m.falin) s += L(A, A2, FALIN) + L(A2, B2, FALIN) + L(A2, D2, FALIN);
    var mk = m.merki || {}, tx = m.textar || {};
    if(mk.l) s += txt((A[0]+B[0])/2, A[1] + 17, mk.l, {s:15});
    if(mk.h) s += txt(A[0] - 10 - breiddTexta(mk.h)/2, (A[1]+D[1])/2, mk.h, {s:15});
    if(mk.b){ var mb = [(B[0]+B2[0])/2, (B[1]+B2[1])/2]; s += txt(mb[0] + 10 + breiddTexta(mk.b)/2, mb[1] + 7, mk.b, {s:15}); }
    if(tx.fram) s += txt((A[0]+C[0])/2, (A[1]+C[1])/2, tx.fram, {s:14, halo:true});
    if(tx.topp) s += txt((D[0]+C2[0])/2, (D[1]+C2[1])/2, tx.topp, {s:13, halo:true});
    if(tx.hlid) s += txt((B[0]+C2[0])/2, (B[1]+C2[1])/2, tx.hlid, {s:13, halo:true});
    var W = B2[0] + (mk.b ? Math.max(24, 18 + breiddTexta(mk.b)) : 16);
    return svg(Math.round(W), Math.round(A[1] + (mk.l ? 32 : 14)), m.lab || "Réttstrendingur", s);
  };

  /* Útflattur kassi: hliðarfletirnir fjórir í röð og botn og lok fyrir ofan og neðan framhliðina */
  M.utflatt = function(m){
    var l = m.l, b = m.b, h = m.h, mx = m.max || [400, 230];
    var sc = Math.min(mx[0] / (2*b + 2*l), mx[1] / (2*b + h)), px = m.padX || 58, py = 30;
    var X = [px], Y = [py];
    [b, l, b, l].forEach(function(c){ X.push(X[X.length - 1] + c*sc); });
    [b, h, b].forEach(function(r){ Y.push(Y[Y.length - 1] + r*sc); });
    var lit = m.litir === false ? {fram:"#F6F1DA", topp:"#FBF8EC", hlid:"#EDE4BE"} : {fram:BLATT, topp:BLEIKT, hlid:GULT};
    var tx = m.textar || {}, s = "";
    function reitur(c, r, fyll, texti){
      var p = [[X[c], Y[r]], [X[c+1], Y[r]], [X[c+1], Y[r+1]], [X[c], Y[r+1]]];
      return poly(p, "fill:" + fyll + ";stroke:var(--ink);stroke-width:2;stroke-linejoin:round") + (texti ? txt((X[c] + X[c+1])/2, (Y[r] + Y[r+1])/2, texti, {s:13, halo:true}) : "");
    }
    s += reitur(1, 0, lit.topp, tx.topp) + reitur(0, 1, lit.hlid, tx.hlid) + reitur(1, 1, lit.fram, tx.fram) + reitur(2, 1, lit.hlid, tx.hlid) + reitur(3, 1, lit.fram, tx.fram) + reitur(1, 2, lit.topp, tx.topp);
    var mk = m.merki || {};
    if(mk.l) s += txt((X[1] + X[2])/2, Y[3] + 16, mk.l, {s:15});
    if(mk.b) s += txt(X[1] - 10 - breiddTexta(mk.b)/2, (Y[0] + Y[1])/2, mk.b, {s:15});
    if(mk.h) s += txt(X[0] - 10 - breiddTexta(mk.h)/2, (Y[1] + Y[2])/2, mk.h, {s:15});
    return svg(Math.round(X[4] + 14), Math.round(Y[3] + (mk.l ? 30 : 12)), m.lab || "Útflatt form", s);
  };

  /* Kubbar: l kubbar á lengdina, b á breiddina og h lög. log: fjöldi laga sem sjást. adskilin: bil milli laga */
  M.kubbar = function(m){
    var c = m.kv || 22, t = 38 * Math.PI/180, d = [c*0.5*Math.cos(t), -c*0.5*Math.sin(t)], gap = m.adskilin ? 12 : 0;
    var nlog = m.log === undefined ? m.h : m.log, px = 14, py = 14 + m.b*(-d[1]);
    var baseY = py + nlog*c + (nlog - 1)*gap, s = "";
    var lit = {fram:"#E4F2D2", topp:"#F4FAEB", hlid:"#C9E2AE"}, st = "stroke:#4B5568;stroke-width:1;stroke-linejoin:round";
    for(var z = 0; z < nlog; z++){
      for(var y = m.b - 1; y >= 0; y--){
        for(var x = 0; x < m.l; x++){
          var o = [px + x*c + y*d[0], baseY - z*(c + gap) + y*d[1]];
          var A = o, B = [o[0] + c, o[1]], C = [o[0] + c, o[1] - c], D = [o[0], o[1] - c];
          var C2 = [C[0] + d[0], C[1] + d[1]], D2 = [D[0] + d[0], D[1] + d[1]], B2 = [B[0] + d[0], B[1] + d[1]];
          var botn = m.botn && z === 0;
          s += poly([D, C, C2, D2], "fill:" + (botn ? "#FFE9C7" : lit.topp) + ";" + st) + poly([B, B2, C2, C], "fill:" + lit.hlid + ";" + st) + poly([A, B, C, D], "fill:" + (botn ? "#FFD9A3" : lit.fram) + ";" + st);
        }
      }
    }
    var W = px + m.l*c + m.b*d[0] + 14, H = baseY + 14;
    return svg(Math.round(W), Math.round(H), m.lab || "Kubbar", s);
  };

  /* Píramídi með ferningslaga botn. a: hlið í botni, hT: hæð þríhyrninganna (frá toppi niður á miðja botnbrún) */
  M.piramidi = function(m){
    var a = m.a, hT = m.hT, H = Math.max(Math.sqrt(Math.max(hT*hT - a*a/4, 0)), a*0.8);
    var K = skaKassi(a, a, H, m.max || [220, 170]), px = 30, py = 20, d = K.d, sc = K.sc;
    var A = [px, py + K.H], B = [A[0] + a*sc, A[1]], C = [B[0] + d[0], B[1] + d[1]], D = [A[0] + d[0], A[1] + d[1]];
    var Mi = [(A[0] + C[0])/2, (A[1] + C[1])/2], T = [Mi[0], Mi[1] - H*sc];
    var st = "stroke:var(--ink);stroke-width:2;stroke-linejoin:round", s = "";
    s += poly([B, C, T], "fill:#F3E49B;" + st) + poly([A, B, T], "fill:" + GULT + ";" + st);
    s += L(A, D, FALIN) + L(D, C, FALIN) + L(D, T, FALIN);
    var mk = m.merki || {}, MAB = [(A[0] + B[0])/2, A[1]];
    if(mk.hT){ s += L(T, MAB, HAEDARLINA) + rettHorn(MAB, B, T, 9); var mm = [(T[0] + MAB[0])/2, (T[1] + MAB[1])/2]; s += txt(mm[0] + 10 + breiddTexta(mk.hT)/2, mm[1] + 8, mk.hT, {s:15, halo:true}); }
    if(mk.a) s += txt(MAB[0], A[1] + 17, mk.a, {s:15});
    if(mk.a2){ var mb = [(B[0] + C[0])/2, (B[1] + C[1])/2]; s += txt(mb[0] + 10 + breiddTexta(mk.a2)/2, mb[1] + 6, mk.a2, {s:15}); }
    return svg(Math.round(C[0] + (mk.a2 ? 30 + breiddTexta(mk.a2) : 20)), Math.round(A[1] + (mk.a ? 32 : 14)), m.lab || "Píramídi", s);
  };
  /* Útflattur píramídi: ferningur og fjórir þríhyrningar */
  M.piramidiUtflatt = function(m){
    var a = m.a, hT = m.hT, sc = m.kv || Math.min(240 / (a + 2*hT), 34), px = 20, py = 16;
    var o = [px + hT*sc, py + hT*sc], A = o, B = [o[0] + a*sc, o[1]], C = [B[0], B[1] + a*sc], D = [A[0], C[1]];
    var st = "stroke:var(--ink);stroke-width:2;stroke-linejoin:round", s = "", mk = m.merki || {};
    var thri = [[A, B, [(A[0]+B[0])/2, A[1] - hT*sc]], [B, C, [B[0] + hT*sc, (B[1]+C[1])/2]], [C, D, [(C[0]+D[0])/2, C[1] + hT*sc]], [D, A, [D[0] - hT*sc, (D[1]+A[1])/2]]];
    thri.forEach(function(t){ s += poly(t, "fill:" + GULT + ";" + st); });
    s += poly([A, B, C, D], "fill:#F3E49B;" + st);
    if(mk.hT){ var t0 = thri[0], mm = [(t0[0][0] + t0[1][0])/2, t0[0][1]]; s += L(mm, t0[2], HAEDARLINA) + txt(mm[0] + 10 + breiddTexta(mk.hT)/2, (mm[1] + t0[2][1])/2 + 4, mk.hT, {s:14, halo:true}); }
    if(mk.a) s += txt((D[0] + C[0])/2, (D[1] + A[1])/2, mk.a, {s:14, halo:true});
    var W = B[0] + hT*sc + px, H = C[1] + hT*sc + py;
    return svg(Math.round(W), Math.round(H), "Útflattur píramídi", s);
  };

  /* Tímalína: talnalína með klukkutímum. fra/til: "14:40". hopp: [{fra, til, t, spurn}] bogar. heilar: merkja heilar klukkustundir.
     merki: fleiri tímar á línunni · leynd: tímar sem eru sýndir sem „?“ (svarið sem nemandinn á að finna) */
  M.timalina = function(m){
    var a = tMin(m.fra), b = tMin(m.til); if(b <= a) b += 1440;
    function adlaga(t){ t = tMin(t); if(t < a) t += 1440; return t; }
    var W = m.breidd || 480, Lx = 40, Rx = W - 40, hopp = m.hopp || [], Y = hopp.length ? 96 : 40, s = "", od = oddur(), od2 = oddur("#9AA6BF");
    s += od.def + od2.def + L([Lx - 12, Y], [Rx + 12, Y], "stroke:var(--ink);stroke-width:2");
    var tolur = {};
    tolur[a] = 2; tolur[b] = 2;
    if(m.heilar) for(var hh = Math.ceil(a / 60) * 60; hh < b; hh += 60) if(hh > a && !tolur[hh]) tolur[hh] = 1;
    hopp.forEach(function(k){ var f = adlaga(k.fra), t = adlaga(k.til); if(!tolur[f]) tolur[f] = 1; if(!tolur[t]) tolur[t] = 1; });
    (m.merki || []).forEach(function(t){ var v = adlaga(t); tolur[v] = Math.max(tolur[v] || 0, 1); });
    var rodud = Object.keys(tolur).map(Number).sort(function(p, q){ return p - q; }), sidastX = -1e9, rod2 = false, H = Y + 40;
    /* Staðsetning: hvert bil fær fyrst lágmarksbreidd og afgangnum er skipt í hlutfalli við tímann. Þá sjást stutt hopp vel. */
    var bilin = rodud.length - 1, lagm = Math.min(m.lagmark || 78, (Rx - Lx) / Math.max(1, bilin)), afg = (Rx - Lx) - bilin * lagm, XP = {}, xx0 = Lx;
    rodud.forEach(function(t, i){ if(i > 0) xx0 += lagm + afg * (t - rodud[i - 1]) / (b - a); XP[t] = xx0; });
    function x(t){ return XP[t] !== undefined ? XP[t] : Lx + (t - a) / (b - a) * (Rx - Lx); }
    rodud.forEach(function(t){
      var xx = x(t), sterk = tolur[t] === 2, nidri = false;
      if(xx - sidastX < 46 && !rod2){ nidri = true; rod2 = true; } else rod2 = false;
      if(!nidri) sidastX = xx;
      s += L([xx, Y - (sterk ? 9 : 6)], [xx, Y + (sterk ? 9 : 6)], "stroke:var(--ink);stroke-width:" + (sterk ? 2.4 : 1.6));
      var ty = Y + 24 + (nidri ? 22 : 0);
      if(nidri) s += L([xx, Y + 10], [xx, ty - 10], "stroke:#C9CEDA;stroke-width:1");
      var leynt = (m.leynd || []).indexOf(tStr(t)) !== -1;
      s += txt(xx, ty, leynt ? "?" : tStr(t), {s:sterk ? 16 : 14, w:sterk || leynt ? 700 : 400, c:leynt ? "var(--acc-dark)" : (sterk ? "var(--ink)" : "var(--muted)")});
      H = Math.max(H, ty + 18);
    });
    hopp.forEach(function(k){
      var p = x(adlaga(k.fra)), q = x(adlaga(k.til)), hh2 = Math.min(62, Math.max(22, (q - p)/2.2));
      var lit = k.spurn ? "#9AA6BF" : "var(--acc)";
      s += bogaOr([p + 2, Y - 9], [q - 2, Y - 10], hh2*1.5, lit, k.spurn ? od2 : od, k.spurn);
      if(k.t) s += txt((p + q)/2, Y - 10 - hh2*0.75 - 10, k.t, {s:15, c:k.spurn ? "var(--muted)" : "var(--acc-dark)", halo:true});
    });
    return svg(W, Math.round(H), "Tímalína", s);
  };

  /* Klukka með vísum. t: "14:40" eða klukkur: ["08:45","13:20"] og titlar */
  M.klukka = function(m){
    var listi = m.klukkur || [m.t], titlar = m.titlar || [], R = m.r || 64, bil = 2*R + 44, s = "";
    listi.forEach(function(t, i){
      var C = [R + 18 + i*bil, R + 12], mn = tMin(t), hv = (Math.floor(mn / 60) % 12) + (mn % 60)/60, mv = mn % 60;
      s += "<circle cx=\"" + C[0] + "\" cy=\"" + C[1] + "\" r=\"" + R + "\" style=\"fill:#fff;stroke:var(--ink);stroke-width:3\"/>";
      for(var k = 0; k < 60; k++){ var g = 90 - k*6; s += L(P(C, R - (k % 5 ? 4 : 9), g), P(C, R - 2, g), "stroke:var(--ink);stroke-width:" + (k % 5 ? 1 : 2.2)); }
      for(var n = 1; n <= 12; n++){ var p = P(C, R - 20, 90 - n*30); s += txt(p[0], p[1] + 1, n, {s:Math.round(R/4.6)}); }
      s += L(C, P(C, R*0.5, 90 - hv*30), "stroke:var(--ink);stroke-width:6;stroke-linecap:round");
      s += L(C, P(C, R*0.8, 90 - mv*6), "stroke:var(--acc);stroke-width:3.5;stroke-linecap:round") + dot(C, 5);
      if(titlar[i]) s += txt(C[0], 2*R + 34, titlar[i], {s:15, c:"var(--muted)"});
    });
    return svg(listi.length*bil - 8, 2*R + (titlar.length ? 48 : 26), "Klukka", s);
  };

  /* Línurit fyrir ferð: vegalengd (km) á lóðrétta ásnum og tími (klst.) á lárétta ásnum.
     klst: lengd x-áss · km: hæsta gildi · skref: bil milli talna á y-ás · linur: [{nafn, pts:[[klst, km], …]}] · lesa: [[klst, km]] */
  M.ferdarit = function(m){
    var x0 = 58, W = m.breidd || 380, y0 = 214, H = 176, mxX = m.klst, mxY = m.km, sk = m.skref || mxY/5, s = "";
    var xs = (W - x0 - 44) / mxX;
    function X(v){ return x0 + v*xs; } function Y(v){ return y0 - v / mxY * H; }
    for(var v = 0; v <= mxX + 1e-9; v += 0.5) s += L([X(v), Y(0)], [X(v), Y(mxY)], "stroke:#E1E4EA;stroke-width:1");
    for(var k = 0; k <= mxY + 1e-9; k += sk/2) s += L([X(0), Y(k)], [X(mxX), Y(k)], "stroke:#E1E4EA;stroke-width:1");
    var od = oddur("var(--ink)");
    s += od.def + "<path d=\"M" + x0 + " " + y0 + " L" + (X(mxX) + 18) + " " + y0 + "\" style=\"stroke:var(--ink);stroke-width:2\" marker-end=\"url(#" + od.id + ")\"/>";
    s += "<path d=\"M" + x0 + " " + y0 + " L" + x0 + " " + (Y(mxY) - 18) + "\" style=\"stroke:var(--ink);stroke-width:2\" marker-end=\"url(#" + od.id + ")\"/>";
    for(v = 0; v <= mxX + 1e-9; v++) s += txt(X(v), y0 + 16, v, {s:13, w:400, c:"var(--muted)"});
    for(k = 0; k <= mxY + 1e-9; k += sk) s += txt(x0 - 8, Y(k), thus(k), {s:13, w:400, c:"var(--muted)", a:"end"});
    s += txt(X(mxX) + 18, y0 - 14, m.xas || "Klst.", {s:13, c:"var(--muted)", a:"end"});
    s += txt(x0 + 6, Y(mxY) - 24, m.yas || "Km", {s:13, c:"var(--muted)", a:"start"});
    var LIT = ["var(--acc)", "#2563EB"];
    (m.linur || []).forEach(function(l, i){
      var lit = l.lit || LIT[i % 2], p = l.pts.map(function(q){ return [X(q[0]), Y(q[1])]; });
      s += "<polyline points=\"" + p.map(function(q){ return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" ") + "\" fill=\"none\" style=\"stroke:" + lit + ";stroke-width:3;stroke-linejoin:round;stroke-linecap:round\"/>";
      if(l.nafn){ var e = p[p.length - 1]; s += txt(e[0] + 4, e[1] - 14, l.nafn, {s:17, c:lit, halo:true}); }
    });
    (m.lesa || []).forEach(function(q){
      var P2 = [X(q[0]), Y(q[1])];
      s += L([P2[0], y0], P2, "stroke:var(--acc-dark);stroke-width:1.8;stroke-dasharray:5 4") + L([x0, P2[1]], P2, "stroke:var(--acc-dark);stroke-width:1.8;stroke-dasharray:5 4") + dot(P2, 5, "var(--acc-dark)");
    });
    return svg(W, y0 + 30, m.lab || "Línurit", s);
  };

  /* Mælieiningar í röð. Til hægri (minni eining): margfaldað. Til vinstri (stærri eining): deilt. merkt: vísar eininga sem á að lita */
  M.einingar = function(m){
    var E = m.einingar || ["km", "m", "dm", "cm", "mm"], n = E.length, bw = 62, gap = m.bil || 56, x0 = 16, y = 58, s = "";
    var od = oddur(), od2 = oddur("#2563EB");
    s += od.def + od2.def;
    E.forEach(function(e, i){
      var x = x0 + i*(bw + gap), on = (m.merkt || []).indexOf(i) !== -1;
      s += "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + bw + "\" height=\"44\" rx=\"10\" style=\"fill:" + (on ? "var(--acc-bg)" : "#fff") + ";stroke:" + (on ? "var(--acc)" : "var(--ink)") + ";stroke-width:" + (on ? 3 : 2) + "\"/>";
      s += txt(x + bw/2, y + 22, e, {s:20, c:on ? "var(--acc-dark)" : "var(--ink)"});
      if(i < n - 1){
        var stokk = (e === "km" && E[i+1] === "m") ? "1" + NB + "000" : "10", a = x + bw + 4, b = x + bw + gap - 4;
        if(m.upp !== false){ s += bogaOr([a, y + 4], [b, y + 4], 34, "var(--acc)", od) + txt((a + b)/2, y - 26, "·" + NB + stokk, {s:14, c:"var(--acc-dark)", halo:true}); }
        if(m.nidur !== false){ s += bogaOr([b, y + 40], [a, y + 40], -34, "#2563EB", od2) + txt((a + b)/2, y + 70, ":" + NB + stokk, {s:14, c:"#1E4C8A", halo:true}); }
      }
    });
    return svg(x0*2 + n*bw + (n - 1)*gap, 140, m.lab || "Mælieiningar", s);
  };

  /* =====================  6. kafli: Almenn brot og prósent  ===================== */
  var BR_GUL = "#FDE68A", BR_BLA = "#A5D8F3", BR_RAUD = "#F8B4B4", BR_GRA = "#BBE5B3";
  var BR_LITIR = {gul:BR_GUL, bla:BR_BLA, raud:BR_RAUD, gra:BR_GRA, fjol:FJOLUBLATT};
  function brLit(c){ return BR_LITIR[c] || c || BR_GUL; }
  /* Texti með broti í SVG: "{3/4}", "2{1/2}", "+{2/5}" eða "{2/3} af 600". Skilar [svg, breidd]. */
  function ftxt(x, y, t, o){
    o = o || {};
    var s = o.s || 16, c = o.c || "var(--ink)", w = o.w || 700, a = o.a || "middle";
    var hlutar = [], re = /\{([^{}\/]+)\/([^{}\/]+)\}/g, m, i = 0, str = String(t);
    while((m = re.exec(str))){ if(m.index > i) hlutar.push({t:str.slice(i, m.index)}); hlutar.push({n:m[1], d:m[2]}); i = re.lastIndex; }
    if(i < str.length) hlutar.push({t:str.slice(i)});
    var fs = Math.round(s * 0.82);
    hlutar.forEach(function(h){ h.b = h.t !== undefined ? breiddTexta(h.t, s) : Math.max(breiddTexta(h.n, fs), breiddTexta(h.d, fs)) + 6; });
    var alls = hlutar.reduce(function(p, h){ return p + h.b; }, 0), xx = a === "middle" ? x - alls/2 : (a === "end" ? x - alls : x), out = "";
    hlutar.forEach(function(h){
      if(h.t !== undefined) out += txt(xx, y, h.t.replace(/ /g, "\u00a0"), {s:s, c:c, w:w, a:"start", halo:o.halo});
      else {
        var cx = xx + h.b/2;
        out += txt(cx, y - fs*0.62, h.n, {s:fs, c:c, w:w, halo:o.halo}) + txt(cx, y + fs*0.66, h.d, {s:fs, c:c, w:w, halo:o.halo});
        out += L([xx + 1, y + 1], [xx + h.b - 1, y + 1], "stroke:" + c + ";stroke-width:1.6");
      }
      xx += h.b;
    });
    return out;
  }
  function erBrot(t){ return /\{[^{}\/]+\/[^{}\/]+\}/.test(String(t)); }

  /* Heild skipt í jafna hluta. form: "hringur" eða "rett" (radir × dalkar).
     heildir: listi yfir litaða hluta í hverri heild, t.d. [3, 2] (tvær heildir) · litir: litur hvers hluta (í stað heildir)
     lit: litur litaðra hluta · merki: texti undir hverri heild · sk: stærð reits/radíus */
  M.brotamynd = function(m){
    var form = m.form || "hringur", heildir = m.heildir || [m.litad || 0], s = "", bil = m.bil || 18, x = 6, H = 0;
    var merki = m.merki || [];
    heildir.forEach(function(lit, hi){
      var litir = !m.litir ? null : (Array.isArray(m.litir[0]) ? (m.litir[hi] || null) : (hi === 0 ? m.litir : null));
      var w, h;
      if(form === "hringur"){
        var R = m.sk || 44, C = [x + R + 2, R + 6], n = Array.isArray(m.n) ? m.n[hi] : m.n;
        for(var j = 0; j < n; j++){
          var fyll = litir ? brLit(litir[j]) : (j < lit ? brLit(m.lit) : "#fff");
          if(litir && !litir[j]) fyll = "#fff";
          s += n === 1 ? "<circle cx=\"" + C[0] + "\" cy=\"" + C[1] + "\" r=\"" + R + "\" style=\"fill:" + fyll + ";stroke:var(--ink);stroke-width:2\"/>"
                       : geiri(C, R, 90 - (j+1)*360/n, 90 - j*360/n, "fill:" + fyll + ";stroke:var(--ink);stroke-width:2;stroke-linejoin:round");
        }
        w = 2*R + 4; h = 2*R + 12;
      } else {
        var r = m.radir || 1, d = m.dalkar || (Array.isArray(m.n) ? m.n[hi] : m.n), cw = m.sk || (d > 10 ? 22 : 34), ch = m.skh || (r > 1 ? cw : 44);
        for(var c = 0; c < d; c++) for(var q = 0; q < r; q++){
          var k = c * r + q, f = litir ? (litir[k] ? brLit(litir[k]) : "#fff") : (k < lit ? brLit(m.lit) : "#fff");
          s += "<rect x=\"" + (x + c*cw) + "\" y=\"" + (6 + q*ch) + "\" width=\"" + cw + "\" height=\"" + ch + "\" style=\"fill:" + f + ";stroke:var(--ink);stroke-width:1.6\"/>";
        }
        s += "<rect x=\"" + x + "\" y=\"6\" width=\"" + (d*cw) + "\" height=\"" + (r*ch) + "\" style=\"fill:none;stroke:var(--ink);stroke-width:2.4\"/>";
        w = d*cw; h = r*ch + 6;
      }
      if(merki[hi]) s += ftxt(x + w/2, h + 26, merki[hi], {s:18, c:"var(--acc-dark)"});
      H = Math.max(H, h + (merki.length ? 50 : 8));
      x += w + bil + (m.hopur && (hi + 1) % m.hopur === 0 ? (m.hopbil || 22) : 0);
    });
    return svg(x - bil + 8, H, m.lab || "Almennt brot", s);
  };

  /* Safn: hlutir í röðum. hopar: [[fjöldi, litur], …] · dalkar: fjöldi í röð · utan: hringur um fyrsta hópinn */
  M.safn = function(m){
    var listi = [], s = "", d = m.dalkar || 6, r = m.r || 14, bil = 2*r + 10;
    m.hopar.forEach(function(g){ for(var i = 0; i < g[0]; i++) listi.push(g[1]); });
    listi.forEach(function(lit, i){
      var cx = 10 + r + (i % d) * bil, cy = 10 + r + Math.floor(i / d) * bil;
      s += "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" style=\"fill:" + brLit(lit) + ";stroke:var(--ink);stroke-width:1.8\"/>";
    });
    var radir = Math.ceil(listi.length / d), W = 20 + Math.min(d, listi.length) * bil - 10, H = 20 + radir * bil - 10;
    if(m.texti){ s += ftxt(W/2, H + 22, m.texti, {s:17, c:"var(--acc-dark)"}); H += 44; }
    return svg(W, H, m.lab || "Safn", s);
  };

  /* Strimill skiptur í n jafna hluta.
     litad: fjöldi litaðra hluta frá vinstri (eða listi af vísum) · punktad: auka hlutar með punktalínu til hægri
     ofan / nedan: [{vid, t}] texti við strik (vid í hlutum frá vinstri) · sviga: [{fra, til, t, nidri}] svigi um hluta */
  M.strimill = function(m){
    var n = m.n, aukah = m.punktad || 0, W = m.breidd || 420, pad = 26, hw = (W - 2*pad) / (n + aukah), h = m.haed || 40, s = "";
    var ofan = m.ofan || [], nedan = m.nedan || [], sv = m.sviga || [];
    var svOfan = sv.some(function(b){ return !b.nidri; }), y0 = 10 + (ofan.length ? 26 : 0) + (svOfan ? (sv.some(function(b){ return !b.nidri && erBrot(b.t); }) ? 54 : 36) : 0);
    function X(v){ return pad + v * hw; }
    var lit = Array.isArray(m.litad) ? m.litad : null;
    for(var i = 0; i < n; i++){
      var on = lit ? lit.indexOf(i) !== -1 : i < (m.litad || 0);
      s += "<rect x=\"" + X(i).toFixed(1) + "\" y=\"" + y0 + "\" width=\"" + hw.toFixed(1) + "\" height=\"" + h + "\" style=\"fill:" + (on ? brLit(m.lit) : "#fff") + ";stroke:var(--ink);stroke-width:1.6\"/>";
    }
    s += "<rect x=\"" + X(0) + "\" y=\"" + y0 + "\" width=\"" + (n*hw).toFixed(1) + "\" height=\"" + h + "\" style=\"fill:none;stroke:var(--ink);stroke-width:2.4\"/>";
    for(var k = 0; k < aukah; k++) s += "<rect x=\"" + X(n + k).toFixed(1) + "\" y=\"" + y0 + "\" width=\"" + hw.toFixed(1) + "\" height=\"" + h + "\" style=\"fill:none;stroke:#9AA6BF;stroke-width:1.6;stroke-dasharray:4 4\"/>";
    if(m.innan) m.innan.forEach(function(t, i){ if(t) s += ftxt(X(i) + hw/2, y0 + h/2 + 1, t, {s:15}); });
    ofan.forEach(function(o){ s += L([X(o.vid), y0 - 6], [X(o.vid), y0], "stroke:var(--ink);stroke-width:1.6") + ftxt(X(o.vid), y0 - 16, o.t, {s:14, w:400, c:o.c || "var(--muted)"}); });
    nedan.forEach(function(o){ s += ftxt(X(o.vid), y0 + h + 16, o.t, {s:14, w:400, c:o.c || "var(--muted)"}); });
    var Hn = y0 + h + (nedan.length ? 30 : 10);
    sv.forEach(function(b){
      var a = X(b.fra) + 3, e = X(b.til) - 3, mm = (a + e)/2, yy = b.nidri ? y0 + h + (nedan.length ? 30 : 8) : y0 - (ofan.length ? 30 : 6), dd = b.nidri ? 1 : -1;
      s += "<path d=\"M" + a.toFixed(1) + " " + yy + " q0 " + (dd*8) + " 8 " + (dd*8) + " L" + (mm - 8).toFixed(1) + " " + (yy + dd*8) + " q8 0 8 " + (dd*8) + " q0 " + (-dd*8) + " 8 " + (-dd*8) + " L" + (e - 8).toFixed(1) + " " + (yy + dd*8) + " q8 0 8 " + (-dd*8) + "\" fill=\"none\" style=\"stroke:" + (b.c || "var(--acc)") + ";stroke-width:2\"/>";
      var ty = yy + dd*(erBrot(b.t) ? 34 : 26);
      s += ftxt(mm, ty, b.t, {s:16, c:b.c || "var(--acc-dark)"});
      if(b.nidri) Hn = Math.max(Hn, ty + (erBrot(b.t) ? 26 : 14));
    });
    return svg(W, Math.round(Hn), m.lab || "Strimill", s);
  };

  /* Talnalína með brotum. nefnari: skipting hverrar heildar · til: síðasta heila talan
     hopp: fjöldi hoppa og skref: stærð hvers hopps (í teljurum) */
  M.brotalina = function(m){
    var N = m.nefnari, til = m.til || 1, W = m.breidd || 460, Lx = 24, Rx = W - 30, Y = m.hopp ? 82 : 30, s = "", od = oddur();
    function X(k){ return Lx + k / (N * til) * (Rx - Lx); }
    s += od.def + L([Lx - 8, Y], [Rx + 16, Y], "stroke:var(--acc);stroke-width:2.5");
    for(var k = 0; k <= N * til; k++){
      var heil = k % N === 0;
      s += L([X(k), Y - (heil ? 10 : 6)], [X(k), Y + (heil ? 10 : 6)], "stroke:var(--ink);stroke-width:" + (heil ? 2.2 : 1.4));
      var lab = heil ? String(k / N) : (Math.floor(k / N) ? Math.floor(k / N) : "") + "{" + (k % N) + "/" + N + "}";
      s += ftxt(X(k), Y + (heil ? 24 : 30), lab, {s:heil ? 16 : 14, w:heil ? 700 : 400, c:heil ? "var(--ink)" : "var(--muted)"});
    }
    for(var h = 0; h < (m.hopp || 0); h++){
      var a = X(h * m.skref), b = X((h + 1) * m.skref);
      s += bogaOr([a + 2, Y - 9], [b - 2, Y - 10], 44, "var(--acc)", od);
      if(h === 0 || m.allirMerki) s += ftxt((a + b)/2, Y - 54, "+{" + m.skref + "/" + N + "}", {s:15, c:"var(--acc-dark)", halo:true});
    }
    if(m.hopp) s += dot([X(m.hopp * m.skref), Y], 6, "var(--acc-dark)");
    return svg(W, Y + 56, m.lab || "Talnalína með brotum", s);
  };

  /* Brot af broti í rétthyrningi: a = [teljari, nefnari] fyrra brotsins, b = seinna brotsins.
     Lárétt: b skiptir rétthyrningnum í raðir og neðstu raðirnar eru gular. Lóðrétt: a skiptir í dálka og hluti gulu raðanna verður blár.
     stig: 1 = aðeins b, 2 = allt */
  M.brotsinnumbrot = function(m){
    var a = m.a, b = m.b, stig = m.stig || 2, d = stig === 1 ? 1 : a[1], r = b[1], cw = (m.sk || (a[1] > 4 ? 30 : 40)) * (stig === 1 ? a[1] : 1), ch = Math.max(20, Math.min(34, 170 / r));
    var x0 = 48, y0 = 10, W = x0 + Math.max(d*cw, 80) + 30, s = "";
    for(var q = 0; q < r; q++) for(var c = 0; c < d; c++){
      var gult = q >= r - b[0], blatt = stig > 1 && gult && c < a[0];
      s += "<rect x=\"" + (x0 + c*cw) + "\" y=\"" + (y0 + q*ch) + "\" width=\"" + cw + "\" height=\"" + ch + "\" style=\"fill:" + (blatt ? BR_BLA : (gult ? BR_GUL : "#fff")) + ";stroke:var(--ink);stroke-width:1.4\"/>";
    }
    s += "<rect x=\"" + x0 + "\" y=\"" + y0 + "\" width=\"" + (d*cw) + "\" height=\"" + (r*ch) + "\" style=\"fill:none;stroke:var(--ink);stroke-width:2.4\"/>";
    var yb = y0 + (r - b[0])*ch, ye = y0 + r*ch;
    s += "<path d=\"M" + (x0 - 6) + " " + (yb + 2) + " q-7 0 -7 7 L" + (x0 - 13) + " " + ((yb + ye)/2 - 6) + " q0 6 -6 6 q6 0 6 6 L" + (x0 - 13) + " " + (ye - 9) + " q0 7 7 7\" fill=\"none\" style=\"stroke:var(--acc);stroke-width:2\"/>";
    s += ftxt(x0 - 32, (yb + ye)/2, "{" + b[0] + "/" + b[1] + "}", {s:16, c:"var(--acc-dark)"});
    var H = y0 + r*ch + 10;
    if(m.texti){ s += ftxt(x0 + d*cw/2, H + 18, m.texti, {s:16, c:"var(--acc-dark)"}); H += 44; }
    return svg(W, H, m.lab || "Brot af broti", s);
  };

  /* Rúðunet með 100 reitum. litir: [[fjöldi, litur], …] litað dálk fyrir dálk frá vinstri (efst niður)
     reitir: [vísir, …] eða {vísir: litur} í stað litir · eitt: merki við einn reit (t.d. "1%") · texti undir */
  M.prosentunet = function(m){
    var c = m.sk || 15, y0 = 8, s = "", lit = {}, k = 0;
    var W = Math.max(16 + 10*c, m.texti ? breiddTexta(m.texti, 16) + 16 : 0), x0 = (W - 10*c) / 2;
    (m.litir || []).forEach(function(g){ for(var i = 0; i < g[0]; i++){ lit[k] = brLit(g[1]); k++; } });
    if(m.reitir) (Array.isArray(m.reitir) ? m.reitir : Object.keys(m.reitir)).forEach(function(v){ lit[Number(v)] = Array.isArray(m.reitir) ? BR_BLA : brLit(m.reitir[v]); });
    if(m.eitt) lit[9] = BR_BLA;
    for(var col = 0; col < 10; col++) for(var row = 0; row < 10; row++){
      var i = col * 10 + row;
      s += "<rect x=\"" + (x0 + col*c) + "\" y=\"" + (y0 + row*c) + "\" width=\"" + c + "\" height=\"" + c + "\" style=\"fill:" + (lit[i] || "#fff") + ";stroke:#5B6478;stroke-width:0.8\"/>";
    }
    s += "<rect x=\"" + x0 + "\" y=\"" + y0 + "\" width=\"" + (10*c) + "\" height=\"" + (10*c) + "\" style=\"fill:none;stroke:var(--ink);stroke-width:2\"/>";
    var H = y0 + 10*c + 8;
    if(m.eitt){ s += L([x0 + c/2, y0 + 10*c], [x0 + c/2, H + 10], "stroke:var(--acc-dark);stroke-width:1.5") + txt(x0 + c/2 + 6, H + 12, m.eitt, {s:14, c:"var(--acc-dark)", a:"start"}); H += 22; }
    if(m.texti){ s += ftxt(W/2, H + 16, m.texti, {s:16, c:"var(--acc-dark)"}); H += 34; }
    return svg(W, H, m.lab || "Rúðunet með 100 reitum", s);
  };

  /* Talnalína frá 0 til 1 með hundraðshlutum. gildi: [{p:30, leynd:["brot","tug","pro"]}] */
  M.prosentulina = function(m){
    var W = m.breidd || 520, Lx = 110, Rx = W - 24, gildi = m.gildi || [], s = "", Y = gildi.length ? 168 : 30;
    function X(p){ return Lx + p / 100 * (Rx - Lx); }
    var rodY = [36, 82, 128], heiti = ["Almenn brot", "Tugabrot", "Prósent"];
    if(gildi.length) heiti.forEach(function(h, i){ s += txt(8, rodY[i], h, {s:13, w:400, c:"var(--muted)", a:"start"}); });
    gildi.forEach(function(g){
      var x = X(g.p), lv = g.leynd || [], tug = (g.p / 100).toFixed(2).replace(".", ",");
      var gildin = ["{" + g.p + "/100}", tug, g.p + "%"], nofn = ["brot", "tug", "pro"];
      s += L([x, rodY[0] + 18], [x, Y - 10], "stroke:var(--ink);stroke-width:1.4");
      nofn.forEach(function(nf, i){
        var bw = 54, bh = i === 0 ? 40 : 30, leynt = lv.indexOf(nf) !== -1;
        s += "<rect x=\"" + (x - bw/2) + "\" y=\"" + (rodY[i] - bh/2) + "\" width=\"" + bw + "\" height=\"" + bh + "\" rx=\"4\" style=\"fill:" + (leynt ? "var(--acc-bg)" : "#fff") + ";stroke:var(--ink);stroke-width:1.5\"/>";
        s += leynt ? txt(x, rodY[i] + 1, "?", {s:17, c:"var(--acc-dark)"}) : ftxt(x, rodY[i] + 1, gildin[i], {s:i === 0 ? 15 : 15});
      });
      s += "<path d=\"M" + (x - 5) + " " + (Y - 12) + " L" + x + " " + (Y - 4) + " L" + (x + 5) + " " + (Y - 12) + "\" fill=\"none\" style=\"stroke:var(--ink);stroke-width:1.6\"/>";
    });
    s += L([Lx, Y], [Rx, Y], "stroke:var(--acc);stroke-width:2.5");
    for(var p = 0; p <= 100; p++){
      var st = p % 10 === 0 ? 9 : (p % 5 === 0 ? 6 : 4);
      s += L([X(p), Y - st], [X(p), Y + st], "stroke:var(--ink);stroke-width:" + (p % 50 === 0 ? 2 : 1));
    }
    [[0, "0"], [50, "0,50"], [100, "1"]].forEach(function(t){ s += txt(X(t[0]), Y + 24, t[1], {s:14, w:400, c:"var(--muted)"}); });
    return svg(W, Y + 40, m.lab || "Talnalína frá 0 til 1", s);
  };


  /* ---------- 7. kafli: Reikningur ---------- */

  /* Samlagning eða frádráttur settur upp eins og í bókinni.
     a, b, svar: strengir með jafn marga aukastafi, t.d. "4,50" og "1,75". adgerd: "+" eða "−"
     geymt: {sæti: "1"} eða {sæti: "10"} – sæti talið frá hægri (0 er aftasti tölustafurinn)
     lan: [sæti] tölustafir í a sem er strikað yfir af því að tekið er til láns
     vidbot: [fjöldi aftustu tölustafa í a, í b] sem bætt var við (núll fyrir aftan kommu)
     dalkur: sæti sem er merkt · syna: hve margir tölustafir svarsins sjást (frá hægri) */
  M.lodrett = function(m){
    function reitir(str){
      var ut = [], saeti = 0, t = thus(str).split("").reverse();
      t.forEach(function(ch){ if(/\d/.test(ch)) ut.push({ch:ch, s:saeti++}); else ut.push({ch:ch === "," ? "," : "", bil:true}); });
      return ut;
    }
    var A = reitir(m.a), B = reitir(m.b), S = reitir(m.svar || ""), n = Math.max(A.length, B.length, S.length);
    var lengst = [A, B, S].sort(function(x, y){ return y.length - x.length; })[0];
    function rod(r, cls, merki, teg){
      var h = "";
      for(var i = n - 1; i >= 0; i--){
        var c = r[i], bil = lengst[i] && lengst[i].bil, k = [bil ? "b" : ""], t = c ? c.ch : "";
        if(c && !c.bil){
          if(teg === "a" && (m.lan || []).indexOf(c.s) !== -1) k.push("lan");
          if(teg === "a" && m.vidbot && c.s < m.vidbot[0]) k.push("vid");
          if(teg === "b" && m.vidbot && c.s < m.vidbot[1]) k.push("vid");
          if(teg === "s" && m.syna !== undefined && c.s >= m.syna) t = "";
        }
        if(teg === "s" && c && c.bil && m.syna !== undefined && !(r[i + 1] && r[i + 1].s < m.syna)) t = "";
        if(teg !== "g" && m.dalkur !== undefined && lengst[i] && lengst[i].s === m.dalkur) k.push("merkt");
        h += "<td class=\"" + k.join(" ").trim() + "\">" + t + "</td>";
      }
      return "<tr" + (cls ? " class=\"" + cls + "\"" : "") + "><td class=\"f\">" + (merki || "") + "</td>" + h + "</tr>";
    }
    var h = "<table class=\"lodrett\" aria-label=\"Dæmið sett upp\">";
    if(m.geymt) h += rod(lengst.map(function(c){ return {ch: c.bil ? "" : (m.geymt[c.s] || ""), s:c.s, bil:c.bil}; }), "g", "", "g");
    h += rod(A, "", "", "a") + rod(B, "", m.adgerd, "b");
    if(m.svar) h += rod(S, "sv", "", "s");
    return h + "</table>";
  };

  /* Dæmi með mörgum liðum: bogar með númerum sýna í hvaða röð er reiknað, eins og í upprifjun bókarinnar.
     lidir: ["68","−","(18","−","14)"] · bogar: [[2,4],[0,"b1"]] þar sem "b1" er bogi númer 1 */
  M.bogar = function(m){
    var S = m.s || 25, x = 14, mid = [], h = "", dyp = 0, B = [];
    m.lidir.forEach(function(t, i){
      var tala = /\d|x|_/.test(t), w = String(t).replace(/_/g, "").length * S * 0.58 + (tala ? 6 : 14);
      if(/^\(/.test(t)) x += 2;
      mid.push(x + w/2 + (/^\(/.test(t) ? 4 : /\)$/.test(t) ? -4 : 0));
      h += txt(x + w/2, 24, MYNDIR_FMT(t), {s:S});
      x += w;
    });
    var fjoldi = m.syna === undefined ? m.bogar.length : m.syna;
    m.bogar.forEach(function(b, k){
      function pkt(r){ return typeof r === "string" ? B[Number(r.slice(1)) - 1] : {x:mid[r], y:44, dypt:0}; }
      var p = pkt(b[0]), q = pkt(b[1]), d = Math.max(p.dypt, q.dypt) + 1, y = 34 + d*36, cx = (p.x + q.x)/2;
      B.push({x:cx, y:y + 11, dypt:d});
      if(k >= fjoldi) return;
      dyp = Math.max(dyp, d);
      var on = m.merkt === k + 1, lit = on ? "var(--acc)" : "#59647A";
      h += "<path d=\"M" + p.x.toFixed(1) + " " + p.y + " C" + p.x.toFixed(1) + " " + y + " " + (p.x + 4).toFixed(1) + " " + y + " " + cx.toFixed(1) + " " + y +
           " C" + (q.x - 4).toFixed(1) + " " + y + " " + q.x.toFixed(1) + " " + y + " " + q.x.toFixed(1) + " " + q.y + "\" fill=\"none\" style=\"stroke:" + lit + ";stroke-width:2.2\"/>";
      h += "<circle cx=\"" + cx.toFixed(1) + "\" cy=\"" + y + "\" r=\"11\" style=\"fill:" + (on ? "var(--acc)" : "#fff") + ";stroke:" + lit + ";stroke-width:2\"/>" + txt(cx, y + 1, k + 1, {s:14, c:on ? "#fff" : "var(--ink)"});
    });
    return svg(Math.ceil(x + 14), dyp ? 34 + dyp*36 + 18 : 46, "Röð reikniaðgerðanna", h);
  };

  /* Töflureiknir: dalkar ["A","B"], radir [[…]] (strengur í stað lista = fyrirsögn yfir alla röðina),
     merkt ["B4"] er reiturinn sem fjallað er um, ljos ["B3"] eru reitir sem formúlan notar */
  M.toflureiknir = function(m){
    var fyrsta = m.fyrsta || 1, merkt = m.merkt || [], ljos = m.ljos || [];
    function dalkur(d){ return merkt.some(function(r){ return r.charAt(0) === d; }); }
    function rod(n){ return merkt.some(function(r){ return Number(r.slice(1)) === n; }); }
    var h = "<table class=\"treiknir\" aria-label=\"Töflureiknir\"><tr><th></th>" + m.dalkar.map(function(d){ return "<th" + (dalkur(d) ? " class=\"on\"" : "") + ">" + d + "</th>"; }).join("") + "</tr>";
    m.radir.forEach(function(r, i){
      var n = fyrsta + i;
      h += "<tr><th" + (rod(n) ? " class=\"on\"" : "") + ">" + n + "</th>";
      if(!Array.isArray(r)) h += "<td class=\"m\" colspan=\"" + m.dalkar.length + "\"><b>" + r + "</b></td>";
      else r.forEach(function(v, j){
        var id = m.dalkar[j] + n, k = [];
        if(/^[−\d]/.test(v)) k.push("t");
        if(merkt.indexOf(id) !== -1) k.push("on"); else if(ljos.indexOf(id) !== -1) k.push("ljos");
        h += "<td class=\"" + k.join(" ") + "\">" + (/^=/.test(v) ? String(v).replace(/ /g, "") : MYNDIR_FMT(v)) + "</td>";
      });
      h += "</tr>";
    });
    return h + "</table>";
  };

  /* Hitamælar: tveir og tveir saman, por [{fra:-2, til:5}], eins og í sýnidæmi bókarinnar */
  M.hitamaelar = function(m){
    var lag = m.lag === undefined ? -10 : m.lag, ha = m.ha === undefined ? 10 : m.ha, U = m.sk || 7, y0 = 26, B = 126, h = "", id = "hm" + Math.floor(Math.random()*1e6);
    function Y(v){ return y0 + (ha - v) * U; }
    var botn = Y(lag) + 14;
    h += "<defs><marker id=\"" + id + "\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M1 1L9 5L1 9z\" style=\"fill:var(--acc)\"/></marker></defs>";
    m.por.forEach(function(p, i){
      var X = 34 + i * (B + 46);
      [p.fra, p.til].forEach(function(v, k){
        var x = X + k * 62;
        h += "<rect x=\"" + x + "\" y=\"6\" width=\"57\" height=\"" + (botn + 12) + "\" rx=\"9\" style=\"fill:#E3F2FB;stroke:#8FBAD6;stroke-width:1.5\"/>";
        for(var t = lag; t <= ha; t++){ var st = t % 5 === 0; h += L([x + 32 - (st ? 7 : 4), Y(t)], [x + 32, Y(t)], "stroke:var(--ink);stroke-width:" + (st ? 1.6 : 1)); if(st) h += txt(x + 22, Y(t), t < 0 ? "−" + (-t) : t, {s:11, w:400, a:"end"}); }
        h += "<rect x=\"" + (x + 35) + "\" y=\"" + (y0 - 8) + "\" width=\"9\" height=\"" + (botn - y0 + 8) + "\" rx=\"4\" style=\"fill:#fff;stroke:#8FBAD6;stroke-width:1\"/>";
        if(v !== null){
          h += "<rect x=\"" + (x + 36) + "\" y=\"" + Y(v) + "\" width=\"7\" height=\"" + (botn - Y(v)) + "\" style=\"fill:#D92B2B\"/>";
        }
        h += "<circle cx=\"" + (x + 39.5) + "\" cy=\"" + (botn + 3) + "\" r=\"7\" style=\"fill:#D92B2B\"/>";
        if(v === null) h += txt(x + 28, Y((lag + ha)/2), "?", {s:30, c:"var(--acc-dark)", halo:true});
      });
      if(p.til !== null && p.or !== false){
        h += L([X - 14, Y(p.fra)], [X + 43, Y(p.fra)], "stroke:var(--ink);stroke-width:1.6") + L([X - 14, Y(p.til)], [X + 105, Y(p.til)], "stroke:var(--ink);stroke-width:1.6");
        h += L([X - 14, Y(p.fra)], [X - 14, Y(p.til) + (p.til > p.fra ? 1 : -1)], "stroke:var(--acc);stroke-width:2.6").replace("/>", " marker-end=\"url(#" + id + ")\"/>");
      }
      if(p.t) h += txt(X + 59, botn + 38, p.t, {s:17, c:"var(--acc-dark)"});
    });
    return svg(34 + m.por.length * (B + 46) - 40, botn + (m.por.some(function(p){ return p.t; }) ? 52 : 24), "Hitamælar", h);
  };

  /* Punktar í röðum: sýnir víxlreglu og dreifireglu. skipt: fjöldi dálka í fyrri lit · snua: litirnir í öfugri röð */
  M.punktar = function(m){
    var r = 9, b = 26, h = "", W = m.d * b + 20, i, j;
    for(i = 0; i < m.r; i++) for(j = 0; j < m.d; j++) h += "<circle cx=\"" + (10 + b/2 + j*b) + "\" cy=\"" + (8 + b/2 + i*b) + "\" r=\"" + r + "\" style=\"fill:" + (m.skipt !== undefined && (j >= m.skipt) !== !!m.snua ? "#2E7FC1" : "#E07A2F") + "\"/>";
    var y = 8 + m.r * b + 16;
    if(m.texti){ h += txt(Math.max(W, 90)/2, y, m.texti, {s:18}); }
    return svg(Math.max(W, 90), y + (m.texti ? 14 : 0), m.r + " raðir með " + m.d + " punktum", h);
  };

  /* ---------- 8. kafli: Mynstur og algebra ---------- */

  /* Hnitakerfi eða rúðunet (asar:false).
     x: [lægsta, hæsta] · y: [lægsta, hæsta] · sk: stærð reits
     myndir: [{pts:[[x,y],…], nofn:["A","B","C"], ny:true}] – ny: myndin eftir flutning (blá og bókstafirnir merktir: A¹)
             lit: annar litur · auð:true – aðeins útlínur · dauf:true – daufari útlínur
     punktar: [{p:[x,y], t:"A", dx, dy, lit, r}]
     leid: [{fra, til, t:["5","3"]}] – örvar eftir rúðunetinu, fyrst lárétt og svo lóðrétt, með fjölda reita. vid: hvar tölurnar eru á örvunum (0–1)
     strik: [{fra, til, t, or:true, heilt:true, lit, dx, dy}] – strikalína milli punkta
     spegill: "x", "y" eða [[x,y],[x,y]] · spegillT: texti við spegilásinn
     snun: [{um:[0,0], fra:[x,y], horn:180, r, t}] – bogin ör, rangsælis ef hornið er pósitíft
     texti: myndatexti undir myndinni · smella:true – hægt er að smella á punkta (sjá smellanleg) */
  M.hnitakerfi = function(m){
    var X = m.x || [-6, 6], Y = m.y || [-5, 5], sk = m.sk || 22, asar = m.asar !== false, s = "", i;
    var pl = asar ? 14 : 8, pr = asar ? 28 : 8, pt = asar ? 28 : 8, pb = asar ? 14 : 8;
    var W = (X[1] - X[0]) * sk + pl + pr, H = (Y[1] - Y[0]) * sk + pt + pb;
    function f(p){ return [pl + (p[0] - X[0]) * sk, pt + (Y[1] - p[1]) * sk]; }
    var od = oddur("var(--ink)"), or = oddur(), myndir = m.myndir || [];
    s += od.def + or.def;
    if(m.smella) s += "<rect x=\"0\" y=\"0\" width=\"" + W + "\" height=\"" + H + "\" style=\"fill:#fff\"/>";
    myndir.forEach(function(g){ if(!g.aud) s += poly(g.pts.map(f), "fill:" + (g.lit || (g.ny ? BLATT : GULT)) + ";stroke:none"); });
    for(i = X[0]; i <= X[1]; i++) s += L(f([i, Y[0]]), f([i, Y[1]]), "stroke:" + RUDA + ";stroke-width:1.2");
    for(i = Y[0]; i <= Y[1]; i++) s += L(f([X[0], i]), f([X[1], i]), "stroke:" + RUDA + ";stroke-width:1.2");
    if(asar){
      var o0 = f([0, 0]), xa = f([X[1], 0]), ya = f([0, Y[1]]), hv = sk >= 19 ? 1 : 2, fs = Math.max(10, Math.min(13, sk * 0.56));
      s += L(f([X[0], 0]), [xa[0] + 14, xa[1]], "stroke:var(--ink);stroke-width:2").replace("/>", " marker-end=\"url(#" + od.id + ")\"/>");
      s += L(f([0, Y[0]]), [ya[0], ya[1] - 14], "stroke:var(--ink);stroke-width:2").replace("/>", " marker-end=\"url(#" + od.id + ")\"/>");
      for(i = X[0]; i <= X[1]; i++) if(i !== 0){ var a = f([i, 0]); s += L([a[0], a[1] - 3], [a[0], a[1] + 3], "stroke:var(--ink);stroke-width:1.4"); if(i % hv === 0) s += txt(a[0] - (i < 0 ? 2 : 0), a[1] + 5 + fs * 0.7, i < 0 ? "−" + (-i) : i, {s:fs, w:400, c:"var(--muted)", halo:true}); }
      for(i = Y[0]; i <= Y[1]; i++) if(i !== 0){ var b = f([0, i]); s += L([b[0] - 3, b[1]], [b[0] + 3, b[1]], "stroke:var(--ink);stroke-width:1.4"); if(i % hv === 0) s += txt(b[0] - 6, b[1] + 0.5, i < 0 ? "−" + (-i) : i, {s:fs, w:400, c:"var(--muted)", a:"end", halo:true}); }
      s += txt(xa[0] + 19, xa[1] - 12, "_x_", {s:15, w:400}) + txt(ya[0] + 12, ya[1] - 15, "_y_", {s:15, w:400});
    }
    if(m.spegill){
      var sp = m.spegill === "y" ? [[0, Y[0]], [0, Y[1]]] : m.spegill === "x" ? [[X[0], 0], [X[1], 0]] : m.spegill;
      s += L(f(sp[0]), f(sp[1]), "stroke:var(--acc);stroke-width:4;stroke-linecap:round");
      if(m.spegillT){ var st = f(m.spegillT.p); s += txt(st[0], st[1], m.spegillT.t || "spegilás", {s:14, c:"var(--acc-dark)", halo:true, a:m.spegillT.a || "start"}); }
    }
    myndir.forEach(function(g){
      s += poly(g.pts.map(f), "fill:none;stroke:" + (g.dauf ? "#8A94A8" : "var(--ink)") + ";stroke-width:" + (g.dauf ? 1.6 : 2.2) + ";stroke-linejoin:round" + (g.dauf ? ";stroke-dasharray:5 4" : ""));
    });
    (m.strik || []).forEach(function(k){
      var p = f(k.fra), q = f(k.til), l = L(p, q, "stroke:" + (k.lit || "var(--acc)") + ";stroke-width:2.2" + (k.heilt ? "" : ";stroke-dasharray:5 4"));
      s += k.or ? l.replace("/>", " marker-end=\"url(#" + or.id + ")\"/>") : l;
      if(k.t) s += txt((p[0] + q[0]) / 2 + (k.dx || 0), (p[1] + q[1]) / 2 + (k.dy === undefined ? -11 : k.dy), k.t, {s:15, c:"var(--acc-dark)", halo:true});
    });
    (m.leid || []).forEach(function(k){
      var p = k.fra, h = [k.til[0], p[1]], q = k.til, t = k.t || [Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])], vid = k.vid || [0.5, 0.5];
      function ord(a1, b1){ return L(a1, b1, "stroke:var(--acc);stroke-width:2.8").replace("/>", " marker-end=\"url(#" + or.id + ")\"/>"); }
      if(h[0] !== p[0]){ var a1 = f(p), b1 = f(h); s += ord(a1, b1) + txt(a1[0] + (b1[0] - a1[0]) * vid[0], a1[1] + (k.undir ? 13 : -11), t[0], {s:15, c:"var(--acc-dark)", halo:true}); }
      if(q[1] !== h[1]){ var a2 = f(h), b2 = f(q), hl = k.vinstri ? -1 : 1; s += ord(a2, b2) + txt(a2[0] + hl * (6 + breiddTexta(t[1], 15) / 2 + 2), a2[1] + (b2[1] - a2[1]) * vid[1], t[1], {s:15, c:"var(--acc-dark)", halo:true}); }
    });
    (m.snun || []).forEach(function(k){
      var c = k.um || [0, 0], dx = k.fra[0] - c[0], dy = k.fra[1] - c[1], r = k.r || Math.sqrt(dx*dx + dy*dy), a0 = Math.atan2(dy, dx), h = k.horn * Math.PI / 180, n = 36, pts = [];
      var stytt = 7 / (r * sk) * (h > 0 ? 1 : -1);
      for(var j = 0; j <= n; j++){ var v = a0 + (h - stytt) * j / n; pts.push(f([c[0] + r * Math.cos(v), c[1] + r * Math.sin(v)])); }
      s += "<path d=\"M" + pts.map(function(p){ return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") + "\" fill=\"none\" style=\"stroke:var(--acc);stroke-width:2.4;stroke-dasharray:6 4\" marker-end=\"url(#" + or.id + ")\"/>";
      if(k.t){ var vm = a0 + h * (k.vid || 0.5), rm = r + 13 / sk, tp = f([c[0] + rm * Math.cos(vm), c[1] + rm * Math.sin(vm)]); s += txt(tp[0] + (k.dx || 0), tp[1] + (k.dy || 0), k.t, {s:15, c:"var(--acc-dark)", halo:true}); }
      s += dot(f(c), 5, "var(--acc)");
    });
    myndir.forEach(function(g){
      var S = g.pts.map(f), cen = mid(S);
      if(g.nofn) S.forEach(function(p, i){
        s += dot(p, 3.4, g.dauf ? "#8A94A8" : "var(--ink)");
        if(!g.nofn[i]) return;
        var u = utfra(p, cen, 14); s += txt(u[0], u[1], g.nofn[i] + (g.ny ? "¹" : ""), {s:16, halo:true, c:g.dauf ? "#59647A" : "var(--ink)"});
      });
    });
    (m.punktar || []).forEach(function(k){
      var p = f(k.p); s += dot(p, k.r || 5, k.lit || "var(--acc)");
      if(k.t) s += txt(p[0] + (k.dx === undefined ? 12 : k.dx), p[1] + (k.dy === undefined ? -12 : k.dy), k.t, {s:16, halo:true, c:k.c || "var(--ink)"});
    });
    if(m.texti){ s += txt(pl + (X[1] - X[0]) * sk / 2, H + 12, m.texti, {s:16, c:"var(--acc-dark)"}); H += 26; }
    var ut = svg(Math.round(W), Math.round(H), m.lab || (asar ? "Hnitakerfi" : "Rúðunet"), s);
    if(m.smella) ut = ut.replace("<svg ", "<svg data-hk='" + JSON.stringify({pl:pl, pt:pt, sk:sk, x:X, y:Y}) + "' tabindex=\"0\" style=\"cursor:crosshair;touch-action:manipulation\" ");
    return ut;
  };

  /* Gerir hnitakerfi með smella:true (og spjöld með tölum) virkt. fall([x, y]) er kallað þegar smellt er á punkt í rúðunetinu.
     Á lyklaborði færa örvalyklarnir bendilinn og Enter velur punktinn. Skilar {el, merkja}. */
  M.smellanleg = function(rot, fall){
    /* Spjöld með tölum (talnaspjold): fall([sæti spjaldsins]) er kallað þegar smellt er á spjald */
    var spjold = rot.querySelectorAll("button[data-spjald]");
    if(spjold.length){
      Array.prototype.forEach.call(spjold, function(b){ b.addEventListener("click", function(){ fall([Number(b.getAttribute("data-spjald"))]); }); });
      return {el:spjold[0], merkja:function(v){
        var b = rot.querySelector("button[data-spjald=\"" + v[0] + "\"]");
        b.classList.remove("rangt"); void b.offsetWidth; b.classList.add("rangt");
        setTimeout(function(){ b.classList.remove("rangt"); }, 1200);
      }};
    }
    var el = rot.querySelector("svg[data-hk]");
    if(!el) return null;
    var g = JSON.parse(el.getAttribute("data-hk")), NS = "http://www.w3.org/2000/svg", stada = null;
    var hr = document.createElementNS(NS, "circle");
    hr.setAttribute("r", 8); hr.setAttribute("style", "fill:var(--acc);fill-opacity:.25;stroke:var(--acc);stroke-width:2.5;pointer-events:none;visibility:hidden");
    el.appendChild(hr);
    function syna(p){
      stada = p;
      hr.setAttribute("cx", g.pl + (p[0] - g.x[0]) * g.sk); hr.setAttribute("cy", g.pt + (g.y[1] - p[1]) * g.sk);
      hr.style.visibility = "visible";
    }
    function lesa(e){
      var r = el.getBoundingClientRect(), vb = el.viewBox.baseVal;
      var px = (e.clientX - r.left) / r.width * vb.width, py = (e.clientY - r.top) / r.height * vb.height;
      var x = Math.round((px - g.pl) / g.sk) + g.x[0], y = g.y[1] - Math.round((py - g.pt) / g.sk);
      return [Math.max(g.x[0], Math.min(g.x[1], x)), Math.max(g.y[0], Math.min(g.y[1], y))];
    }
    el.addEventListener("pointermove", function(e){ if(e.pointerType !== "touch") syna(lesa(e)); });
    el.addEventListener("pointerleave", function(){ hr.style.visibility = "hidden"; });
    el.addEventListener("click", function(e){ var p = lesa(e); syna(p); fall(p); });
    el.addEventListener("keydown", function(e){
      var d = {ArrowLeft:[-1, 0], ArrowRight:[1, 0], ArrowUp:[0, 1], ArrowDown:[0, -1]}[e.key];
      if(d){
        e.preventDefault();
        var p = stada || [0, 0], q = stada ? [p[0] + d[0], p[1] + d[1]] : p;
        syna([Math.max(g.x[0], Math.min(g.x[1], q[0])), Math.max(g.y[0], Math.min(g.y[1], q[1]))]);
      } else if((e.key === "Enter" || e.key === " ") && stada){ e.preventDefault(); fall(stada); }
    });
    /* merkja(p): rauður kross þar sem smellt var á rangan stað */
    return {el:el, merkja:function(p){
      var x = g.pl + (p[0] - g.x[0]) * g.sk, y = g.pt + (g.y[1] - p[1]) * g.sk, k = document.createElementNS(NS, "path");
      k.setAttribute("d", "M" + (x - 6) + " " + (y - 6) + "L" + (x + 6) + " " + (y + 6) + "M" + (x + 6) + " " + (y - 6) + "L" + (x - 6) + " " + (y + 6));
      k.setAttribute("style", "stroke:#B42318;stroke-width:3;stroke-linecap:round;pointer-events:none"); el.insertBefore(k, hr);
    }};
  };

  /* Mynstur fyrir myndaröð. Hvert fall skilar hlutunum í mynd n:
     r: reitir [x, y, teg] · e: eldspýtur [x1, y1, x2, y2, teg] · b: borð [x, y] · s: stólar [x, y, teg]
     teg: "n" er það sem bætist við í þessari mynd, "f" er fasti hlutinn sem er eins í öllum myndunum, "g" gras */
  var MYNSTUR = {
    /* 4 · n + 1: miðja og fjórir armar */
    plus:function(n){ var r = [[0, 0, "f"]]; for(var i = 1; i <= n; i++) [[i,0],[-i,0],[0,i],[0,-i]].forEach(function(p){ r.push([p[0], p[1], i === n ? "n" : ""]); }); return {r:r}; },
    /* 3 · n + 1: miðja og þrír armar */
    te:function(n){ var r = [[0, 0, "f"]]; for(var i = 1; i <= n; i++) [[i,0],[-i,0],[0,-i]].forEach(function(p){ r.push([p[0], p[1], i === n ? "n" : ""]); }); return {r:r}; },
    /* 2 · n */
    tvaerradir:function(n){ var r = []; for(var i = 0; i < n; i++) r.push([i, 0, i === n - 1 ? "n" : ""], [i, 1, i === n - 1 ? "n" : ""]); return {r:r}; },
    /* 2 · n + 3: botn með þremur reitum og tveir armar upp */
    u:function(n){ var r = [[0,0,"f"],[1,0,"f"],[2,0,"f"]]; for(var i = 1; i <= n; i++) r.push([0, i, i === n ? "n" : ""], [2, i, i === n ? "n" : ""]); return {r:r}; },
    /* 2 · n − 1: horn með tveimur jafn löngum örmum */
    horn:function(n){ var r = [[0, 0, n === 1 ? "n" : ""]]; for(var i = 1; i < n; i++) r.push([i, 0, i === n - 1 ? "n" : ""], [0, i, i === n - 1 ? "n" : ""]); return {r:r}; },
    /* n · n: ferningstölur */
    ferningur:function(n){ var r = []; for(var i = 0; i < n; i++) for(var j = 0; j < n; j++) r.push([i, j, i === n - 1 || j === n - 1 ? "n" : ""]); return {r:r}; },
    /* n · (n + 1) */
    rettn:function(n){ var r = []; for(var i = 0; i < n + 1; i++) for(var j = 0; j < n; j++) r.push([i, j, i === n || j === n - 1 ? "n" : ""]); return {r:r}; },
    /* n · (n + 1) : 2 */
    stigi:function(n){ var r = []; for(var i = 0; i < n; i++) for(var j = 0; j <= i; j++) r.push([i, j, i === n - 1 ? "n" : ""]); return {r:r}; },
    /* 4 · n + 4 hellur utan um ferningslaga grasflöt */
    hellur:function(n){ var r = []; for(var i = 0; i <= n + 1; i++) for(var j = 0; j <= n + 1; j++) r.push([i, j, i > 0 && i <= n && j > 0 && j <= n ? "g" : "h"]); return {r:r}; },
    /* 2 · n + 2 stólar við n borð */
    stolar:function(n){ var b = [], s = [[-1, 0, "f"], [n, 0, "f"]]; for(var i = 0; i < n; i++){ b.push([i, 0]); s.push([i, 1, i === n - 1 ? "n" : ""], [i, -1, i === n - 1 ? "n" : ""]); } return {b:b, s:s}; },
    /* 3 · n + 1 eldspýta: ferningar í röð */
    eldferningar:function(n){ var e = [[0,0,0,1,"f"]]; for(var i = 0; i < n; i++){ var t = i === n - 1 ? "n" : ""; e.push([i,1,i+1,1,t],[i+1,1,i+1,0,t],[i,0,i+1,0,t]); } return {e:e}; },
    /* 2 · n + 1 eldspýta: þríhyrningar í röð */
    eldthrihyrningar:function(n){
      var h = Math.sqrt(3)/2, e = [[0, 0, 0.5, h, "f"]];
      for(var i = 0; i < n; i++){
        var t = i === n - 1 ? "n" : "", x = i/2;
        if(i % 2 === 0) e.push([x, 0, x + 1, 0, t], [x + 0.5, h, x + 1, 0, t]);
        else e.push([x, h, x + 1, h, t], [x + 0.5, 0, x + 1, h, t]);
      }
      return {e:e};
    },
    /* 5 · n + 1 eldspýta: sexhyrningar í röð */
    eldsexhyrningar:function(n){
      var h = Math.sqrt(3)/2, e = [[0, 0.5, 0, -0.5, "f"]];
      for(var i = 0; i < n; i++){
        var t = i === n - 1 ? "n" : "", x = i * 2*h;
        e.push([x, 0.5, x + h, 1, t], [x + h, 1, x + 2*h, 0.5, t], [x + 2*h, 0.5, x + 2*h, -0.5, t], [x + 2*h, -0.5, x + h, -1, t], [x + h, -1, x, -0.5, t]);
      }
      return {e:e};
    },
    /* 4 · n: stakir ferningar */
    eldstakir:function(n){ var e = []; for(var i = 0; i < n; i++){ var t = i === n - 1 ? "n" : "", x = i*1.45; e.push([x,0,x,1,t],[x,1,x+1,1,t],[x+1,1,x+1,0,t],[x,0,x+1,0,t]); } return {e:e}; }
  };
  M.mynsturFjoldi = function(heiti, n){ var g = MYNSTUR[heiti](n); return (g.r ? g.r.filter(function(x){ return x[2] !== "g"; }).length : 0) + (g.e ? g.e.length : 0) + (g.s ? g.s.length : 0); };

  /* Myndaröð (myndtölur). mynstur: heiti úr MYNSTUR · nr: númer myndanna, t.d. [1,2,3]
     merkja: "n" litar það sem bætist við · "f" litar fasta hlutann · sk: stærð reits · punktar:true – „…“ aftast */
  M.myndarod = function(m){
    var sk = m.sk || 22, bil = m.bil || 34, x = 10, s = "", hlutar = [], H = 0;
    (m.nr || [1, 2, 3]).forEach(function(n){
      var g = MYNSTUR[m.mynstur](n), xs = [], ys = [];
      (g.r || []).concat(g.b || [], g.s || []).forEach(function(p){ xs.push(p[0], p[0] + 1); ys.push(p[1], p[1] + 1); });
      (g.e || []).forEach(function(p){ xs.push(p[0], p[2]); ys.push(p[1], p[3]); });
      var b = {n:n, g:g, x0:Math.min.apply(null, xs), x1:Math.max.apply(null, xs), y0:Math.min.apply(null, ys), y1:Math.max.apply(null, ys)};
      hlutar.push(b); H = Math.max(H, (b.y1 - b.y0) * sk);
    });
    function lit(t, grunn){ return t === "g" ? "#CFE8B5" : t === "h" ? "#E9E3D0" : (m.merkja && t === "n" && m.merkja.indexOf("n") !== -1) ? "#F9B48A" : (t === "f" && m.merkja && m.merkja.indexOf("f") !== -1) ? "#A5D8F3" : grunn; }
    hlutar.forEach(function(b){
      var w = (b.x1 - b.x0) * sk, bw = Math.max(w, 52), ox = x + (bw - w) / 2, gr = 12 + H;
      function f(p){ return [ox + (p[0] - b.x0) * sk, gr - (p[1] - b.y0) * sk]; }
      (b.g.r || []).forEach(function(p){ var a = f([p[0], p[1] + 1]); s += "<rect x=\"" + a[0].toFixed(1) + "\" y=\"" + a[1].toFixed(1) + "\" width=\"" + sk + "\" height=\"" + sk + "\" style=\"fill:" + lit(p[2], "#FDE68A") + ";stroke:var(--ink);stroke-width:1.6\"/>"; });
      (b.g.b || []).forEach(function(p){ var a = f([p[0], p[1] + 1]); s += "<rect x=\"" + a[0].toFixed(1) + "\" y=\"" + a[1].toFixed(1) + "\" width=\"" + sk + "\" height=\"" + sk + "\" style=\"fill:#E3C59B;stroke:var(--ink);stroke-width:1.8\"/>"; });
      (b.g.s || []).forEach(function(p){ var c = f([p[0] + 0.5, p[1] + 0.5]); s += "<circle cx=\"" + c[0].toFixed(1) + "\" cy=\"" + c[1].toFixed(1) + "\" r=\"" + (sk * 0.32).toFixed(1) + "\" style=\"fill:" + lit(p[2], "#FDE68A") + ";stroke:var(--ink);stroke-width:1.6\"/>"; });
      (b.g.e || []).forEach(function(e){
        var p = f([e[0], e[1]]), q = f([e[2], e[3]]), dx = q[0] - p[0], dy = q[1] - p[1], len = Math.sqrt(dx*dx + dy*dy), u = [dx/len, dy/len];
        p = [p[0] + u[0]*2.5, p[1] + u[1]*2.5]; q = [q[0] - u[0]*2.5, q[1] - u[1]*2.5];
        var fl = lit(e[4], "#F0D3A0");
        s += L(p, q, "stroke:#6B5330;stroke-width:6;stroke-linecap:round") + L(p, q, "stroke:" + fl + ";stroke-width:3.6;stroke-linecap:round") + dot(q, 3.6, "#B4231F");
      });
      if(m.texti !== false) s += txt(x + bw/2, gr + 22, "mynd " + b.n, {s:15, w:400, c:"var(--muted)"});
      x += bw + bil;
    });
    if(m.punktar){ s += txt(x - bil + 24, 12 + H - 8, "…", {s:26}); x += 34; }
    return svg(Math.round(x - bil + 10), Math.round(H + 24 + (m.texti === false ? 0 : 24)), m.lab || "Myndaröð", s);
  };

  /* Vog í jafnvægi. v og h: hlutirnir á vogarskálunum, t.d. ["x","x","45 g"]
     burt: {v:[vísar], h:[vísar]} – hlutir sem eru teknir burt · texti: jafnan undir voginni */
  M.vog = function(m){
    var XB = 32, G = 5, s = "", W = 0, H, NB2 = "\u00a0";
    function hlid(listi, burt){
      var ix = [], lod = [];
      listi.forEach(function(t, i){ (t === "x" ? ix : lod).push({t:t, i:i, burt:(burt || []).indexOf(i) !== -1}); });
      var n = ix.length, nedri = n > 3 ? Math.ceil(n / 2) : n, xw = nedri ? nedri * (XB + G) - G : 0;
      lod.forEach(function(l){ l.w = Math.max(44, breiddTexta(l.t, 16) + 20); });
      var lw = lod.reduce(function(a, l){ return a + l.w + 8; }, 0) - (lod.length ? 8 : 0);
      return {ix:ix, lod:lod, nedri:nedri, xw:xw, w:xw + (xw && lw ? 12 : 0) + lw, xFyrst:listi[0] === "x", haed:n > 3 ? 2*XB + G : (n ? XB : 0)};
    }
    var V = hlid(m.v, m.burt && m.burt.v), Hh = hlid(m.h, m.burt && m.burt.h);
    var halft = Math.max(150, V.w + 40, Hh.w + 40), top = Math.max(V.haed, Hh.haed, 44) + 12, Y = top + 6;
    W = 2 * halft + 20;
    function teiknaHlid(S, cx){
      var x = cx - S.w/2;
      function exin(x0){
        S.ix.forEach(function(e, k){
          var uppi = k >= S.nedri, nr = uppi ? k - S.nedri : k, off = uppi ? (S.nedri - (S.ix.length - S.nedri)) * (XB + G) / 2 : 0;
          var ex = x0 + off + nr * (XB + G), ey = Y - XB - (uppi ? XB + G : 0);
          var t = "<rect x=\"" + ex.toFixed(1) + "\" y=\"" + ey + "\" width=\"" + XB + "\" height=\"" + XB + "\" rx=\"7\" style=\"fill:" + BLEIKT + ";stroke:var(--ink);stroke-width:1.8\"/>" + txt(ex + XB/2, ey + XB/2 + 1, "_x_", {s:20});
          if(e.burt) t = "<g style=\"opacity:.38\">" + t + "</g>" + L([ex - 1, ey + XB + 1], [ex + XB + 1, ey - 1], "stroke:var(--acc);stroke-width:3.5;stroke-linecap:round");
          s += t;
        });
      }
      function lodin(x0){
        var lx = x0;
        S.lod.forEach(function(l){
          var h0 = 38, w = l.w, a = lx, b = lx + w, yT = Y - h0;
          var t = "<circle cx=\"" + (lx + w/2).toFixed(1) + "\" cy=\"" + (yT - 1) + "\" r=\"6\" style=\"fill:none;stroke:var(--ink);stroke-width:2\"/>" +
                  poly([[a, Y], [b, Y], [b - 5, yT + 4], [a + 5, yT + 4]], "fill:#F3E9C6;stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round") + txt(lx + w/2, Y - 16, String(l.t).replace(/ /g, NB2), {s:16});
          if(l.burt) t = "<g style=\"opacity:.38\">" + t + "</g>" + L([a, Y], [b, yT], "stroke:var(--acc);stroke-width:3.5;stroke-linecap:round");
          s += t; lx += w + 8;
        });
      }
      var lw = S.w - S.xw - (S.xw && S.lod.length ? 12 : 0);
      if(S.xFyrst){ exin(x); lodin(x + S.xw + (S.xw ? 12 : 0)); }
      else { lodin(x); exin(x + lw + (S.lod.length ? 12 : 0)); }
    }
    teiknaHlid(V, 10 + halft/2); teiknaHlid(Hh, 10 + halft*1.5);
    s += "<rect x=\"10\" y=\"" + Y + "\" width=\"" + (2*halft) + "\" height=\"11\" rx=\"3\" style=\"fill:#E3C59B;stroke:var(--ink);stroke-width:1.6\"/>";
    s += poly([[W/2, Y + 11], [W/2 - 27, Y + 41], [W/2 + 27, Y + 41]], "fill:var(--acc);stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round") + txt(W/2, Y + 31, "=", {s:20, c:"#fff"});
    H = Y + 48;
    if(m.texti){ s += txt(W/2, H + 14, m.texti, {s:21}); H += 32; }
    return svg(Math.round(W), Math.round(H), m.lab || "Vog í jafnvægi", s);
  };

  /* Vél: talan fer inn, vélin reiknar og ný tala kemur út. gildi: ["8","48","44"] · adgerdir: ["· 6","− 4"] */
  M.vel = function(m){
    var x = 12, Y = 52, s = "", od = oddur("var(--ink)");
    s += od.def;
    m.gildi.forEach(function(g, i){
      var t = MYNDIR_FMT(g), w = Math.max(48, breiddTexta(t, 22) + 20);
      s += "<rect x=\"" + x + "\" y=\"" + (Y - 22) + "\" width=\"" + w.toFixed(1) + "\" height=\"44\" rx=\"22\" style=\"fill:#fff;stroke:var(--ink);stroke-width:2\"/>" + txt(x + w/2, Y + 1, t, {s:22});
      if(i === 0 && m.inn !== false) s += txt(x + w/2, 15, m.inn || "inn", {s:14, w:400, c:"var(--muted)"});
      if(i === m.gildi.length - 1 && m.ut !== false) s += txt(x + w/2, 15, m.ut || "út", {s:14, w:400, c:"var(--muted)"});
      x += w;
      var ad = m.adgerdir[i];
      if(ad === undefined) return;
      var aw = Math.max(58, breiddTexta(ad, 22) + 22);
      s += L([x + 3, Y], [x + 23, Y], "stroke:var(--ink);stroke-width:2.2").replace("/>", " marker-end=\"url(#" + od.id + ")\"/>"); x += 26;
      s += "<rect x=\"" + x.toFixed(1) + "\" y=\"" + (Y - 27) + "\" width=\"" + aw.toFixed(1) + "\" height=\"54\" rx=\"9\" style=\"fill:var(--acc-bg);stroke:var(--acc);stroke-width:2.6\"/>" + txt(x + aw/2, Y + 1, ad, {s:22, c:"var(--acc-dark)"});
      x += aw;
      s += L([x + 3, Y], [x + 23, Y], "stroke:var(--ink);stroke-width:2.2").replace("/>", " marker-end=\"url(#" + od.id + ")\"/>"); x += 26;
    });
    return svg(Math.round(x + 12), 88, m.lab || "Vél sem reiknar", s);
  };

  /* Vélmenni með töflu: radir [["3","21"],["5","35"]] · merkt: vísir raðar sem er lituð */
  M.velmenni = function(m){
    var bw = m.bw || 92, rh = 30, x0 = 30, y0 = 92, n = m.radir.length + 1, W = 2*bw + 2*x0, s = "", cx = W/2;
    var ST = "stroke:var(--ink);stroke-width:2;stroke-linejoin:round";
    s += L([cx, 8], [cx, 22], "stroke:var(--ink);stroke-width:2.4") + dot([cx, 8], 5.5, "var(--acc)");
    s += "<rect x=\"" + (cx - 48) + "\" y=\"22\" width=\"96\" height=\"54\" rx=\"14\" style=\"fill:#DCE6F2;" + ST + "\"/>";
    s += "<rect x=\"" + (cx - 14) + "\" y=\"76\" width=\"28\" height=\"10\" style=\"fill:#B9C7DA;" + ST + "\"/>";
    [-20, 20].forEach(function(d){ s += "<circle cx=\"" + (cx + d) + "\" cy=\"45\" r=\"10\" style=\"fill:#fff;stroke:var(--ink);stroke-width:2\"/>" + dot([cx + d + 2, 46], 4.2); });
    s += "<path d=\"M" + (cx - 16) + " 63 Q" + cx + " 71 " + (cx + 16) + " 63\" fill=\"none\" style=\"stroke:var(--ink);stroke-width:2.2;stroke-linecap:round\"/>";
    s += "<rect x=\"" + (x0 - 14) + "\" y=\"" + (y0 - 6) + "\" width=\"" + (2*bw + 28) + "\" height=\"" + (n*rh + 20) + "\" rx=\"16\" style=\"fill:#DCE6F2;" + ST + "\"/>";
    [["Tala inn", "Tala út"]].concat(m.radir).forEach(function(r, i){
      r.forEach(function(t, j){
        var x = x0 + j*bw, y = y0 + 4 + i*rh, on = i > 0 && m.merkt === i - 1;
        s += "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + bw + "\" height=\"" + rh + "\" style=\"fill:" + (i === 0 ? "#EDF6EE" : on ? "var(--acc-bg)" : "#fff") + ";stroke:#59647A;stroke-width:1.5\"/>";
        s += txt(x + bw/2, y + rh/2 + 1, MYNDIR_FMT(t), {s:i === 0 ? 15 : 18, w:i === 0 ? 400 : 700, c:t === "?" || on ? "var(--acc-dark)" : "var(--ink)"});
      });
    });
    return svg(W, y0 + n*rh + 20, m.lab || "Vélmenni", s);
  };

  /* Sama myndin snúin n sinnum um punkt. horn: texti við fyrsta hornið, t.d. "60°" */
  M.rosetta = function(m){
    var n = m.n, R = m.r || 78, C = [R + 12, R + 12], s = "", hh = 180 / n * 0.86;
    for(var i = n - 1; i >= 0; i--){
      var a = 90 - i * 360 / n;
      s += poly([C, P(C, R * 0.62, a + hh), P(C, R, a), P(C, R * 0.62, a - hh * 0.35)], "fill:" + (i === 0 ? GULT : BLATT) + ";stroke:var(--ink);stroke-width:1.8;stroke-linejoin:round");
    }
    s += dot(C, 4.5, "var(--acc)");
    return svg(2*R + 24, 2*R + 24, m.lab || "Mynd sem er snúið um punkt", s);
  };

  /* Spjöld með tölum sem er raðað í stækkandi röð (2. kafli).
     tolur: tölurnar eins og þær eru gefnar · rod: númer spjaldanna í þeirri röð sem búið er að raða þeim. Án rod er aðeins ein röð.
     strik: true dregur úr tölunum hvorum megin við miðjuna og telur þær · merkt: sæti í röðinni sem eru lituð
     smella: "efri" eða "nedri" gerir spjöldin í þeirri röð að hnöppum (sjá M.smellanleg). Númerið er þá sæti spjaldsins í röðinni. */
  M.talnaspjold = function(m){
    var t = m.tolur.map(function(x){ return String(x).replace("-", "−").replace(".", ","); }), rod = m.rod, n = t.length, merkt = m.merkt || [], midja = m.strik ? merkt : [];
    function sp(texti, i, smellt, flokkur){
      return smellt ? "<button type=\"button\" class=\"sp" + flokkur + "\" data-spjald=\"" + i + "\">" + texti + "</button>" : "<span class=\"sp" + flokkur + "\">" + texti + "</span>";
    }
    function litur(i){ return merkt.indexOf(i) !== -1 ? " merkt" : midja.length ? " strik" : ""; }
    var h = "<div class=\"tsp" + (n > 5 && t.some(function(x){ return x.length > 3; }) ? " long" : "") + "\">";
    if(!rod || rod.length < n) h += "<div class=\"rod\">" + t.map(function(x, i){
      return rod && rod.indexOf(i) !== -1 ? "<span class=\"sp autt\"></span>" : sp(x, i, m.smella === "efri", rod ? "" : litur(i));
    }).join("") + "</div>";
    if(rod){
      h += "<p class=\"h\">Í stækkandi röð</p><div class=\"rod\">" + t.map(function(x, i){
        return i < rod.length ? sp(t[rod[i]], i, m.smella === "nedri", litur(i)) : "<span class=\"sp autt\"></span>";
      }).join("") + "</div>";
      if(midja.length){
        var v = midja[0], br = function(k){ return k * 62 + (k - 1) * 6; }, fj = function(k){ return k + (k === 1 ? " tala" : " tölur"); };
        h += "<div class=\"hlid\" style=\"max-width:" + br(n) + "px;grid-template-columns:" + br(v) + "fr " + br(midja.length) + "fr " + br(v) + "fr\"><span>" + fj(v) + "</span><span class=\"m\">miðjan</span><span>" + fj(v) + "</span></div>";
      }
    }
    return h + "</div>";
  };

  /* Súlur sem eru jafnaðar út (meðaltal). gildi: tölur, null er tala sem vantar · medal: meðaltalið er sýnt með striki */
  M.jofnun = function(m){
    var g = m.gildi, n = g.length, vantar = g.indexOf(null) !== -1, BW = n > 5 ? 40 : 46, GAP = 14, base = 176, x0 = 22, W = n * (BW + GAP) - GAP + 2 * x0;
    var sk = 136 / Math.max.apply(null, g.concat(m.medal || 0)), my = base - (m.medal || 0) * sk, s = "";
    g.forEach(function(v, i){
      var x = x0 + i * (BW + GAP), top = base - (v === null ? m.medal : v) * sk, fylla = "fill:#C9D1E3";
      function kassi(y, h, st){ return "<rect x=\"" + x + "\" y=\"" + y.toFixed(1) + "\" width=\"" + BW + "\" height=\"" + h.toFixed(1) + "\" style=\"" + st + "\"/>"; }
      if(v === null) s += kassi(top, base - top, "fill:none;stroke:var(--acc);stroke-width:2;stroke-dasharray:5 4") + txt(x + BW/2, (top + base) / 2, "?", {s:22, c:"var(--acc-dark)"});
      else if(m.medal === undefined || vantar || v === m.medal) s += kassi(top, base - top, fylla);
      else if(v > m.medal) s += kassi(my, base - my, fylla) + kassi(top, my - top, "fill:var(--acc)");
      else s += kassi(top, base - top, fylla) + kassi(my, top - my, "fill:var(--acc-bg);stroke:var(--acc);stroke-width:2;stroke-dasharray:5 4");
      if(v !== null) s += txt(x + BW/2, (m.medal === undefined ? top : Math.min(top, my)) - 12, String(v).replace(".", ","), {s:17});
    });
    s += L([x0 - 8, base], [W - x0 + 8, base], "stroke:var(--ink);stroke-width:2");
    if(m.medal !== undefined) s += L([x0 - 8, my], [W - x0 + 8, my], "stroke:var(--acc-dark);stroke-width:2.5;stroke-dasharray:8 5") + txt(W / 2, base + 20, "Meðaltalið er " + String(m.medal).replace(".", ","), {s:16, c:"var(--acc-dark)"});
    return svg(Math.max(W, 170), m.medal !== undefined ? 208 : 186, "Súlur sem sýna tölurnar", s);
  };

  M.teikna = function(m){
    if(!m) return "";
    var list = Array.isArray(m) ? m : [m];
    return list.map(function(x){ return M[x.teg] ? "<div class=\"mynd\">" + M[x.teg](x) + "</div>" : ""; }).join("");
  };
  M.fmt = fmt; M.thus = thus;
  window.MYNDIR = M;
})();
