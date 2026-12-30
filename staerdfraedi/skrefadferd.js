/* Sameiginleg vél fyrir aðferðir þar sem dæmi er leyst skref fyrir skref og útreikningurinn
   birtist línu fyrir línu eins og í sýnidæmum bókarinnar (2. kafli: miðgildi og meðaltal, 4. kafli: horn,
   6. kafli: brot og prósent, 7. kafli: negatífar tölur og svigar, 8. kafli: flutningar, reiknireglur og jöfnur).

   Notkun:
     SKREF({
       titill, inngangur, skrefHeiti:["…"], tengill:{texti, slod},
       efni:[{id, heiti, lysing, reglur:["…"], daemi:{…}, buatil:[fall, fall, fall, fall]}],
       skrefin:function(d){ return [skref, …]; },   // skrefin í dæminu d
       haus:function(d){ return "Reiknaðu {3/4} · {2/7}"; },
       samhengi:function(d){ return d.texti || ""; },
       mynd:function(d, k, buid){ return {teg:…} eða null; }
     });
     uppHlid:true hefur myndina og útreikninginn hlið við hlið í upprifjuninni og uppSk er mesta stærð reita þar.
     d.svarTexti er svarið sem birtist í lokin. d.svarUpphaf er textinn á undan því (sjálfgefið „Svarið er“).

   Hvert skref: {spurn, reitir:[reitur], svar:[…], ab, lina, lok, athuga, naest, svarTexti, vidRangt, mjukt, hljott}
     reitur: {teg:"tala", eining, forskeyti, stutt, neg:true ef svarið getur verið negatíft} · {teg:"brot"} · {teg:"heilbrot"} · {teg:"val", svor:["Já","Nei"]}
             {teg:"punktur"} – nemandinn smellir á punkt í hnitakerfinu (myndin þarf þá að vera „hnitakerfi“) og svar er [x, y]
             {teg:"spjald", rod:"efri"} – nemandinn smellir á spjald með tölu (myndin þarf þá að vera „talnaspjold“). svar er sæti spjaldsins og svarTexti talan á því
     svar: rétt gildi, t.d. [15] eða [15, 20] fyrir brotið {15/20} eða [1, 3, 5] fyrir 1{3/5}
     athuga(gildi): má nota í stað svar ef fleiri en eitt svar er rétt (svar er þá svarið sem er sýnt)
     vidRangt(gildi): skilaboð sem koma í stað „Ekki alveg“ þegar svarið er rangt (má skila tómu)
     mjukt(gildi): skilaboð þegar svarið er ekki rangt en á að vera öðruvísi. Þá telst það ekki villa (má skila tómu)
     naest(gildi): skilar skrefum sem koma næst og geta farið eftir svarinu
     lina: lína sem bætist við útreikninginn þegar skrefið er leyst. {a/b} verður almennt brot.
     lok: síðasta skrefið (línan fær tvöfalt undirstrik)
     hljott: „Rétt!“ er ekki sagt eftir þetta skref (t.d. þegar mörgum tölum er raðað) */
(function(){
  "use strict";
  var fmt = MYNDIR.fmt;
  function $(id){ return document.getElementById(id); }

  var CSS = [
    ".wrap{max-width:1180px}",
    ".toppur{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}",
    ".toppur .heiti{font-weight:700;font-size:19px}",
    ".toppur .stada{color:var(--muted)}",
    ".vinnusvaedi{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start}",
    "@media (max-width:860px){ .vinnusvaedi{grid-template-columns:minmax(0,1fr)} }",
    ".daemi-haus{font-size:26px;font-weight:700;margin:0 0 8px;line-height:1.5}",
    ".sk-mynd{background:#fff;border-radius:12px;padding:8px;overflow-x:auto;margin-bottom:6px}",
    ".sk-mynd:empty{display:none}",
    ".sk-mynd svg{display:block;max-width:100%;height:auto;margin:0 auto}",
    ".utreikn{display:flex;flex-direction:column;gap:10px;font-size:24px;font-weight:700;font-variant-numeric:tabular-nums;background-color:#fff;background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:22px 22px;border-radius:12px;padding:14px 16px;min-height:60px;overflow-x:auto}",
    ".utreikn .ul{white-space:nowrap;color:#59647A;line-height:1.6}",
    ".utreikn .ul.ny{color:var(--acc-dark)}",
    ".utreikn .ul.lok{color:var(--acc-dark);align-self:flex-start;border-bottom:5px double var(--acc-dark);padding-bottom:2px}",
    ".utreikn .tomt{color:var(--muted);font-weight:400;font-size:17px}",
    ".frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;margin:0 3px;font-size:.85em}",
    ".frac span:first-child{border-bottom:2px solid currentColor;padding:0 3px 2px}",
    ".frac span:last-child{padding:2px 3px 0}",
    ".verkefni p{margin:0 0 10px}",
    ".verkefni .samhengi{color:var(--muted);font-size:18px}",
    ".verkefni .spurning{font-size:21px;font-weight:700;line-height:1.5}",
    ".svarform{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:6px 0 10px}",
    ".svarform input{font:inherit;font-size:26px;font-weight:700;width:5.2em;padding:6px 10px;border:2px solid var(--line);border-radius:12px;text-align:center;font-variant-numeric:tabular-nums}",
    ".svarform .reitur{display:inline-flex;align-items:center;gap:8px}",
    ".svarform .eining{font-size:22px;font-weight:700;color:var(--muted)}",
    ".svarform .brotreitur{display:inline-flex;flex-direction:column;align-items:center;gap:5px}",
    ".svarform .brotreitur input{width:3.6em;padding:4px 8px}",
    ".svarform .brotstrik{display:block;width:100%;height:3px;background:var(--ink);border-radius:2px}",
    ".svarform input.heil,.svarform input.stutt{width:2.8em}",
    ".svarform .smelltu{display:inline-flex;align-items:center;gap:10px;font-weight:700;color:var(--acc-dark);background:var(--acc-bg);border:2px dashed var(--acc-line);border-radius:12px;padding:8px 14px}",
    ".svarform .valtakki{font:inherit;font-size:20px;font-weight:700;min-width:96px;min-height:48px;padding:6px 16px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}",
    ".svarform .valtakki:hover,.svarform .valtakki:focus-visible{border-color:var(--acc)}",
    ".endurgjof{border-radius:12px;padding:10px 14px;margin-top:8px;font-weight:700}",
    ".endurgjof:empty{display:none}",
    ".endurgjof.rett{background:var(--ok-bg);color:#14532D}",
    ".endurgjof.rangt{background:#FDECEC;color:#8A1C1C}",
    ".endurgjof.uppl{background:var(--soft);color:var(--ink)}",
    ".abending{margin-top:10px;padding:10px 14px;border-left:4px solid var(--acc);background:var(--acc-bg);border-radius:0 12px 12px 0}",
    ".nidurstada{font-size:26px;font-weight:700;background:var(--acc-bg);color:var(--acc-dark);padding:8px 14px;border-radius:12px;display:inline-block;margin:4px 0 12px}",
    ".takkar{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}",
    ".upprifjun-daemi{display:flex;flex-direction:column;gap:8px;align-items:center}",
    ".upprifjun-daemi .utreikn{font-size:20px}",
    ".upprifjun-daemi.hlid{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:6px 22px}",
    ".upprifjun-daemi.hlid .daemi-haus{flex:1 0 100%;text-align:center;font-size:22px}",
    "@media (max-width:600px){ .daemi-haus{font-size:21px} .utreikn{font-size:19px} .svarform input{font-size:22px} }"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var LEIKUR = "<div class=\"toppur\"><div><span class=\"heiti\" id=\"efniHeiti\"></span> · <span class=\"stada\" id=\"stada\"></span></div>" +
    "<div class=\"row\"><button type=\"button\" class=\"btn ghost\" id=\"uppTakki\">Upprifjun</button><button type=\"button\" class=\"btn ghost\" id=\"haetta\">Hætta</button></div></div>" +
    "<div class=\"vinnusvaedi\"><div class=\"card\"><p class=\"daemi-haus\" id=\"daemiHaus\"></p><div class=\"sk-mynd\" id=\"skMynd\"></div><div class=\"utreikn\" id=\"utreikn\" aria-live=\"polite\"></div></div>" +
    "<div class=\"card verkefni\"><p class=\"samhengi\" id=\"samhengi\"></p><p class=\"spurning\" id=\"spurning\"></p>" +
    "<form class=\"svarform hidden\" id=\"svarform\" autocomplete=\"off\"></form><div class=\"endurgjof\" id=\"endurgjof\" role=\"status\"></div>" +
    "<div class=\"takkar\"><button type=\"button\" class=\"btn ghost\" id=\"abendingTakki\">Fá ábendingu</button><button type=\"button\" class=\"btn acc hidden\" id=\"naesta\">Næsta dæmi</button></div>" +
    "<div class=\"abending hidden\" id=\"abending\"></div></div></div>";

  /* Tala úr svari: komma eða punktur, bil og eining aftan við eru í lagi */
  function tala(s){ var t = String(s).replace(/[−–‐‑]/g, "-").toLowerCase().replace(/[\s\u00a0]/g, "").replace(/[^\d]+$/, "").replace(",", "."); return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN; }
  function heil(s){ var t = String(s).replace(/[\s\u00a0]/g, ""); return /^\d+$/.test(t) ? Number(t) : NaN; }
  function brotStr(v){ return v.length === 3 ? (v[0] ? v[0] : "") + (v[1] ? "{" + v[1] + "/" + v[2] + "}" : "") : "{" + v[0] + "/" + v[1] + "}"; }
  function synaSvar(s){
    if(s.svarTexti) return s.svarTexti;
    var r = s.reitir[0];
    if(r.teg === "brot" || r.teg === "heilbrot") return brotStr(s.svar);
    if(r.teg === "val") return r.svor[s.svar[0]];
    if(r.teg === "punktur") return "(" + s.svar.map(function(v){ return String(v).replace("-", "−"); }).join(", ") + ")";
    if(s.reitir.length > 1) return s.reitir.map(function(x, i){ return (x.forskeyti || "") + (x.forskeyti === "," ? " " : "") + String(s.svar[i]).replace("-", "−") + (x.eining || ""); }).join("");
    var t = String(s.svar[0]).replace("-", "−").split(".");
    return t[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (t[1] ? "," + t[1] : "") + (r.eining ? " " + r.eining : "");
  }

  /* Fyrsti svarhnappurinn eða fyrsta spjaldið fær aðeins fókus ef nemandinn notar lyklaborð. Annars gæti litið út eins og það sé valið. */
  var lyklabord = false;
  document.addEventListener("keydown", function(){ lyklabord = true; }, true);
  document.addEventListener("pointerdown", function(){ lyklabord = false; }, true);

  window.SKREF = function(o){
    $("leikur").innerHTML = LEIKUR;
    var L = null;
    window.__leikur = function(){ return L; };
    window.__efni = o.efni;

    /* Leysir dæmið sjálfkrafa (fyrir upprifjun og prófanir) */
    function leysa(d){
      var sk = o.skrefin(d);
      for(var i = 0; i < sk.length; i++) if(sk[i].naest) Array.prototype.splice.apply(sk, [i + 1, 0].concat(sk[i].naest(sk[i].svar)));
      return sk;
    }
    function linur(sk, k, nyjast){
      var h = "";
      for(var i = 0; i < k; i++){
        if(!sk[i].lina) continue;
        h += "<div class=\"ul" + (sk[i].lok ? " lok" : (i === nyjast ? " ny" : "")) + "\">" + fmt(sk[i].lina) + "</div>";
      }
      return h;
    }

    function hefja(valin){
      var rodd = [];
      valin.forEach(function(e){ e.buatil.forEach(function(f, i){ rodd.push({efni:e, nr:i, buatil:f, alls:e.buatil.length}); }); });
      L = {valin:valin, rod:rodd, i:-1};
      RAMMI.hefja(rodd.map(function(r){ return r.efni.id; }));
      RAMMI.syna("leikur");
      naestaDaemi();
    }
    $("haetta").onclick = function(){ RAMMI.syna("upphaf"); };
    $("uppTakki").onclick = function(){ synaUpprifjun(L.rod[L.i].efni, null); };

    function synaUpprifjun(e, afram){
      var d = JSON.parse(JSON.stringify(e.daemi)), sk = leysa(d), m = o.mynd ? o.mynd(d, sk.length, true) : null;
      if(m && o.uppSk) (Array.isArray(m) ? m : [m]).forEach(function(x){ if(x.sk) x.sk = Math.min(x.sk, o.uppSk); });
      RAMMI.upprifjun({titill:e.heiti, atridi:e.reglur.map(fmt),
        mynd:"<div class=\"upprifjun-daemi" + (o.uppHlid ? " hlid" : "") + "\"><p class=\"daemi-haus\">" + fmt(o.haus(d)) + "</p>" + (m ? MYNDIR.teikna(m) : "") +
             "<div class=\"utreikn\">" + linur(sk, sk.length, -1) + "</div></div>",
        tengill:o.tengill(e), hnappur: afram ? "Byrja á dæmunum" : "Loka upprifjun", eftir:afram});
    }

    function naestaDaemi(){
      L.i++;
      if(L.i >= L.rod.length) return lok();
      var r = L.rod[L.i], d = r.buatil();
      L.d = d; L.sk = o.skrefin(d); L.k = 0; L.villur = 0; L.rangtIRod = 0;
      $("efniHeiti").textContent = r.efni.heiti;
      $("stada").textContent = "Dæmi " + (r.nr + 1) + " af " + r.alls;
      $("daemiHaus").innerHTML = fmt(o.haus(d));
      $("samhengi").innerHTML = o.samhengi ? fmt(o.samhengi(d) || "") : "";
      $("endurgjof").textContent = ""; $("endurgjof").className = "endurgjof";
      $("naesta").classList.add("hidden");
      if(r.nr === 0) synaUpprifjun(r.efni, teikna); else teikna();
    }

    function teikna(){
      var d = L.d, sk = L.sk, k = L.k, buid = k >= sk.length;
      var r0 = buid ? {} : sk[k].reitir[0], m = o.mynd ? o.mynd(d, k, buid) : null, smellt = r0.teg === "punktur" || r0.teg === "spjald";
      if(smellt) (Array.isArray(m) ? m : [m]).forEach(function(x){ if(x.teg === "hnitakerfi") x.smella = true; if(x.teg === "talnaspjold") x.smella = r0.rod; });
      $("skMynd").innerHTML = m ? MYNDIR.teikna(m) : "";
      L.smellir = smellt ? MYNDIR.smellanleg($("skMynd"), function(p){ svara(p); }) : null;
      $("utreikn").innerHTML = linur(sk, k, k - 1) || "<span class=\"tomt\">Útreikningurinn birtist hér skref fyrir skref.</span>";
      $("abending").classList.add("hidden");
      var form = $("svarform");
      if(buid){
        form.classList.add("hidden"); $("abendingTakki").classList.add("hidden");
        $("spurning").innerHTML = fmt(d.svarUpphaf || "Svarið er") + " <span class=\"nidurstada\">" + fmt(d.svarTexti) + "</span>";
        gefa(L.villur === 0 ? "Vel gert! Engin villa." : "Vel gert! Þú kláraðir dæmið.", "rett");
        RAMMI.skra(L.rod[L.i].efni.id, L.villur === 0);
        var b = $("naesta");
        b.textContent = L.i === L.rod.length - 1 ? "Sjá niðurstöður" : "Næsta dæmi";
        b.classList.remove("hidden"); b.focus();
        return;
      }
      var s = sk[k];
      $("spurning").innerHTML = fmt(s.spurn);
      form.innerHTML = s.reitir.map(function(r, i){
        if(r.teg === "val") return r.svor.map(function(v, j){ return "<button type=\"button\" class=\"valtakki\" data-j=\"" + j + "\">" + fmt(v) + "</button>"; }).join("");
        if(r.teg === "spjald") return "";
        if(r.teg === "punktur") return "<span class=\"smelltu\">Smelltu á myndina.</span>";
        if(r.teg === "brot" || r.teg === "heilbrot")
          return (r.teg === "heilbrot" ? "<label class=\"sr-only\" for=\"svarH\">Heil tala</label><input id=\"svarH\" class=\"heil\" inputmode=\"numeric\">" : "") +
                 "<span class=\"brotreitur\"><label class=\"sr-only\" for=\"svarT\">Teljari</label><input id=\"svarT\" inputmode=\"numeric\">" +
                 "<span class=\"brotstrik\" aria-hidden=\"true\"></span><label class=\"sr-only\" for=\"svarN\">Nefnari</label><input id=\"svarN\" inputmode=\"numeric\"></span>";
        return "<span class=\"reitur\">" + (r.forskeyti ? "<span class=\"eining\">" + r.forskeyti + "</span>" : "") +
               "<label class=\"sr-only\" for=\"svar" + i + "\">Svar</label><input id=\"svar" + i + "\"" + (r.stutt ? " class=\"stutt\"" : "") + " inputmode=\"" + (r.neg ? "text" : "decimal") + "\">" +
               (r.eining ? "<span class=\"eining\">" + fmt(r.eining) + "</span>" : "") + "</span>";
      }).join("") + (s.reitir[0].teg === "val" || smellt ? "" : "<button type=\"submit\" class=\"btn acc\">Athuga</button>");
      form.classList.remove("hidden");
      Array.prototype.forEach.call(form.querySelectorAll(".valtakki"), function(b){ b.onclick = function(){ svara([Number(b.dataset.j)]); }; });
      $("abendingTakki").classList.remove("hidden");
      setTimeout(function(){ var a = (r0.teg === "spjald" || r0.teg === "val") && !lyklabord ? null : L.smellir ? L.smellir.el : form.querySelector("input,button"); if(a && !RAMMI.upprifjunOpin()) a.focus({preventScroll:!!L.smellir}); }, 30);
    }

    function gefa(texti, tegund){ var e = $("endurgjof"); e.innerHTML = texti; e.className = "endurgjof " + tegund; }

    function lesaGildi(s){
      var r = s.reitir[0];
      if(r.teg === "brot" || r.teg === "heilbrot"){
        var t = heil($("svarT").value), n = heil($("svarN").value), h = 0;
        if(r.teg === "heilbrot"){ var hv = $("svarH").value.trim(); h = hv === "" ? 0 : heil(hv); }
        if(isNaN(t) || isNaN(n) || isNaN(h)) return {villa:r.teg === "heilbrot" ? "Skrifaðu heilu töluna, teljarann og nefnarann." : "Skrifaðu bæði teljara og nefnara."};
        return {v: r.teg === "heilbrot" ? [h, t, n] : [t, n]};
      }
      var v = s.reitir.map(function(x, i){ return tala($("svar" + i).value); });
      if(v.some(isNaN)) return {villa:v.length > 1 ? "Skrifaðu tölu í báða reitina." : "Skrifaðu tölu."};
      return {v:v};
    }
    function rett(s, v){
      if(s.athuga) return s.athuga(v);
      return s.svar.every(function(x, i){ return Math.abs(x - v[i]) < 1e-9; });
    }

    function jafngilt(s, v){
      var teg = s.reitir[0].teg;
      if(teg !== "brot" && teg !== "heilbrot") return false;
      function adBroti(x){ return x.length === 3 ? [x[0] * x[2] + x[1], x[2]] : x; }
      var a = adBroti(v), b = adBroti(s.svar);
      return a[1] > 0 && a[0] * b[1] === b[0] * a[1];
    }

    function svara(v){
      var s = L.sk[L.k];
      if(rett(s, v)){
        L.rangtIRod = 0;
        if(s.naest) Array.prototype.splice.apply(L.sk, [L.k + 1, 0].concat(s.naest(v)));
        L.k++;
        teikna();
        if(s.hljott) gefa("", ""); else gefa(s.lok || !s.lina ? "Rétt!" : "Rétt! " + fmt(s.lina), "rett");
        return;
      }
      /* Jafngilt brot er ekki villa en nemandinn er beðinn um brotið sem á við í þessu skrefi */
      if(jafngilt(s, v)){
        gefa("Brotið er jafn stórt og rétta svarið en ekki skrifað eins og beðið er um hér. Lestu fyrirmælin aftur.", "uppl");
        return;
      }
      var mj = s.mjukt && s.mjukt(v);
      if(mj){ gefa(fmt(mj), "uppl"); return; }
      if(L.smellir) L.smellir.merkja(v);
      L.villur++; L.rangtIRod++;
      if(L.rangtIRod >= 3){
        L.rangtIRod = 0;
        if(s.naest) Array.prototype.splice.apply(L.sk, [L.k + 1, 0].concat(s.naest(s.svar)));
        L.k++;
        teikna();
        var sv = synaSvar(s);
        gefa("Rétta svarið var " + fmt(sv) + (/\.$/.test(sv) ? "" : ".") + " Haltu áfram með næsta skref.", "uppl");
        return;
      }
      var vr = s.vidRangt && s.vidRangt(v);
      gefa(vr ? "Ekki alveg. " + fmt(vr) : L.rangtIRod === 1 ? "Ekki alveg. Reyndu aftur." : "Ekki rétt. Skoðaðu ábendinguna.", "rangt");
      if(L.rangtIRod === 2) $("abendingTakki").click();
      var a = $("svarform").querySelector("input"); if(a) a.select();
    }

    $("svarform").onsubmit = function(ev){
      ev.preventDefault();
      var s = L.sk[L.k]; if(!s) return;
      var g = lesaGildi(s);
      if(g.villa){ gefa(g.villa, "rangt"); return; }
      svara(g.v);
    };
    $("abendingTakki").onclick = function(){
      var s = L.sk[L.k]; if(!s) return;
      var box = $("abending"); box.innerHTML = fmt(s.ab); box.classList.remove("hidden");
    };
    $("naesta").onclick = naestaDaemi;

    function lok(){
      RAMMI.lok({hnappar:[
        {texti:"Æfa aftur", adal:true, smellt:function(){ hefja(L.valin); }},
        {texti:"Velja önnur efni", smellt:function(){ RAMMI.syna("upphaf"); }}
      ]});
    }

    RAMMI.upphaf({
      titill:o.titill, inngangur:o.inngangur,
      skref:o.skrefHeiti && o.skrefHeiti.map(function(h){ return {heiti:h}; }),
      efni:o.efni.map(function(e){ return {id:e.id, heiti:e.heiti, lysing:e.lysing, fjoldi:e.buatil.length}; }),
      sjalfgefid:o.sjalfgefid || 2,
      fjoldiTexti:"Í hverju efni eru 4 dæmi. Þau byrja létt og þyngjast.",
      tengill:o.forsidutengill,
      byrja:function(ids){ hefja(o.efni.filter(function(e){ return ids.indexOf(e.id) !== -1; })); }
    });
    return {leysa:leysa};
  };
})();
