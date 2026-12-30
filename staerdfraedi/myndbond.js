/* Kennslumyndbönd eftir Gauta Eiríksson kennara (YouTube: @gautieirikssonkennari).
   Myndböndin má nota í kennslu en ekki breyta þeim. Síðan tengir aðeins á þau á YouTube.
   Tenglarnir koma úr kaflaáætlunum 1.–4. kafla í Stiku 3a og 5.–8. kafla í Stiku 3b.

   Nýtt myndband: bættu við einni línu í LISTI.
     y      auðkenni myndbandsins á YouTube (það sem kemur á eftir watch?v=)
     t      upphafstími í sekúndum (má sleppa)
     titill heiti myndbandsins
     k      kafli (1–8)
     einnig aðrir kaflar sem sýna myndbandið líka, t.d. [7]
     h      fyrirsögn á myndbandasíðunni (myndbönd með sömu fyrirsögn raðast saman)
     vs     veggspjöld sem sýna myndbandið, t.d. ["hringur"]
     upp    upprifjanir sem sýna myndbandið: {síða: [efni]}, t.d. {"rumfraedi": ["Hringur"]}. "*" = öll efni síðunnar
     hug    hugtök í hugtakasafninu sem sýna myndbandið
     ath    stutt athugasemd á myndbandasíðunni
*/
(function(){
  "use strict";
  var T = "tolur-og-reikningur", S = "tolfraedi-og-likur", M = "margfoldun-og-deiling", R = "rumfraedi",
      F = "forgangsrod", X = "hvada-tolu-taknar-x", ML = "maelingar", HT = "hve-langur-timi",
      AB = "almenn-brot-og-prosent", RB = "reikningur-med-brotum", PR = "prosentureikningur",
      RK = "reikningur", NT = "reikningur-med-negatifum-tolum", SV = "svigar-i-reikningi",
      MA = "mynstur-og-algebra", FT = "flutningar", RF = "reiknireglur-og-formulur", JV = "jofnur-a-vog",
      MG = "midgildi-og-medaltal", AH = "ad-finna-horn";

  var SVIGAR = {h:"Svigar í reikningi", vs:["forgangsrod", "svigar"], hug:["Svigar í reikningi"]};
  SVIGAR.upp = {}; SVIGAR.upp[T] = ["Forgangsröð"]; SVIGAR.upp[M] = ["Svigar og forgangsröð"]; SVIGAR.upp[F] = ["Svigar", "Svigi breytir svarinu"];
  SVIGAR.upp[RK] = ["Svigar í reikningi"]; SVIGAR.upp[SV] = ["*"];
  var FORGANGSROD = {h:"Forgangsröð reikniaðgerða", vs:["forgangsrod", "margirlidir"], hug:["Forgangsröð reikniaðgerða"]};
  FORGANGSROD.upp = {}; FORGANGSROD.upp[T] = ["Forgangsröð"]; FORGANGSROD.upp[M] = ["Svigar og forgangsröð"]; FORGANGSROD.upp[F] = ["*"]; FORGANGSROD.upp[RK] = ["Dæmi með mörgum liðum"];
  var OTHEKKT = {h:"Óþekkt stærð", vs:["jofnur"], hug:["Óþekkt tala"]};
  OTHEKKT.upp = {}; OTHEKKT.upp[M] = ["Finna x"]; OTHEKKT.upp[X] = ["*"];
  /* Sama myndband er líka í 8. kafla */
  var OTHEKKT8 = {}; OTHEKKT8[M] = ["Finna x"]; OTHEKKT8[X] = ["*"]; OTHEKKT8[MA] = ["Jöfnur", "Orðadæmi með x"]; OTHEKKT8[JV] = ["*"];
  var BROTPM = {h:"Samlagning og frádráttur", vs:["brotsamlagning"], hug:["Samnefnd brot"], upp:{}};
  BROTPM.upp[AB] = ["Samlagning og frádráttur"]; BROTPM.upp[RB] = ["Samnefnd brot", "Ósamnefnd brot"];
  var BROTMARGF = {h:"Margföldun", vs:["brotogheiltala", "brotsinnumbrot"], upp:{}};
  BROTMARGF.upp[AB] = ["Margföldun með heilli tölu", "Margföldun tveggja brota"]; BROTMARGF.upp[RB] = ["Heil tala sinnum brot", "Brot sinnum brot"];
  var PROSENT = {h:"Prósentureikningur", vs:["prosentureikningur"], hug:["Prósent"], upp:{}};
  PROSENT.upp[AB] = ["Prósentureikningur"]; PROSENT.upp[PR] = ["Prósent af tölu", "Afsláttur", "Hækkun"]; PROSENT.upp[RK] = ["Prósentureikningur"];
  function u(sida, efni){ var o = {}; o[sida] = efni; return o; }
  function u2(s1, e1, s2, e2){ var o = u(s1, e1); o[s2] = e2; return o; }
  function m(grunnur, o){ var r = {}, k; for(k in grunnur) r[k] = grunnur[k]; for(k in o) r[k] = o[k]; return r; }

  var LISTI = [
    /* 1. kafli – Tölur */
    {y:"E2yfBhAKSFU", titill:"Talnalína", k:1, h:"Talnalína og sætisgildi"},
    {y:"xQ-PS5xatKE", titill:"Skipta tölum upp eftir sætum", k:1, h:"Talnalína og sætisgildi", vs:["tugakerfid"], upp:u(T, ["Sætisgildi"]), hug:["Sætisgildi", "Að leysa tölu upp eftir sætum"]},
    {y:"-aGVllIHu4M", titill:"Tugabrot", k:1, h:"Tugabrot", vs:["tugakerfid"], upp:u(T, ["Tugabrot"]), hug:["Tugabrot"]},
    {y:"NZsyIG-8isw", t:6, titill:"Tugabrot – framhald", k:1, h:"Tugabrot", vs:["tugakerfid"], upp:u(T, ["Tugabrot"]), hug:["Tugabrot"]},
    {y:"uvhVMhulpSc", titill:"Samlagning tugabrota", k:1, h:"Tugabrot", vs:["samlagning"], upp:u2(T, ["Tugabrot"], RK, ["Samlagning og frádráttur"])},
    {y:"_azdlA_hPaY", titill:"Frádráttur tugabrota", k:1, h:"Tugabrot", vs:["samlagning"], upp:u2(T, ["Tugabrot"], RK, ["Samlagning og frádráttur"])},
    {y:"X0o2_prJ-LU", titill:"Negatífar tölur", k:1, h:"Negatífar tölur", vs:["negatifar"], upp:u(T, ["Negatífar tölur"]), hug:["Negatífar tölur"]},
    {y:"FQ5tCAzaVNE", t:4, titill:"Námundun", k:1, h:"Námundun", vs:["namundun"], upp:u(T, ["Námundun"]), hug:["Námundun og slumpreikningur"]},
    m(SVIGAR, {y:"tzs3kud5y50", titill:"Svigar í reikningi I", k:1}),
    m(SVIGAR, {y:"EZr9eBp_7hQ", titill:"Svigar", k:1}),
    m(SVIGAR, {y:"P-LXBn2NAA8", titill:"Reikningur – Svigar í reikningi", k:1, einnig:[7]}),

    /* 2. kafli – Tölfræði og líkur */
    {y:"f-cPohKabGQ", titill:"Hvað er tölfræði?", k:2, h:"Tölfræði og gögn", hug:["Gögn"]},
    {y:"GHTN2-TwohY", titill:"Hvað er tölfræði 2?", k:2, h:"Tölfræði og gögn", hug:["Gögn"]},
    {y:"CmhyiwP9yVI", titill:"Að vinna úr gögnum", k:2, h:"Tölfræði og gögn", vs:["myndrit"], hug:["Gögn"]},
    {y:"tuI_Cy5hhSU", titill:"Súlurit", k:2, h:"Myndrit", vs:["myndrit"], upp:u(S, ["Súlurit"]), hug:["Súlurit"]},
    {y:"jn0_bDl0254", titill:"Línurit", k:2, h:"Myndrit", vs:["myndrit"], hug:["Línurit"]},
    {y:"hn9UCrp_xPA", titill:"Skífurit", k:2, h:"Myndrit", vs:["myndrit"], upp:u(S, ["Skífurit"]), hug:["Skífurit"]},
    {y:"DBQMAoPiHTM", titill:"Tíðasta gildi", k:2, h:"Tíðasta gildi, miðgildi og meðaltal", vs:["midsaekni"], upp:u2(S, ["Tíðasta gildi"], MG, ["Tíðasta gildi"]), hug:["Tíðasta gildi"]},
    {y:"sRQNjf8fX8Q", titill:"Miðgildi", k:2, h:"Tíðasta gildi, miðgildi og meðaltal", vs:["midsaekni"], upp:u2(S, ["Miðgildi"], MG, ["Miðgildi – ein tala í miðjunni", "Miðgildi – tvær tölur í miðjunni"]), hug:["Miðgildi"]},
    {y:"a71DE8kon4M", titill:"Meðaltal", k:2, h:"Tíðasta gildi, miðgildi og meðaltal", vs:["midsaekni"], upp:u2(S, ["Meðaltal"], MG, ["Meðaltal", "Tala sem vantar"]), hug:["Meðaltal"]},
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
    {y:"2NOWJUcbwMs", titill:"Margföldun tugabrota", k:3, h:"Margföldun", vs:["tugabrot", "margftugir"], upp:u2(M, ["Tugabrot"], RK, ["Margföldun"])},
    {y:"k-70_xF_FG8", t:20, titill:"Deiling", k:3, h:"Deiling"},
    {y:"1yIHViw3174", t:22, titill:"Deiling – Uppsetning", k:3, h:"Deiling"},
    {y:"TRgwNiK6hVo", titill:"Deiling tugabrota", k:3, h:"Deiling", vs:["tugabrot"], upp:u(M, ["Tugabrot"])},
    m(FORGANGSROD, {y:"Ly0dWPRn7l4", titill:"Röð reikniaðgerða", k:3}),
    m(FORGANGSROD, {y:"Hk9lnYGmz_A", titill:"Forgangsröð reikniaðgerða", k:3}),
    m(OTHEKKT, {y:"AB_rKaOsWZc", titill:"Óþekkt stærð", k:3, einnig:[8], vs:["jofnur", "vog", "ordadaemi"], upp:OTHEKKT8}),
    m(OTHEKKT, {y:"NlgDWmT_nvA", titill:"Bókstafareikningur", k:3}),
    {y:"iW0i-DS6zQw", titill:"Töflureiknir", k:3, h:"Töflureiknir", vs:["toflureiknir"], upp:u(RK, ["Formúlur í töflureikni"]), hug:["Töflureiknir"]},

    /* 4. kafli – Rúmfræði */
    {y:"JhPfXpUvNlM", titill:"Rúmfræði – Að mæla horn", k:4, h:"Horn", upp:u(R, ["Horn"]), hug:["Horn", "Gráðubogi"]},
    {y:"iqGQ6TMj4ns", titill:"Grannhorn", k:4, h:"Horn", upp:u2(R, ["Grannhorn og topphorn"], AH, ["Horn á beinu striki"]), hug:["Grannhorn"]},
    {y:"XFRx2DFlvJE", titill:"Topphorn", k:4, h:"Horn", upp:u2(R, ["Grannhorn og topphorn"], AH, ["Topphorn"]), hug:["Topphorn"]},
    {y:"S_9TmK1SXRE", titill:"Einslæg horn", k:4, h:"Horn"},
    {y:"2FnhXBrFq4E", titill:"Samsíða línur", k:4, h:"Samsíða línur og miðþverill", hug:["Samsíða línur"]},
    {y:"KbgniCziibg", titill:"Miðþverill", k:4, h:"Samsíða línur og miðþverill", hug:["Miðþverill"]},
    {y:"a-91U4gDWxc", titill:"Geisli", k:4, h:"Hringurinn", vs:["hringur"], upp:u(R, ["Hringur"]), hug:["Geisli"]},
    {y:"qfafHQG5u10", titill:"Rúmfræði – Geiri", k:4, h:"Hringurinn", vs:["hringur"], upp:u(R, ["Hringur"]), hug:["Geiri"]},
    {y:"eYHBI4BO2As", titill:"Mælikvarði", k:4, h:"Mælikvarði", vs:["maelikvardi"], upp:u(R, ["Mælikvarði"]), hug:["Mælikvarði"]},

    /* 5. kafli – Mælingar (Stika 3b). Tvö myndbönd heita „Rúmmál“ í áætluninni og eru hér númeruð í sömu röð. */
    {y:"YvpATyvBN7s", t:5, titill:"Sætiskerfi", k:5, h:"Sætiskerfi og mælieiningar", vs:["maelieiningar"], upp:u(ML, ["Mælieiningar"]), hug:["Mælieiningar"]},
    {y:"-D4cSL4GAGw", titill:"Tugakerfi", k:5, h:"Sætiskerfi og mælieiningar", vs:["maelieiningar"], upp:u(ML, ["Mælieiningar"]), hug:["Mælieiningar"]},
    {y:"R7dEliSj8Ao", titill:"Ummál", k:5, h:"Ummál og flatarmál", vs:["flatarmal"], upp:u(ML, ["Ummál"]), hug:["Ummál"]},
    {y:"081mo2d25Hk", t:1, titill:"Flatarmál", k:5, h:"Ummál og flatarmál", vs:["flatarmal"], upp:u(ML, ["Flatarmál rétthyrninga"]), hug:["Flatarmál"]},
    {y:"vKPXlHvoQhw", titill:"Yfirborðsflatarmál", k:5, h:"Yfirborðsflatarmál", vs:["yfirbord"], upp:u(ML, ["Yfirborðsflatarmál"]), hug:["Yfirborðsflatarmál"]},
    {y:"JMQPYKCiOFo", titill:"Rúmmál 1", k:5, h:"Rúmmál", vs:["rummal"], upp:u(ML, ["Rúmmál"]), hug:["Rúmmál"]},
    {y:"331hYfNGsTE", titill:"Rúmmál 2", k:5, h:"Rúmmál", vs:["rummal"], upp:u(ML, ["Rúmmál"]), hug:["Rúmmál"]},
    {y:"QWpbB68RxpU", titill:"Rúmmál réttstrendings", k:5, h:"Rúmmál", vs:["rummal"], upp:u(ML, ["Rúmmál"]), hug:["Rúmmál", "Réttstrendingur"]},
    {y:"wZY8hvFKo7c", titill:"Mælingar – Rúmmál", k:5, h:"Rúmmál", vs:["rummal"], upp:u(ML, ["Rúmmál"]), hug:["Rúmmál"]},
    (function(){ var v = {y:"Cda3En2M-Ik", titill:"Mælingar – Vegalengd, hraði og tími", k:5, h:"Vegalengd, hraði og tími", vs:["hradi", "timi"], hug:["Vegalengd", "Meðalhraði"]};
      v.upp = {}; v.upp[ML] = ["Tími", "Vegalengd, hraði og tími"]; v.upp[HT] = ["*"]; return v; })(),

    /* 6. kafli – Almenn brot og prósent (Stika 3b) */
    {y:"JmwQSG0vCF0", titill:"Almenn brot", k:6, h:"Almenn brot", vs:["brot"], upp:u(AB, ["Hluti af heild og safni"]), hug:["Almennt brot", "Teljari og nefnari"]},
    {y:"IdzfjSang4k", titill:"Almenn brot 1", k:6, h:"Almenn brot", vs:["brot"], upp:u(AB, ["Hluti af heild og safni"]), hug:["Almennt brot", "Teljari og nefnari"]},
    m(BROTPM, {y:"6GR7u4SpZpw", titill:"Almenn brot og prósent – Samlagning með almennum brotum", k:6}),
    m(BROTPM, {y:"UVETlm4XrqE", titill:"Almenn brot og prósent – Frádráttur með almennum brotum", k:6}),
    m(BROTMARGF, {y:"HC1Akj19Z2U", titill:"Almenn brot og prósent – Margföldun með almennum brotum", k:6}),
    m(BROTMARGF, {y:"KRLpw7H494c", titill:"Margföldun almennra brota", k:6}),
    {y:"Gp_FVE7Mmx0", titill:"Almenn brot og prósent – Prósent – Hluti af heild", k:6, h:"Prósent, almenn brot og tugabrot", vs:["prosent"], upp:u(AB, ["Prósent, brot og tugabrot"]), hug:["Prósent", "Heild"]},
    {y:"L4PGPZei9gI", titill:"Samband milli almennra brota, tugabrota og prósentu", k:6, einnig:[7], h:"Prósent, almenn brot og tugabrot", vs:["prosent"], upp:u(AB, ["Prósent, brot og tugabrot"]), hug:["Prósent"]},
    m(PROSENT, {y:"llLgFVccaJQ", titill:"Almenn brot og prósent – Prósentureikningur", k:6}),
    m(PROSENT, {y:"N6_oCig0uJo", titill:"Prósent", k:6}),
    {y:"iqw_WP__gLI", titill:"Prósentuþríhyrningur", k:6, h:"Prósentureikningur", ath:"Önnur aðferð en á veggspjöldunum."},

    /* 7. kafli – Reikningur (Stika 3b). Tvö myndbönd í áætluninni eru þegar í 1. og 6. kafla og fá þess vegna einnig:[7] þar. */
    {y:"PVDCUeHCRRw", titill:"Námundun og slumpreikningur", k:7, h:"Námundun og slumpreikningur", vs:["slump", "namundun"], upp:u(RK, ["Námundun og slumpreikningur"]), hug:["Námundun og slumpreikningur", "Um það bil (≈)"]},
    {y:"bZCr3QwRYmU", titill:"Reikniaðgerðirnar fjórar", k:7, h:"Reikniaðgerðirnar fjórar", vs:["samlagning", "margftugir", "deilingtugir"], upp:u(RK, ["Samlagning og frádráttur", "Margföldun", "Deiling"]), hug:["Reikniaðgerðirnar fjórar"]},
    {y:"z9-JFdCYIas", titill:"Negatífar tölur", k:7, h:"Negatífar tölur", vs:["negreikningur"], upp:u2(RK, ["Negatífar tölur"], NT, ["*"]), hug:["Negatífar tölur", "Pósitíf tala"]},
    {y:"pXzMniLchvE", titill:"Víxlregla samlagningar", k:7, h:"Reiknireglur", vs:["reiknireglur"], upp:u(RK, ["Reiknireglur"]), hug:["Víxlregla"]},
    {y:"us52uZI6lZ8", titill:"Víxlregla margföldunar", k:7, h:"Reiknireglur", vs:["reiknireglur"], upp:u(RK, ["Reiknireglur"]), hug:["Víxlregla"]},
    {y:"AmBCNPVABds", titill:"Tengiregla", k:7, h:"Reiknireglur", vs:["reiknireglur"], upp:u(RK, ["Reiknireglur"]), hug:["Tengiregla"]},

    /* 8. kafli – Mynstur og algebra */
    {y:"_hXlJkqX1gQ", titill:"Flutningur", k:8, h:"Flutningar", vs:["flutningar"], upp:u2(MA, ["Flutningar"], FT, ["Hliðrun", "Speglun", "Snúningur"]), hug:["Flutningur"]},
    {y:"QZMq_3Lz2TY", titill:"Hliðrun", k:8, h:"Flutningar", vs:["hlidrun"], upp:u2(MA, ["Hnitakerfi og hliðrun"], FT, ["Hliðrun"]), hug:["Hliðrun"]},
    {y:"wFGspeUbkqk", titill:"Speglun", k:8, h:"Flutningar", vs:["speglun"], upp:u2(MA, ["Speglun og samhverfa"], FT, ["Speglun"]), hug:["Speglun"]},
    {y:"rhWLEpMMpYo", titill:"Snúningur", k:8, h:"Flutningar", vs:["snuningur"], upp:u2(MA, ["Snúningur"], FT, ["Snúningur"]), hug:["Snúningur"]},
    {y:"U5Jz-TdJvdY", titill:"Rúmfræði – Snúningur og horn", k:8, h:"Flutningar", vs:["snuningur"], upp:u2(MA, ["Snúningur"], FT, ["Snúningur"]), hug:["Snúningspunktur og snúningshorn"]},
    {y:"bSxA5Pp7ug8", t:108, titill:"Að rannsaka mynstur", k:8, h:"Mynstur", vs:["myndtolur"], upp:u2(MA, ["Myndtölur"], RF, ["Myndtölur"]), hug:["Myndtölur"]},
    {y:"HUQpVUGGfJ8", titill:"Ferningstölur", k:8, h:"Mynstur", vs:["myndtolur"], upp:u(MA, ["Myndtölur"]), hug:["Ferningstala"]},
    {y:"FunnNo11d1o", titill:"Talnamynstur", k:8, h:"Mynstur", vs:["talnamynstur", "talnarunur"], upp:u2(MA, ["Talnarunur og reiknireglur"], RF, ["Talnarunur"]), hug:["Talnaruna", "Reikniregla"]},
    {y:"QuPAe0Pi3nE", titill:"Algebra", k:8, h:"Algebra og jöfnur", vs:["formulur", "vog"], upp:u2(MA, ["Formúlur", "Jöfnur"], JV, ["*"]), hug:["Algebra"]},
    {y:"SRCN78IWyxY", titill:"Einfaldar jöfnur 1", k:8, h:"Algebra og jöfnur", vs:["vog", "jofnur"], upp:u2(MA, ["Jöfnur"], JV, ["*"]), hug:["Jafna"]}
  ];

  /* Kafli hverrar síðu: myndbönd úr sama kafla koma fyrst í upprifjun */
  var KAFLI_SIDU = {}; KAFLI_SIDU[T] = 1; KAFLI_SIDU[S] = 2; KAFLI_SIDU[M] = 3; KAFLI_SIDU[R] = 4; KAFLI_SIDU[F] = 3; KAFLI_SIDU[X] = 3; KAFLI_SIDU[ML] = 5; KAFLI_SIDU[HT] = 5; KAFLI_SIDU[AB] = 6; KAFLI_SIDU[RB] = 6; KAFLI_SIDU[PR] = 6; KAFLI_SIDU[RK] = 7; KAFLI_SIDU[NT] = 7; KAFLI_SIDU[SV] = 7; KAFLI_SIDU[MA] = 8; KAFLI_SIDU[FT] = 8; KAFLI_SIDU[RF] = 8; KAFLI_SIDU[JV] = 8; KAFLI_SIDU[MG] = 2; KAFLI_SIDU[AH] = 4;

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
  function iKafla(v, k){ return v.k === k || (v.einnig || []).indexOf(k) !== -1; }
  /* Myndbönd kaflans sjálfs koma á undan þeim sem eru skráð í öðrum kafla */
  function fyrirKafla(k){ return LISTI.filter(function(v){ return v.k === k; }).concat(LISTI.filter(function(v){ return v.k !== k && iKafla(v, k); })); }
  /* Röð: fyrst myndbönd sem eru merkt efninu sjálfu, svo myndbönd úr sama kafla og síðan */
  function fyrirUpprifjun(sida, efni){
    var k = KAFLI_SIDU[sida];
    function rod(v){ return (v.upp[sida].indexOf(efni) !== -1 ? 0 : 2) + (iKafla(v, k) ? 0 : 1); }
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
