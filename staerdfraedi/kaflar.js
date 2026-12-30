/* Kaflarnir: litur, tákn og heiti.
   Heitin koma úr efni.js og litirnir eru í sameiginlegt.css (.kafli-1 til .kafli-8). Táknin eru teiknuð hér.

   Síðurnar lesa efni.js og þessa skrá strax á eftir <body>. Síða sem er skráð í efni.js fær þá sjálfkrafa
   lit kaflans síns og hlekk til baka í kaflann í stað „← Forsíða“. Ekkert þarf að skrá í síðuna sjálfa.

   Sumt efni nýtist í fleiri en einum kafla. Þá á það heima í fyrsta kaflanum sem er skráður í efni.js
   en ?k=7 í slóðinni segir að nemandinn komi úr 7. kafla og þá fær síðan lit hans. KAFLAR.slod sér um það.

     KAFLAR.her           kaflinn sem síðan á heima í eða 0
     KAFLAR.flokkur(3)    kaflinn eins og hann er skráður í FLOKKAR í efni.js
     KAFLAR.flis(3)       lituð flís með tákni kaflans
     KAFLAR.merki(3)      flís, númer og heiti kaflans
     KAFLAR.fyrirsogn(3)  fyrirsögn kaflans með flís (á síðum með efni úr öllum köflum)
     KAFLAR.slod(s, 7)    slóðin s með ?k=7 ef efnið er líka í 7. kafla en á heima í öðrum
     KAFLAR.i(s, 7)       er efnið á slóðinni s í 7. kafla?
     KAFLAR.sia({…})      hnappar til að velja kafla og leitarreitur (veggspjöld, hugtakasafn og myndbönd)

   Litir í myndum breytast ekki eftir köflum, sjá sameiginlegt.css. */
(function(){
  "use strict";
  var FLOKKAR = window.FLOKKAR || [], EFNI = window.EFNI || [];

  /* Táknin eru hvít á lituðum grunni, 32 · 32 */
  var TAKN = {
    /* Tölur: talnalína með stökki */
    1: "<path d=\"M2.5 22h27M8 18.5v7M16 18.5v7M24 18.5v7\"/><path d=\"M8 14.5c1.4-6.6 6.6-6.6 8 0\"/><path d=\"M12.8 13.2l3.2 1.6 1.5-3.2\"/>",
    /* Tölfræði og líkur: súlurit */
    2: "<path d=\"M4 27h24\"/><g class=\"f\"><rect x=\"7\" y=\"16\" width=\"4.6\" height=\"8.4\" rx=\"1\"/><rect x=\"13.7\" y=\"6\" width=\"4.6\" height=\"18.4\" rx=\"1\"/><rect x=\"20.4\" y=\"11\" width=\"4.6\" height=\"13.4\" rx=\"1\"/></g>",
    /* Margföldun og deiling: rúðunet í fjórum hlutum */
    3: "<rect x=\"4\" y=\"6\" width=\"24\" height=\"20\" rx=\"2\"/><path d=\"M20 6v20M4 19h24\"/><rect class=\"f\" x=\"20\" y=\"19\" width=\"8\" height=\"7\" rx=\"1\" stroke=\"none\"/>",
    /* Rúmfræði: þríhyrningur með merktu horni */
    4: "<path d=\"M4 26h24L13 6z\"/><path d=\"M11.6 26c0-2.9-1.4-5.3-3.5-6.6\"/>",
    /* Mælingar: reglustika */
    5: "<rect x=\"2.5\" y=\"10\" width=\"27\" height=\"12.5\" rx=\"2\"/><path d=\"M7.9 10v4.2M13.3 10v6.6M18.7 10v4.2M24.1 10v6.6\"/>",
    /* Almenn brot og prósent: hringur þar sem fjórðungur er litaður */
    6: "<circle cx=\"16\" cy=\"16\" r=\"11.5\"/><path d=\"M16 16h11.5\"/><path class=\"f\" d=\"M16 16V4.5A11.5 11.5 0 0 1 27.5 16z\"/>",
    /* Reikningur: reikniaðgerðirnar fjórar */
    7: "<path d=\"M9 4.8v8.4M4.8 9h8.4M18.8 9h8.4\"/><g class=\"f\"><circle cx=\"9\" cy=\"23\" r=\"2.3\"/><circle cx=\"23\" cy=\"19.2\" r=\"2\"/><circle cx=\"23\" cy=\"26.8\" r=\"2\"/></g>",
    /* Mynstur og algebra: speglun um spegilás */
    8: "<path class=\"f\" d=\"M12.5 25V8L4 25z\"/><path d=\"M19.5 25V8L28 25z\"/><path d=\"M16 4v24\" stroke-dasharray=\"2.6 3.4\" stroke-width=\"1.8\"/>"
  };

  function flokkur(k){ return FLOKKAR.filter(function(f){ return f.kafli === k; })[0] || null; }
  function flis(k){ return "<span class=\"kflis kafli-" + k + "\"><svg viewBox=\"0 0 32 32\" aria-hidden=\"true\" focusable=\"false\">" + (TAKN[k] || "") + "</svg></span>"; }
  function merki(k){
    var f = flokkur(k);
    return f ? "<span class=\"kmerki kafli-" + k + "\">" + flis(k) + "<span>" + k + ". kafli · " + f.heiti + "</span></span>" : "";
  }

  /* undir: texti á eftir „3. kafli“, t.d. „8 veggspjöld“ */
  function fyrirsogn(k, undir){
    return "<h2 class=\"kfyrirsogn\">" + flis(k) + "<span>" + flokkur(k).heiti + "<small>" + k + ". kafli" + (undir ? " · " + undir : "") + "</small></span></h2>";
  }

  /* o.hnappar: kassi fyrir hnappana · o.leit: leitarreiturinn · o.kaflar: númer kaflanna sem fá hnapp
     o.breytt(k, leit): kallað í byrjun og þegar valið eða leitin breytist. k er 0 þegar allir kaflar eru valdir.
     Slóðin geymir valið, t.d. hugtakasafn.html#kafli-3, svo að hægt er að tengja beint á einn kafla. ?leit=geisli leitar strax. */
  function sia(o){
    var k = 0;
    function lesa(){ var m = /kafli-(\d)/.exec(location.hash); k = m && o.kaflar.indexOf(Number(m[1])) !== -1 ? Number(m[1]) : 0; }
    function syna(){
      Array.prototype.forEach.call(o.hnappar.children, function(b){ b.setAttribute("aria-pressed", String(Number(b.getAttribute("data-k")) === k)); });
      o.breytt(k, o.leit.value.trim().toLowerCase());
    }
    o.hnappar.innerHTML = "<button type=\"button\" class=\"filter allir\" data-k=\"0\">Allir kaflar</button>" + o.kaflar.map(function(n){
      return "<button type=\"button\" class=\"filter kafli-" + n + "\" data-k=\"" + n + "\" title=\"" + flokkur(n).heiti + "\">" + flis(n) + n + ". kafli</button>";
    }).join("");
    o.hnappar.addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b) return;
      k = Number(b.getAttribute("data-k"));
      history.replaceState(null, "", k ? "#kafli-" + k : location.pathname);
      syna();
    });
    o.leit.addEventListener("input", syna);
    window.addEventListener("hashchange", function(){ lesa(); syna(); });
    o.leit.value = new URLSearchParams(location.search).get("leit") || "";
    lesa(); syna();
  }

  /* Kaflarnir sem slóð er skráð í. Veggspjöld þekkjast á ?v= en aðrar síður á heiti skrárinnar. */
  function lykill(slod){
    var m = /[?&]v=([^&#]+)/.exec(slod);
    return m ? "v=" + m[1] : slod.split("/").pop().replace(/\.html.*$/, "").replace(/[?#].*$/, "");
  }
  function kaflar(slod){
    var l = lykill(slod), e = EFNI.filter(function(x){ return lykill(x.slod) === l; })[0];
    return e ? e.flokkar.map(function(id){ return (FLOKKAR.filter(function(f){ return f.id === id; })[0] || {}).kafli; }) : [];
  }
  function slod(s, k){
    if(kaflar(s).indexOf(k) < 1) return s;
    var h = s.split("#");
    return h[0] + (h[0].indexOf("?") === -1 ? "?" : "&") + "k=" + k + (h[1] ? "#" + h[1] : "");
  }

  /* Er efnið á slóðinni s líka í kafla k? */
  function i(s, k){ return kaflar(s).indexOf(k) !== -1; }

  var K = kaflar(location.pathname + location.search), k = Number(new URLSearchParams(location.search).get("k"));
  var her = K.indexOf(k) !== -1 ? k : K[0] || 0;
  if(her){
    document.body.classList.add("kafli-" + her);
    document.addEventListener("DOMContentLoaded", function(){
      var a = document.querySelector("a.heim"); if(!a) return;
      a.href = "../index.html#kafli-" + her;
      a.innerHTML = "<svg class=\"or\" viewBox=\"0 0 20 20\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M17 10H4M9 4.5L3.5 10 9 15.5\"/></svg>" + merki(her);
    });
  }

  window.KAFLAR = {her:her, flokkur:flokkur, flis:flis, merki:merki, fyrirsogn:fyrirsogn, slod:slod, i:i, sia:sia};
})();
