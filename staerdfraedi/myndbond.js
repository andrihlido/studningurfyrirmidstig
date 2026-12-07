/* Kennslumyndbönd eftir Gauta Eiríksson kennara (YouTube: @gautieirikssonkennari).
   Myndböndin má nota í kennslu en ekki breyta þeim. Síðan tengir aðeins á þau á YouTube.
   Tenglarnir koma úr kaflaáætlunum 1.–4. kafla í Stiku 3a.

   Nýtt myndband: bættu við einni línu í LISTI.
     y      auðkenni myndbandsins á YouTube (það sem kemur á eftir watch?v=)
     t      upphafstími í sekúndum (má sleppa)
     titill heiti myndbandsins
     k      kafli (1–4)
     h      fyrirsögn á myndbandasíðunni (myndbönd með sömu fyrirsögn raðast saman)
     vs     veggspjöld sem sýna myndbandið, t.d. ["hringur"]
     upp    upprifjanir sem sýna myndbandið: {síða: [efni]}, t.d. {"rumfraedi": ["Hringur"]}. "*" = öll efni síðunnar
     hug    hugtök í hugtakasafninu sem sýna myndbandið
     ath    stutt athugasemd á myndbandasíðunni
*/
(function(){
  "use strict";
  var T = "tolur-og-reikningur", S = "tolfraedi-og-likur", M = "margfoldun-og-deiling", R = "rumfraedi",
      F = "forgangsrod", X = "hvada-tolu-taknar-x";

  var SVIGAR = {h:"Svigar í reikningi", vs:["forgangsrod"], hug:["Svigar í reikningi"]};
  SVIGAR.upp = {}; SVIGAR.upp[T] = ["Forgangsröð"]; SVIGAR.upp[M] = ["Svigar og forgangsröð"]; SVIGAR.upp[F] = ["Svigar", "Svigi breytir svarinu"];
  var FORGANGSROD = {h:"Forgangsröð reikniaðgerða", vs:["forgangsrod"], hug:["Forgangsröð reikniaðgerða"]};
  FORGANGSROD.upp = {}; FORGANGSROD.upp[T] = ["Forgangsröð"]; FORGANGSROD.upp[M] = ["Svigar og forgangsröð"]; FORGANGSROD.upp[F] = ["*"];
  var OTHEKKT = {h:"Óþekkt stærð", vs:["jofnur"], hug:["Óþekkt tala"]};
  OTHEKKT.upp = {}; OTHEKKT.upp[M] = ["Finna x"]; OTHEKKT.upp[X] = ["*"];
  function u(sida, efni){ var o = {}; o[sida] = efni; return o; }
  function m(grunnur, o){ var r = {}, k; for(k in grunnur) r[k] = grunnur[k]; for(k in o) r[k] = o[k]; return r; }

  var LISTI = [
    /* 1. kafli – Tölur */
    {y:"E2yfBhAKSFU", titill:"Talnalína", k:1, h:"Talnalína og sætisgildi"},
    {y:"xQ-PS5xatKE", titill:"Skipta tölum upp eftir sætum", k:1, h:"Talnalína og sætisgildi", vs:["tugakerfid"], upp:u(T, ["Sætisgildi"]), hug:["Sætisgildi", "Að leysa tölu upp eftir sætum"]},
    {y:"-aGVllIHu4M", titill:"Tugabrot", k:1, h:"Tugabrot", vs:["tugakerfid"], upp:u(T, ["Tugabrot"]), hug:["Tugabrot"]},
    {y:"NZsyIG-8isw", t:6, titill:"Tugabrot – framhald", k:1, h:"Tugabrot", vs:["tugakerfid"], upp:u(T, ["Tugabrot"]), hug:["Tugabrot"]},
    {y:"uvhVMhulpSc", titill:"Samlagning tugabrota", k:1, h:"Tugabrot", upp:u(T, ["Tugabrot"])},
    {y:"_azdlA_hPaY", titill:"Frádráttur tugabrota", k:1, h:"Tugabrot", upp:u(T, ["Tugabrot"])},
    {y:"X0o2_prJ-LU", titill:"Negatífar tölur", k:1, h:"Negatífar tölur", vs:["negatifar"], upp:u(T, ["Negatífar tölur"]), hug:["Negatífar tölur"]},
    {y:"FQ5tCAzaVNE", t:4, titill:"Námundun", k:1, h:"Námundun", vs:["namundun"], upp:u(T, ["Námundun"]), hug:["Námundun og slumpreikningur"]},
    m(SVIGAR, {y:"tzs3kud5y50", titill:"Svigar í reikningi I", k:1}),
    m(SVIGAR, {y:"EZr9eBp_7hQ", titill:"Svigar", k:1}),
    m(SVIGAR, {y:"P-LXBn2NAA8", titill:"Reikningur – Svigar í reikningi", k:1}),

    /* 2. kafli – Tölfræði og líkur */
    {y:"f-cPohKabGQ", titill:"Hvað er tölfræði?", k:2, h:"Tölfræði og gögn", hug:["Gögn"]},
    {y:"GHTN2-TwohY", titill:"Hvað er tölfræði 2?", k:2, h:"Tölfræði og gögn", hug:["Gögn"]},
    {y:"CmhyiwP9yVI", titill:"Að vinna úr gögnum", k:2, h:"Tölfræði og gögn", vs:["myndrit"], hug:["Gögn"]},
    {y:"tuI_Cy5hhSU", titill:"Súlurit", k:2, h:"Myndrit", vs:["myndrit"], upp:u(S, ["Súlurit"]), hug:["Súlurit"]},
    {y:"jn0_bDl0254", titill:"Línurit", k:2, h:"Myndrit", vs:["myndrit"], hug:["Línurit"]},
    {y:"hn9UCrp_xPA", titill:"Skífurit", k:2, h:"Myndrit", vs:["myndrit"], upp:u(S, ["Skífurit"]), hug:["Skífurit"]},
    {y:"DBQMAoPiHTM", titill:"Tíðasta gildi", k:2, h:"Tíðasta gildi, miðgildi og meðaltal", vs:["midsaekni"], upp:u(S, ["Tíðasta gildi"]), hug:["Tíðasta gildi"]},
    {y:"sRQNjf8fX8Q", titill:"Miðgildi", k:2, h:"Tíðasta gildi, miðgildi og meðaltal", vs:["midsaekni"], upp:u(S, ["Miðgildi"]), hug:["Miðgildi"]},
    {y:"a71DE8kon4M", titill:"Meðaltal", k:2, h:"Tíðasta gildi, miðgildi og meðaltal", vs:["midsaekni"], upp:u(S, ["Meðaltal"]), hug:["Meðaltal"]},
    {y:"W2I4CmLdSE0", titill:"Líkur", k:2, h:"Líkur", vs:["likur"], upp:u(S, ["Líkur"]), hug:["Líkur"]},
    {y:"djVnleAmeBo", titill:"Líkur 2", k:2, h:"Líkur", vs:["likur"], upp:u(S, ["Líkur"]), hug:["Líkur"]},
    {y:"2cOuJxjfCu8", t:2, titill:"Að reikna út líkur", k:2, h:"Líkur", vs:["likur"], upp:u(S, ["Líkur"]), hug:["Líkur"]},

    /* 3. kafli – Margföldun og deiling */
    {y:"UfWGB9Q-MYU", titill:"Hlutfall", k:3, h:"Hlutföll", vs:["hlutfoll"], upp:u(M, ["Hlutföll"]), hug:["Hlutfall"]},
    {y:"0WEgre0oMSI", t:17, titill:"Hlutfallareikningur 1", k:3, h:"Hlutföll", vs:["hlutfoll"], upp:u(M, ["Hlutföll"]), hug:["Hlutfall"]},
    {y:"Wiz8g5R3QdM", titill:"Fjöldi möguleika við röðun", k:3, h:"Fjöldi möguleika", vs:["moguleikar"], upp:u(M, ["Möguleikar"]), hug:["Fjöldi möguleika"]},
    {y:"2XKyvobkAlo", titill:"Fjöldi mögulegra samsetninga", k:3, h:"Fjöldi möguleika", vs:["moguleikar"], upp:u(M, ["Möguleikar"]), hug:["Fjöldi möguleika"]},
    {y:"Y3SahK-uvn8", titill:"Frumtölur og samsettar tölur", k:3, h:"Frumtölur og frumþáttun", vs:["frumtolur"], upp:u(M, ["Frumtölur og þættir"]), hug:["Frumtala", "Samsett tala"]},
    {y:"F829fZ1ioUw", t:1, titill:"Frumþáttun", k:3, h:"Frumtölur og frumþáttun", vs:["frumtolur"], upp:u(M, ["Frumtölur og þættir"])},
    {y:"pKk7OAH_EY0", titill:"Margföldun – Uppsetning", k:3, h:"Margföldun", ath:"Önnur aðferð en rúðuaðferðin á veggspjaldinu."},
    {y:"2NOWJUcbwMs", titill:"Margföldun tugabrota", k:3, h:"Margföldun", vs:["tugabrot"], upp:u(M, ["Tugabrot"])},
    {y:"k-70_xF_FG8", t:20, titill:"Deiling", k:3, h:"Deiling"},
    {y:"1yIHViw3174", t:22, titill:"Deiling – Uppsetning", k:3, h:"Deiling"},
    {y:"TRgwNiK6hVo", titill:"Deiling tugabrota", k:3, h:"Deiling", vs:["tugabrot"], upp:u(M, ["Tugabrot"])},
    m(FORGANGSROD, {y:"Ly0dWPRn7l4", titill:"Röð reikniaðgerða", k:3}),
    m(FORGANGSROD, {y:"Hk9lnYGmz_A", titill:"Forgangsröð reikniaðgerða", k:3}),
    m(OTHEKKT, {y:"AB_rKaOsWZc", titill:"Óþekkt stærð", k:3}),
    m(OTHEKKT, {y:"NlgDWmT_nvA", titill:"Bókstafareikningur", k:3}),
    {y:"iW0i-DS6zQw", titill:"Töflureiknir", k:3, h:"Töflureiknir"},

    /* 4. kafli – Rúmfræði */
    {y:"JhPfXpUvNlM", titill:"Rúmfræði – Að mæla horn", k:4, h:"Horn", upp:u(R, ["Horn"]), hug:["Horn", "Gráðubogi"]},
    {y:"iqGQ6TMj4ns", titill:"Grannhorn", k:4, h:"Horn", upp:u(R, ["Grannhorn og topphorn"]), hug:["Grannhorn"]},
    {y:"XFRx2DFlvJE", titill:"Topphorn", k:4, h:"Horn", upp:u(R, ["Grannhorn og topphorn"]), hug:["Topphorn"]},
    {y:"S_9TmK1SXRE", titill:"Einslæg horn", k:4, h:"Horn"},
    {y:"2FnhXBrFq4E", titill:"Samsíða línur", k:4, h:"Samsíða línur og miðþverill", hug:["Samsíða línur"]},
    {y:"KbgniCziibg", titill:"Miðþverill", k:4, h:"Samsíða línur og miðþverill", hug:["Miðþverill"]},
    {y:"a-91U4gDWxc", titill:"Geisli", k:4, h:"Hringurinn", vs:["hringur"], upp:u(R, ["Hringur"]), hug:["Geisli"]},
    {y:"qfafHQG5u10", titill:"Rúmfræði – Geiri", k:4, h:"Hringurinn", vs:["hringur"], upp:u(R, ["Hringur"]), hug:["Geiri"]},
    {y:"eYHBI4BO2As", titill:"Mælikvarði", k:4, h:"Mælikvarði", vs:["maelikvardi"], upp:u(R, ["Mælikvarði"]), hug:["Mælikvarði"]}
  ];

  /* Kafli hverrar síðu: myndbönd úr sama kafla koma fyrst í upprifjun */
  var KAFLI_SIDU = {}; KAFLI_SIDU[T] = 1; KAFLI_SIDU[S] = 2; KAFLI_SIDU[M] = 3; KAFLI_SIDU[R] = 4; KAFLI_SIDU[F] = 3; KAFLI_SIDU[X] = 3;

  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
  function slod(v){ return "https://www.youtube.com/watch?v=" + v.y + (v.t ? "&t=" + v.t + "s" : ""); }
  function mynd(v){ return "https://i.ytimg.com/vi/" + v.y + "/mqdefault.jpg"; }

  /* Tengill á eitt myndband (opnast á YouTube í nýjum flipa) */
  function tengill(v, klasi, texti){
    return "<a class=\"" + (klasi || "mb-tengill") + "\" href=\"" + esc(slod(v)) + "\" target=\"_blank\" rel=\"noopener\">" +
           (texti == null ? esc(v.titill) : texti) + "<span class=\"sr-only\"> (opnast á YouTube)</span></a>";
  }
  /* Spjald með smámynd. Ef smámyndin hleðst ekki sést spilunarmerkið eitt og sér. */
  function spjald(v){
    return "<a class=\"mb-spjald\" href=\"" + esc(slod(v)) + "\" target=\"_blank\" rel=\"noopener\">" +
           "<span class=\"mb-mynd\"><img src=\"" + esc(mynd(v)) + "\" alt=\"\" loading=\"lazy\" onerror=\"this.remove()\">" +
           "<span class=\"mb-spila\" aria-hidden=\"true\"></span></span>" +
           "<span class=\"mb-titill\">" + esc(v.titill) + "<span class=\"sr-only\"> (opnast á YouTube)</span></span></a>";
  }

  function fyrirVeggspjald(id){ return LISTI.filter(function(v){ return (v.vs || []).indexOf(id) !== -1; }); }
  function fyrirHugtak(o){ return LISTI.filter(function(v){ return (v.hug || []).indexOf(o) !== -1; }); }
  function fyrirKafla(k){ return LISTI.filter(function(v){ return v.k === k; }); }
  /* Röð: fyrst myndbönd sem eru merkt efninu sjálfu, svo myndbönd úr sama kafla og síðan */
  function fyrirUpprifjun(sida, efni){
    var k = KAFLI_SIDU[sida];
    function rod(v){ return (v.upp[sida].indexOf(efni) !== -1 ? 0 : 2) + (v.k === k ? 0 : 1); }
    return LISTI.filter(function(v){
      var e = v.upp && v.upp[sida];
      return !!e && (e.indexOf("*") !== -1 || e.indexOf(efni) !== -1);
    }).map(function(v, i){ return {v:v, r:rod(v), i:i}; })
      .sort(function(a, b){ return a.r - b.r || a.i - b.i; })
      .map(function(x){ return x.v; });
  }

  window.MYNDBOND = {
    hofundur: "Gauti Eiríksson",
    ras: "https://www.youtube.com/@gautieirikssonkennari",
    listi: LISTI,
    slod: slod, mynd: mynd, tengill: tengill, spjald: spjald,
    fyrirVeggspjald: fyrirVeggspjald, fyrirHugtak: fyrirHugtak, fyrirKafla: fyrirKafla, fyrirUpprifjun: fyrirUpprifjun
  };
})();
