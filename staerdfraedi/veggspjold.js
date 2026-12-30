/* Efni veggspjaldanna. Hvert veggspjald opnast á slóðinni veggspjald.html?v=<id>.
   Myndir eru teiknaðar með myndir.js. Í texta má merkja með [ ] það sem á að lita.
   Dæmin eru alltaf í ramma: skref.daemi (efst), auka.daemi og leidir.daemi. Settu nytt:true ef skipt er um dæmi. Þá verður ramminn blár
   og merktur „Nýtt dæmi“. Annars er hann merktur „Sama dæmi og efst“. merki: annar texti í merkið.
   Ef skipt er um dæmi inni í skrefi eða leið er daemi sett í liðinn sjálfan. Þá kemur lítill blár rammi í spjaldið. */
window.VEGGSPJOLD = {

  tugakerfid: {
    titill:"Tugakerfið og sætisgildi",
    inngangur:"Gildi tölustafs fer eftir því í hvaða sæti hann er. Hvert sæti er tíu sinnum stærra en sætið hægra megin við það.",
    aefa:[{heiti:"Æfingapróf: Tölur", slod:"tolur-og-reikningur.html"}],
    skref:{daemi:"78 412,564", lidir:[
      {t:"Finndu sætin", x:"Byrjaðu við kommuna. Vinstra megin eru einingar, tugir, hundruð, þúsundir og tugþúsundir. Hægra megin eru tíundu hlutar, hundraðshlutar og þúsundustu hlutar.",
       m:{teg:"saeti", tala:"78412,564"}},
      {t:"Hvað táknar tölustafurinn?", x:"Tölustafurinn 7 er í tugþúsundasætinu. Hann táknar 70 000. Tölustafurinn 6 er í hundraðshlutasætinu. Hann táknar 0,06.",
       m:{teg:"saeti", tala:"78412,564", merkt:[0,7]}},
      {t:"Leystu töluna upp eftir sætum", x:"Skráðu hvað hver tölustafur táknar og leggðu saman.",
       m:{teg:"jofnur", linur:[{s:"70 000 + 8 000 + 400 + 10 + 2"},{s:"+ 0,5 + 0,06 + 0,004"},{s:"= [78 412,564]"}]}},
      {t:"Núll aftast breytir engu", x:"Það má bæta núlli aftast við aukastafina án þess að talan breytist.",
       m:{teg:"jofnur", linur:[{s:"0,1 = 0,10", a:"1 tíundi hluti = 10 hundraðshlutar"},{s:"0,4 = 0,40"}]}}
    ]},
    leidir:{daemi:"Hvort er stærra, 0,4 eða 0,35?", nytt:true, x:"Svarið er alltaf 0,4.", lidir:[
      {t:"Sæti fyrir sæti", x:"Byrjaðu vinstra megin og berðu saman eitt sæti í einu.", m:{teg:"jofnur", linur:[{s:"0,[4]", a:"4 tíundu hlutar"},{s:"0,[3]5", a:"3 tíundu hlutar"}]}, svar:"0,4"},
      {t:"Bæta við núlli", x:"Láttu báðar tölurnar hafa jafn marga aukastafi.", m:{teg:"jofnur", linur:[{s:"0,4 = 0,40"},{s:"[0,40] > 0,35"}]}, svar:"0,4"},
      {t:"Hugsa í sentimetrum", x:"Ímyndaðu þér metra.", m:{teg:"jofnur", linur:[{s:"0,4 m = 40 cm"},{s:"0,35 m = 35 cm"}]}, svar:"0,4"}
    ], nidur:"Allar leiðirnar sýna að 0,4 er stærra en 0,35."},
    villur:[
      {t:"Fleiri tölustafir þýða ekki stærri tölu", samhengi:"0,35 og 0,4", rangt:["0,35 er stærra af því að 35 er meira en 4."], rett:["0,4 = 0,40 og 0,40 er stærra en 0,35."],
       x:"Berðu saman sæti fyrir sæti frá vinstri."},
      {t:"Tómt sæti gleymist", samhengi:"Sjötíu þúsund og fimm", rangt:["705"], rett:["70 005"],
       x:"Ef sæti er tómt er skrifað 0 í það."},
      {t:"Rangt gildi tölustafs", samhengi:"Hvað táknar 6 í 78 412,564?", rangt:["6","60"], rett:["0,06"],
       x:"6 er í hundraðshlutasætinu, öðru sæti á eftir kommunni."}
    ]
  },

  negatifar: {
    titill:"Negatífar tölur",
    inngangur:"Negatífar tölur eru minni en 0. Á talnalínu eru þær vinstra megin við 0 og á hitamæli fyrir neðan 0.",
    aefa:[{heiti:"Æfingapróf: Tölur", slod:"tolur-og-reikningur.html"}],
    skref:{daemi:"Hver er mismunurinn á −20° og 15°?", lidir:[
      {t:"Teiknaðu talnalínu", x:"Negatífar tölur eru vinstra megin við 0. Því lengra til vinstri, því minni er talan.",
       m:{teg:"talnalina", fra:-25, til:20, bil:5, merki:[-20,15], w:440}},
      {t:"Teldu frá −20 að 0", x:"Frá −20 að 0 eru 20.",
       m:{teg:"talnalina", fra:-25, til:20, bil:5, merki:[-20,15], w:440, stokk:[{fra:-20, til:0, t:"20"}]}},
      {t:"Teldu frá 0 að 15", x:"Frá 0 að 15 eru 15.",
       m:{teg:"talnalina", fra:-25, til:20, bil:5, merki:[-20,15], w:440, stokk:[{fra:-20, til:0, t:"20"},{fra:0, til:15, t:"15"}]}},
      {t:"Leggðu saman", x:"Mismunurinn á −20° og 15° er 35°.",
       m:{teg:"jofnur", linur:[{s:"20 + 15 = [35]"}]}}
    ]},
    auka:{titill:"Hiti sem hækkar og lækkar", x:"Þegar hitinn lækkar förum við til vinstri á talnalínunni. Þegar hann hækkar förum við til hægri.",
      m:[{teg:"talnalina", fra:-15, til:5, bil:5, w:420, merki:[-7,-12], stokk:[{fra:-7, til:-12, t:"lækkar um 5"}], titill:"−7 − 5 = −12"},
         {teg:"talnalina", fra:-15, til:5, bil:5, w:420, merki:[-15,-8], stokk:[{fra:-15, til:-8, t:"hækkar um 7"}], titill:"−15 + 7 = −8"}]},
    leidir:{daemi:"Hver er mismunurinn á −20 og 15?", x:"Svarið er alltaf 35.", lidir:[
      {t:"Í gegnum 0", x:"Teldu að 0 og svo frá 0.", m:{teg:"jofnur", linur:[{s:"20 + 15 = [35]"}]}, svar:"35"},
      {t:"Fimm í einu", x:"Teldu skref af 5 á hitamælinum frá −20 upp í 15.", m:{teg:"jofnur", linur:[{s:"−20, −15, −10, −5, 0, 5, 10, 15"},{s:"7 skref · 5 = [35]"}]}, svar:"35"}
    ], nidur:"Báðar leiðirnar gefa 35."},
    villur:[
      {t:"Dregið frá í stað þess að leggja saman", samhengi:"Mismunurinn á −20 og 15", rangt:["20 − 15 = 5"], rett:["20 + 15 = 35"],
       x:"Tölurnar eru sitt hvorum megin við 0. Þá eru fjarlægðirnar að 0 lagðar saman."},
      {t:"−5 talin stærri en −2", rangt:["−5 er stærra en −2 af því að 5 er meira en 2."], rett:["−5 er minna en −2."],
       x:"Því lengra til vinstri á talnalínunni, því minni er talan."},
      {t:"Farið í ranga átt", samhengi:"Hitinn er −7° og lækkar um 5°.", rangt:["−2°"], rett:["−12°"],
       x:"Þegar hitinn lækkar fer hann lengra niður fyrir 0."}
    ]
  },

  midsaekni: {
    titill:"Tíðasta gildi, miðgildi og meðaltal",
    inngangur:"Þessi þrjú gildi segja til um hvar „miðjan“ er í safni gagna.",
    aefa:[{heiti:"Aðferð: Tíðasta gildi, miðgildi og meðaltal", slod:"midgildi-og-medaltal.html"},{heiti:"Æfingapróf: Tölfræði og líkur", slod:"tolfraedi-og-likur.html"}],
    skref:{daemi:"Börnin mældu kastið hans Jens og fengu 5,47 m, 5,42 m, 5,46 m, 5,42 m og 5,43 m.", lidir:[
      {t:"Tíðasta gildi", x:"Talan sem kemur oftast fyrir. 5,42 kemur tvisvar fyrir.",
       m:{teg:"jofnur", linur:[{s:"5,47 – [5,42] – 5,46 – [5,42] – 5,43"},{s:"Tíðasta gildið er [5,42 m]"}]}},
      {t:"Miðgildi", x:"Raðaðu tölunum í stækkandi röð. Miðgildið er talan í miðjunni.",
       m:{teg:"jofnur", linur:[{s:"5,42 – 5,42 – [5,43] – 5,46 – 5,47"},{s:"Miðgildið er [5,43 m]"}]}},
      {t:"Meðaltal", x:"Leggðu allar tölurnar saman og deildu með fjölda talnanna.",
       m:{teg:"jofnur", linur:[{s:"5,42 + 5,42 + 5,43"},{s:"+ 5,46 + 5,47 = 27,2"},{s:"27,2 : 5 = [5,44]"}]}},
      {t:"Tvær tölur í miðjunni", daemi:"3, 4, 6 og 9", x:"Ef tölurnar eru fjórar eru tvær í miðjunni. Miðgildið er þá talan mitt á milli þeirra.",
       m:{teg:"jofnur", linur:[{s:"3 – [4] – [6] – 9"},{s:"(4 + 6) : 2 = [5]"}]}}
    ]},
    auka:{titill:"Meðaltal er að skipta jafnt", daemi:"Andrés á 4 kirsuber, Beta 3 og Sylvía 8. Þau skipta berjunum jafnt. Hve mörg fær hvert þeirra?", nytt:true, x:"Hvert þeirra fær 5 kirsuber. Meðaltalið er 5.",
      m:[{teg:"sulurit", gildi:[4,3,8], max:8, lina:5, nofn:["Andrés","Beta","Sylvía"]},{teg:"jofnur", linur:[{s:"4 + 3 + 8 = 15"},{s:"15 : 3 = [5]"}]}]},
    leidir:{daemi:"Andrés á 4 kirsuber, Beta 3 og Sylvía 8. Hvert er meðaltalið?", nytt:true, merki:"Sama dæmi og hér á undan", eftirAuka:true, x:"Svarið er alltaf 5.", lidir:[
      {t:"Leggja saman og deila", x:"Summa deilt með fjölda.", m:{teg:"jofnur", linur:[{s:"4 + 3 + 8 = 15"},{s:"15 : 3 = [5]"}]}, svar:"5"},
      {t:"Jafna út", x:"Sylvía gefur Andrési 1 ber og Betu 2.", m:{teg:"jofnur", linur:[{s:"4 + 1 = 5"},{s:"3 + 2 = 5"},{s:"8 − 3 = 5"}]}, svar:"5"},
      {t:"Súlurit", x:"Það sem er fyrir ofan línuna fyllir upp í það sem vantar.", m:{teg:"sulurit", gildi:[4,3,8], max:8, lina:5}, svar:"5"}
    ], nidur:"Allar leiðirnar gefa 5."},
    villur:[
      {t:"Ekki raðað fyrst", samhengi:"5,47 – 5,42 – 5,46 – 5,42 – 5,43", rangt:["Miðgildið er 5,46."], rett:["5,42 – 5,42 – 5,43 – 5,46 – 5,47","Miðgildið er 5,43."],
       x:"Raðaðu tölunum í stækkandi röð áður en þú finnur miðjuna."},
      {t:"Deilt með röngum fjölda", samhengi:"Úrkoma í eina viku: 7, 3, 0, 0, 5, 11 og 9 mm.", rangt:["35 : 5 = 7"], rett:["7 + 3 + 0 + 0 + 5 + 11 + 9 = 35","35 : 7 = 5"],
       x:"Dagarnir með 0 mm teljast líka með. Tölurnar eru sjö."},
      {t:"Talan eða hve oft hún kemur fyrir?", samhengi:"6, 3, 8, 5, 4, 5, 6, 2, 3, 6", rangt:["Tíðasta gildið er 3, því 6 kemur þrisvar fyrir."], rett:["Tíðasta gildið er 6."],
       x:"Tíðasta gildið er talan sjálf, ekki hve oft hún kemur fyrir."}
    ]
  },

  likur: {
    titill:"Líkur",
    inngangur:"Líkur segja til um möguleikana á því að atburður eigi sér stað. Þær eru skráðar með tölu frá 0 upp í 1.",
    aefa:[{heiti:"Æfingapróf: Tölfræði og líkur", slod:"tolfraedi-og-likur.html"}],
    skref:{daemi:"Í poka eru 12 plómur, 3 gular og 9 rauðar. Hverjar eru líkurnar á að fá gula plómu?", lidir:[
      {t:"Teldu allar plómurnar", x:"Í pokanum eru 12 plómur.", m:{teg:"plomur", gular:3, raudar:9}},
      {t:"Teldu þær sem passa", x:"3 plómur eru gular.", m:{teg:"plomur", gular:3, raudar:9, merkja:true}},
      {t:"Skrifaðu sem brot", x:"Gular plómur ofan við strikið, allar plómurnar fyrir neðan.", m:{teg:"jofnur", linur:[{s:"{3/12}"}]}},
      {t:"Styttu brotið", x:"Deildu í teljara og nefnara með 3.", m:{teg:"jofnur", linur:[{s:"{3/12} = [{1/4}]"}]}}
    ]},
    leidir:{daemi:"Hverjar eru líkurnar á að draga spaða úr spilastokki?", nytt:true, x:"Svarið er alltaf {1/4}.", lidir:[
      {t:"Telja spilin", x:"Í stokknum eru 52 spil og 13 þeirra eru spaðar.", m:{teg:"jofnur", linur:[{s:"{13/52} = [{1/4}]"}]}, svar:"{1/4}"},
      {t:"Telja sortirnar", x:"Sortirnar eru 4 og ein þeirra er spaði.", m:{teg:"jofnur", linur:[{s:"[{1/4}]"}]}, svar:"{1/4}"},
      {t:"Deila", x:"Hvert fjórða spil er spaði.", m:{teg:"jofnur", linur:[{s:"52 : 13 = 4"}]}, svar:"{1/4}"}
    ], nidur:"Allar leiðirnar gefa {1/4}."},
    villur:[
      {t:"Rangt fyrir neðan strikið", samhengi:"3 gular og 9 rauðar plómur", rangt:["{3/9}"], rett:["{3/12} = {1/4}"],
       x:"Fyrir neðan strikið eru allar plómurnar, líka þær gulu."},
      {t:"Líkur stærri en 1", rangt:["{12/3}"], rett:["{3/12}"],
       x:"Líkur eru aldrei stærri en 1. Plómurnar sem passa eru fyrir ofan strikið."},
      {t:"Líklegt er ekki öruggt", samhengi:"Magnea hittir körfuna 6 sinnum í 20 köstum.", rangt:["Hún hittir örugglega 3 sinnum í næstu 10 köstum."], rett:["Hún getur reiknað með að hitta um það bil 3 sinnum í 10 köstum."],
       x:"Líkur sem eru fundnar með tilraun segja hvað er líklegt, ekki hvað gerist örugglega."}
    ]
  },

  margfoldun: {
    titill:"Margföldun – rúðuaðferð",
    inngangur:"Bútaðu dæmið niður í minni hluta sem þú kannt að margfalda, reiknaðu hvern hluta og leggðu svo allt saman.",
    aefa:[{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"}],
    skref:{daemi:"22 · 12", lidir:[
      {t:"Bútaðu aðra töluna niður", x:"12 = 10 + 2. Þá er 22 · 12 sama og 22 · 10 og 22 · 2 lögð saman.",
       m:{teg:"rudunet", a:[22], b:[10,2]}},
      {t:"Reiknaðu hvern hluta", x:"Margföldun með 10 og 2 er þægileg.",
       m:{teg:"jofnur", linur:[{s:"22 · 10 = 220"},{s:"22 · 2 = 44"}]}},
      {t:"Leggðu saman", x:"Svarið er summa hlutanna.",
       m:{teg:"jofnur", linur:[{s:"220 + 44 = [264]"}]}},
      {t:"Bútaðu báðar tölurnar", x:"Það má líka búta 22 niður í 20 + 2. Þá verða reitirnir fjórir.",
       m:{teg:"rudunet", a:[20,2], b:[10,2]}}
    ]},
    auka:{titill:"Stærra dæmi", daemi:"34 · 46", nytt:true, x:"34 = 30 + 4 og 46 = 40 + 6. Hver reitur er reiknaður og svo er allt lagt saman: 1 200 + 160 + 180 + 24 = 1 564.",
      m:{teg:"rudunet", a:[30,4], b:[40,6]}},
    leidir:{daemi:"22 · 12", x:"Þú ræður hvernig þú bútar. Svarið er alltaf 264.", lidir:[
      {t:"12 = 10 + 2", x:"Bútaðu 12.", m:{teg:"jofnur", linur:[{s:"22 · 10 = 220"},{s:"22 · 2 = 44"},{s:"220 + 44 = [264]"}]}, svar:"264"},
      {t:"22 = 20 + 2", x:"Bútaðu 22.", m:{teg:"jofnur", linur:[{s:"12 · 20 = 240"},{s:"12 · 2 = 24"},{s:"240 + 24 = [264]"}]}, svar:"264"},
      {t:"12 = 6 + 6", x:"Bútaðu 12 í tvo jafna hluta.", m:{teg:"jofnur", linur:[{s:"22 · 6 = 132"},{s:"22 · 6 = 132"},{s:"132 + 132 = [264]"}]}, svar:"264"},
      {t:"Fjórir reitir", x:"Bútaðu báðar tölurnar.", m:{teg:"rudunet", a:[20,2], b:[10,2]}, svar:"200 + 20 + 40 + 4 = 264"}
    ], nidur:"Allar leiðirnar gefa 264. Veldu búta sem þér finnst þægilegt að margfalda með."},
    villur:[
      {t:"Aðeins tveir reitir", samhengi:"22 · 12", rangt:["20 · 10 + 2 · 2 = 200 + 4 = 204"], rett:["200 + 20 + 40 + 4 = 264"],
       x:"Þegar báðar tölurnar eru bútaðar verða reitirnir fjórir. Hér vantar 2 · 10 og 20 · 2."},
      {t:"Núll gleymist", samhengi:"30 · 40", rangt:["30 · 40 = 120"], rett:["3 · 4 = 12","30 · 40 = 1 200"],
       x:"Tugir sinnum tugir gefa hundruð. Tvö núll bætast aftan við."},
      {t:"Gleymt að leggja saman", samhengi:"22 · 12", rangt:["Svar: 44"], rett:["220 + 44 = 264"],
       x:"Svarið er summa allra hlutanna, ekki síðasti hlutinn."}
    ]
  },

  deiling: {
    titill:"Deiling – Stikuaðferð",
    inngangur:"Þú deilir með því að nota margföldun sem þú kannt. Þú ræður hve stór skrefin eru.",
    aefa:[{heiti:"Aðferð: Deiling – Stikuaðferð", slod:"deiling-stikuadferd.html"},{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"}],
    skref:{daemi:"5 215 : 5", lidir:[
      {t:"Uppsetning", x:"Skrifaðu dæmið og dragðu lóðrétta línu. Vinstra megin reiknum við. Hægra megin skráum við hve oft 5 kemst í töluna.",
       m:{teg:"deiling", tala:"5215", deilir:5, skref:[1000,40,3], syna:0}},
      {t:"Hjálparlisti", x:"Skrifaðu margföldun með 5 sem þú kannt vel. Þú ræður hvaða tölur þú notar.",
       m:{teg:"jofnur", linur:[{s:"5 · 1 = 5"},{s:"5 · 10 = 50"},{s:"5 · 100 = 500"},{s:"5 · 1 000 = 5 000"}]}},
      {t:"Veldu margföldun og dragðu frá", x:"Hve oft kemst 5 í 5 215? 5 · 1 000 = 5 000. Skrifaðu 1 000 hægra megin og dragðu 5 000 frá. Þá eru 215 eftir.",
       m:{teg:"deiling", tala:"5215", deilir:5, skref:[1000,40,3], syna:1}},
      {t:"Endurtaktu", x:"Hve oft kemst 5 í 215? 5 · 40 = 200. Skrifaðu 40 hægra megin og dragðu 200 frá. Þá eru 15 eftir.",
       m:{teg:"deiling", tala:"5215", deilir:5, skref:[1000,40,3], syna:2}},
      {t:"Haltu áfram þar til 0 er eftir", x:"5 · 3 = 15 og 15 − 15 = 0. Leggðu svo saman tölurnar hægra megin: 1 000 + 40 + 3 = 1 043.",
       m:{teg:"deiling", tala:"5215", deilir:5, skref:[1000,40,3]}},
      {t:"Prófaðu svarið", x:"Margfaldaðu svarið með 5. Ef þú færð 5 215 er svarið rétt.",
       m:{teg:"jofnur", linur:[{s:"5 · 1 043 = [5 215]"}]}}
    ]},
    leidir:{daemi:"5 215 : 5", x:"Allir nota sömu aðferð en velja margföldun sem þeir kunna. Svarið er alltaf 1 043.", lidir:[
      {t:"Stór skref", x:"Þúsund, svo tugir, svo einingar.", m:{teg:"deiling", tala:"5215", deilir:5, skref:[1000,40,3]}, svar:"1 000 + 40 + 3 = 1 043"},
      {t:"Tíu í einu", x:"Notar 5 · 10 = 50 aftur og aftur.", m:{teg:"deiling", tala:"5215", deilir:5, skref:[1000,10,10,10,10,3]}, svar:"1 000 + 10 + 10 + 10 + 10 + 3 = 1 043"},
      {t:"Fimm hundruð í einu", x:"Notar 5 · 500 og 5 · 20 tvisvar hvort.", m:{teg:"deiling", tala:"5215", deilir:5, skref:[500,500,20,20,3]}, svar:"500 + 500 + 20 + 20 + 3 = 1 043"},
      {t:"Eitt stórt skref", x:"Sér strax að 5 · 1 040 = 5 200.", m:{teg:"deiling", tala:"5215", deilir:5, skref:[1040,3]}, svar:"1 040 + 3 = 1 043"}
    ], nidur:"Fleiri skref eru ekki röng. Þau eru bara lengri leið að sama svari."},
    villur:[
      {t:"Of stórt skref", samhengi:"215 : 5", rangt:["5 · 50 = 250","215 − 250 gengur ekki"], rett:["5 · 40 = 200","215 − 200 = 15"],
       x:"Talan sem þú dregur frá má ekki vera stærri en talan fyrir ofan. Veldu minni margföldun."},
      {t:"Hætt of snemma", samhengi:"447 : 6", rangt:["6 · 70 = 420 og 27 eru eftir","Svar: 70 og 27 afgangs"], rett:["27 er stærra en 6, svo að 6 kemst oftar í 27.","6 · 4 = 24 og 3 eru eftir","Svar: 74 og 3 afgangs"],
       x:"Afgangurinn verður alltaf að vera minni en talan sem deilt er með."},
      {t:"Gleymt að leggja saman", samhengi:"5 215 : 5", rangt:["Svar: 3"], rett:["1 000 + 40 + 3 = 1 043"],
       x:"Svarið er summa allra talnanna hægra megin línunnar, ekki síðasta talan."}
    ]
  },

  ausa: {
    titill:"Deiling – Ausuaðferð",
    inngangur:"Fimm skref sem eru endurtekin: deila, margfalda, draga frá, færa niður og endurtaka.",
    aefa:[{heiti:"Aðferð: Deiling – Ausuaðferð", slod:"deiling-ausuadferd.html"},{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"}],
    skref:{daemi:"936 : 4", lidir:[
      {t:"Uppsetning", x:"Skrifaðu töluna sem á að deila undir strikið og töluna sem deilt er með vinstra megin. Svarið kemur ofan á strikið.",
       m:{teg:"ausa", tala:"936", deilir:4, skref:0}},
      {t:"Deila", x:"Hve oft kemst 4 í 9? 2 sinnum. Skrifaðu 2 ofan á strikið, beint fyrir ofan 9.",
       m:{teg:"ausa", tala:"936", deilir:4, skref:2}},
      {t:"Margfalda", x:"2 · 4 = 8. Skrifaðu 8 undir 9.",
       m:{teg:"ausa", tala:"936", deilir:4, skref:3}},
      {t:"Draga frá", x:"9 − 8 = 1.",
       m:{teg:"ausa", tala:"936", deilir:4, skref:4}},
      {t:"Færa niður", x:"Færðu næsta tölustaf, 3, niður við hliðina á 1. Nú er talan 13.",
       m:{teg:"ausa", tala:"936", deilir:4, skref:5}},
      {t:"Endurtaka", x:"Byrjaðu aftur á að deila. Talan 4 kemst 3 sinnum í 13. Haltu áfram þar til allir tölustafirnir hafa verið notaðir.",
       m:{teg:"ausa", tala:"936", deilir:4}}
    ]},
    auka:{titill:"Með afgangi", daemi:"447 : 6", nytt:true, x:"Þegar engir tölustafir eru eftir til að færa niður er talan neðst afgangurinn. Hann er alltaf minni en talan sem deilt er með.",
      m:[{teg:"ausa", tala:"447", deilir:6},{teg:"jofnur", linur:[{s:"447 : 6 = [74 og 3 afgangs]"}]}]},
    leidir:{daemi:"936 : 4", x:"Svarið er alltaf 234.", lidir:[
      {t:"Ausuaðferð", x:"Deila, margfalda, draga frá og færa niður.", m:{teg:"ausa", tala:"936", deilir:4}, svar:"234"},
      {t:"Stikuaðferð", x:"Margföldun sem þú kannt, skref fyrir skref.", m:{teg:"deiling", tala:"936", deilir:4, skref:[200,30,4]}, svar:"200 + 30 + 4 = 234"},
      {t:"Prófun með rúðuneti", x:"Margfaldaðu svarið með 4. Þá áttu að fá 936.", m:{teg:"rudunet", a:[200,30,4], b:[4]}, svar:"800 + 120 + 16 = 936"}
    ], nidur:"Allar leiðirnar sýna að 936 : 4 = 234."}
  },

  tugabrot: {
    titill:"Tugabrot – margföldun og deiling",
    inngangur:"Reiknaðu eins og með heilar tölur en hafðu sætin í huga: einingar, tíundu hlutar og hundraðshlutar.",
    aefa:[{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"}],
    skref:{daemi:"Froskur hoppar 2,7 cm í hverju hoppi. Hve langt kemst hann í 5 hoppum? 2,7 · 5", lidir:[
      {t:"Bútaðu tugabrotið", x:"2,7 = 2 + 0,7. Reiknaðu heilu töluna og tíundu hlutana hvort fyrir sig.",
       m:{teg:"rudunet", a:[2,0.7], b:[5]}},
      {t:"Tíundu hlutarnir", x:"0,7 eru 7 tíundu hlutar. 7 · 5 = 35 tíundu hlutar, sem eru 3,5.",
       m:{teg:"jofnur", linur:[{s:"7 · 5 = 35"},{s:"35 tíundu hlutar = [3,5]"}]}},
      {t:"Leggðu saman", x:"Froskurinn kemst 13,5 cm.",
       m:{teg:"jofnur", linur:[{s:"2 · 5 = 10"},{s:"0,7 · 5 = 3,5"},{s:"10 + 3,5 = [13,5]"}]}},
      {t:"Er svarið líklegt?", x:"2,7 er nálægt 3 og 3 · 5 = 15. Svarið 13,5 er nálægt 15, svo komman er á réttum stað.",
       m:{teg:"jofnur", linur:[{s:"3 · 5 = 15"},{s:"2,7 · 5 = [13,5]", a:"nálægt 15"}]}}
    ]},
    auka:{titill:"Deiling á sama hátt", daemi:"5 kg af perum kosta 67,5 kr. Hvað kostar 1 kg? 67,5 : 5", nytt:true, x:"Fyrst er athugað hve mörgum tugum er hægt að skipta, síðan einingum og loks tíundu hlutum.",
      m:{teg:"deiling", tala:"67,5", deilir:5, skref:[10,3,0.5]}},
    leidir:{daemi:"2,7 · 5", x:"Svarið er alltaf 13,5.", lidir:[
      {t:"Rúðunet", x:"Heila talan og tíundu hlutarnir hvor í sínum reit.", m:{teg:"rudunet", a:[2,0.7], b:[5]}, svar:"10 + 3,5 = 13,5"},
      {t:"Talnalína", x:"Fimm hopp sem eru 2,7 hvert.", m:{teg:"hopp", skref:2.7, fjoldi:5, max:15}, svar:"13,5"},
      {t:"Í tíundu hlutum", x:"2,7 eru 27 tíundu hlutar.", m:{teg:"jofnur", linur:[{s:"27 · 5 = 135"},{s:"135 tíundu hlutar = [13,5]"}]}, svar:"13,5"}
    ], nidur:"Allar leiðirnar gefa 13,5."},
    villur:[
      {t:"Tíundu hlutar sinnum tíundu hlutar", samhengi:"0,3 · 0,5", rangt:["0,3 · 0,5 = 1,5"], rett:["0,3 · 0,5 = 0,15"],
       x:"Tíundu hlutar sinnum tíundu hlutar verða hundraðshlutar. Á myndinni eru 15 litlir reitir af 100 litaðir.", m:{teg:"flatarmal", a:3, b:5}},
      {t:"Komman á röngum stað", rangt:["2,7 · 5 = 135","2,7 · 5 = 1,35"], rett:["2,7 · 5 = 13,5"],
       x:"Metið svarið fyrst: 2,7 er nálægt 3 og 3 · 5 = 15."},
      {t:"Aðeins annarri tölunni breytt", samhengi:"Hve margar 2,6 m langar gardínur fást úr 39 m af efni?", rangt:["39 : 2,6 = 39 : 26"], rett:["39 m = 390 dm og 2,6 m = 26 dm","390 : 26 = 15"],
       x:"Ef annarri tölunni er breytt verður að breyta hinni líka. Hér eru báðar lengdirnar skrifaðar í desimetrum."}
    ]
  },

  forgangsrod: {
    titill:"Forgangsröð reikniaðgerða",
    inngangur:"Í dæmum með fleiri en einni reikniaðgerð skiptir máli í hvaða röð er reiknað.",
    aefa:[{heiti:"Aðferð: Forgangsröð reikniaðgerða", slod:"forgangsrod.html"},{heiti:"Aðferð: Hvaða tölu táknar x?", slod:"hvada-tolu-taknar-x.html"},{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"},{heiti:"Æfingapróf: Tölur", slod:"tolur-og-reikningur.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{titill:"Reglan", lidir:[
      {t:"Svigar fyrst", x:"Reiknaðu fyrst það sem er inni í sviganum.", m:{teg:"jofnur", jafnt:true, linur:[{s:"68 − [(18 − 14)]"},{s:"68 − 4"},{s:"[64]"}]}},
      {t:"Síðan margföldun og deiling", x:"Ef engir svigar eru er fyrst margfaldað og deilt.", m:{teg:"jofnur", jafnt:true, linur:[{s:"60 + [5 · 4]"},{s:"60 + 20"},{s:"[80]"}]}},
      {t:"Síðast samlagning og frádráttur", x:"Þegar búið er að margfalda og deila er lagt saman og dregið frá.", m:{teg:"jofnur", jafnt:true, linur:[{s:"[5 · 6] − [12 : 3]"},{s:"30 − 4"},{s:"[26]"}]}},
      {t:"Tveir svigar", x:"Reiknaðu báða svigana fyrst.", m:{teg:"jofnur", jafnt:true, linur:[{s:"[(5 + 3)] · [(12 − 5)]"},{s:"8 · 7"},{s:"[56]"}]}}
    ]},
    leidir:{daemi:"Fimm börn kaupa hvert blýant á 12 kr. og strokleður á 6 kr. Hvað borga þau samtals?", nytt:true, x:"Talnadæmið er 5 · (12 + 6).", lidir:[
      {t:"Svigann fyrst", x:"Hvað borgar hvert barn?", m:{teg:"jofnur", linur:[{s:"12 + 6 = 18"},{s:"5 · 18 = 90"}]}, svar:"90 kr."},
      {t:"Hvor hlutur fyrir sig", x:"Hvað kosta allir blýantarnir og öll strokleðrin?", m:{teg:"jofnur", linur:[{s:"5 · 12 = 60"},{s:"5 · 6 = 30"},{s:"60 + 30 = 90"}]}, svar:"90 kr."}
    ], nidur:"Báðar leiðirnar gefa 90 kr. Þú ræður hvora leiðina þú notar."},
    villur:[
      {t:"Lagt saman fyrst", samhengi:"40 + 3 · 50", rangt:["= 43 · 50 = 2 150"], rett:["= 40 + 150 = 190"],
       x:"Margföldun kemur á undan samlagningu. Fjórir tíkallar og þrír fimmtíukallar eru 190 kr."},
      {t:"Svigann vantar", samhengi:"Egill á 500 kr. Hann kaupir blöðrur á 260 kr. og kerti á 50 kr. Hve mikið á hann eftir?", rangt:["500 − 260 + 50 = 290"], rett:["500 − (260 + 50) = 500 − 310 = 190"],
       x:"Egill borgar fyrir báða hlutina. Sviginn sýnir að allt verðið er dregið frá."},
      {t:"Ekki reiknað allt í sviganum fyrst", samhengi:"8 · (4 + 5)", rangt:["= 32 + 5 = 37"], rett:["= 8 · 9 = 72"],
       x:"Það sem er í sviganum er reiknað í heild áður en margfaldað er."}
    ]
  },

  hornasumma: {
    titill:"Hornasumma",
    inngangur:"Hornin í þríhyrningi eru alltaf samtals 180° og hornin í ferhyrningi samtals 360°. Þannig finnurðu horn sem vantar.",
    aefa:[{heiti:"Aðferð: Að finna horn", slod:"ad-finna-horn.html"},{heiti:"Æfingapróf: Rúmfræði", slod:"rumfraedi.html"}],
    skref:{daemi:"Í þríhyrningnum ABC er ∠A = 75° og ∠B = 35°. Hve stórt er ∠C?", lidir:[
      {t:"Hornasumma þríhyrnings er 180°", x:"Ef hornin þrjú eru klippt af og lögð hlið við hlið mynda þau beint strik, 180°.",
       m:{teg:"hornasumma", A:75, B:35}},
      {t:"Leggðu saman hornin sem eru gefin", x:"75° + 35° = 110°",
       m:{teg:"thri", A:75, B:35, merki:{A:"75°", B:"35°", C:"?"}, w:320, h:200}},
      {t:"Dragðu frá 180°", x:"180° − 110° = 70°",
       m:{teg:"thri", A:75, B:35, merki:{A:"75°", B:"35°", C:"70°"}, merkt:"C", w:320, h:200}},
      {t:"Prófaðu", x:"Leggðu öll hornin saman. Þú átt að fá 180°.",
       m:{teg:"jofnur", linur:[{s:"75° + 35° + 70° = [180°]"}]}}
    ]},
    auka:{titill:"Ferhyrningar: 360°", daemi:"Í ferhyrningi er ∠A = ∠B = 90° og ∠D = 125°. Hve stórt er ∠C?", nytt:true, x:"Hornalína skiptir ferhyrningi í tvo þríhyrninga, svo hornasumman er 2 · 180° = 360°. Hornin þrjú sem eru gefin eru samtals 305°. Þá er ∠C = 360° − 305° = 55°.",
      m:[{teg:"form", w:280, h:190, pts:[[30,160],[200,160],[250,40],[80,40]], hornalina:[0,2], nofn:["A","B","C","D"]},
         {teg:"form", w:250, h:240, pts:[[50,205],[206,205],[206,31],[50,140]], rett:[0,1], horn:{3:"125°", 2:"55°"}, merkt:"a2", nofn:["A","B","C","D"]}]},
    leidir:{daemi:"∠A = 75° og ∠B = 35°. Hve stórt er ∠C?", x:"Svarið er alltaf 70°.", lidir:[
      {t:"Leggja saman og draga frá", x:"Fyrst summa hornanna sem eru gefin.", m:{teg:"jofnur", linur:[{s:"75° + 35° = 110°"},{s:"180° − 110° = [70°]"}]}, svar:"70°"},
      {t:"Draga frá í tveimur skrefum", x:"Eitt horn í einu.", m:{teg:"jofnur", linur:[{s:"180° − 75° = 105°"},{s:"105° − 35° = [70°]"}]}, svar:"70°"},
      {t:"Telja upp í 180°", x:"Hvað vantar upp á 110° til að fá 180°?", m:{teg:"jofnur", linur:[{s:"110° + [70°] = 180°"}]}, svar:"70°"}
    ], nidur:"Allar leiðirnar gefa 70°."},
    villur:[
      {t:"360° í þríhyrningi", samhengi:"∠A = 75° og ∠B = 35°. Hve stórt er ∠C?", rangt:["360° − 110° = 250°"], rett:["180° − 110° = 70°"],
       x:"360° er hornasumma ferhyrnings. Í þríhyrningi eru hornin samtals 180°."},
      {t:"Rétta hornið gleymist", samhengi:"∠A er rétt horn og ∠B = 25°. Hve stórt er ∠C?", rangt:["180° − 25° = 155°"], rett:["90° + 25° = 115°","180° − 115° = 65°"],
       x:"Litli ferningurinn merkir rétt horn, 90°. Það þarf líka að draga það frá.", m:{teg:"thri", A:90, B:25, rett:"A", merki:{B:"25°", C:"?"}, w:240, h:160, pad:34}},
      {t:"Gleymt að deila með 2", samhengi:"Jafnarma þríhyrningur: ∠C = 40°. Hve stór eru ∠A og ∠B?", rangt:["∠A = ∠B = 180° − 40° = 140°"], rett:["180° − 40° = 140°","140° : 2 = 70°"],
       x:"Í jafnarma þríhyrningi eru tvö horn jafn stór. Þau skipta 140° á milli sín."}
    ]
  },

  maelikvardi: {
    titill:"Mælikvarði og einslaga myndir",
    inngangur:"Í einslaga myndum eru allar lengdir margfaldaðar með sömu tölu. Hlutfallið segir hve mörgum sinnum lengri eða styttri hliðarnar eru.",
    aefa:[{heiti:"Æfingapróf: Rúmfræði", slod:"rumfraedi.html"}],
    skref:{daemi:"Myndirnar 1 og 2 eru einslaga. Hve löng er hliðin FG?", lidir:[
      {t:"Finndu tvær samsvarandi hliðar", x:"AB = 5 cm og EF = 15 cm eru báðar gefnar.",
       m:{teg:"einslaga", a:[5,6,"5 cm","6 cm","h0"], b:[15,18,"15 cm","?","h0"], sc:9}},
      {t:"Finndu hlutfallið", x:"15 : 5 = 3. Hliðarnar í mynd 2 eru þrisvar sinnum lengri. Hlutfallið milli myndar 1 og myndar 2 er 1 : 3.",
       m:{teg:"jofnur", linur:[{s:"15 : 5 = [3]"},{s:"1 : 3", a:"mynd 1 : mynd 2"}]}},
      {t:"Margfaldaðu", x:"BC = 6 cm, svo FG = 6 cm · 3 = 18 cm.",
       m:{teg:"einslaga", a:[5,6,"5 cm","6 cm","h1"], b:[15,18,"15 cm","18 cm","h1"], sc:9}}
    ]},
    auka:{titill:"Mælikvarði á teikningu", x:"Fyrri talan á við teikninguna og seinni talan raunveruleikann.",
      m:{teg:"jofnur", linur:[{s:"[1] : 100", a:"Minnkun. Einn cm á teikningu táknar 100 cm í raun."},{s:"[2] : 1", a:"Stækkun. Tveir cm á teikningu tákna 1 cm í raun."},{s:"[1] : 18", a:"Líkan af bíl er 25 cm. Bíllinn er 25 · 18 = 450 cm í raun."}]}},
    leidir:{daemi:"Hve löng er hliðin FG?", x:"Svarið er alltaf 18 cm.", lidir:[
      {t:"Margfalda með hlutfallinu", x:"Finndu hlutfallið og margfaldaðu.", m:{teg:"jofnur", linur:[{s:"15 : 5 = 3"},{s:"6 · 3 = [18]"}]}, svar:"18 cm"},
      {t:"Tafla", x:"Báðar hliðarnar eru margfaldaðar með sömu tölu.", m:{teg:"tafla", haus:["","AB og EF","BC og FG"], radir:[["Mynd 1","5 cm","6 cm"],["Mynd 2","15 cm","?"],["Margfaldað með","3","3"]], hl:2}, svar:"18 cm"},
      {t:"Leggja saman", x:"15 er 5 + 5 + 5. Þá er FG 6 + 6 + 6.", m:{teg:"jofnur", linur:[{s:"6 + 6 + 6 = [18]"}]}, svar:"18 cm"}
    ], nidur:"Allar leiðirnar gefa 18 cm."},
    villur:[
      {t:"Lagt við í stað þess að margfalda", samhengi:"AB = 5 cm, EF = 15 cm og BC = 6 cm. Hve löng er FG?", rangt:["15 − 5 = 10","FG = 6 + 10 = 16 cm"], rett:["15 : 5 = 3","FG = 6 · 3 = 18 cm"],
       x:"Í einslaga myndum eru allar hliðar margfaldaðar með sömu tölu. Ef sama tala er lögð við allar hliðar breytist lögunin."},
      {t:"Röðinni í mælikvarða ruglað", rangt:["1 : 100 merkir að teikningin sé 100 sinnum stærri."], rett:["1 : 100 merkir að 1 cm á teikningunni tákni 100 cm í raun. Það er minnkun."],
       x:"Fyrri talan á alltaf við teikninguna."},
      {t:"Margfaldað þegar á að deila", samhengi:"Hlutfallið milli hrings 1 og hrings 2 er 5 : 1. Geisli hrings 1 er 25 cm.", rangt:["Geisli hrings 2 = 25 · 5 = 125 cm"], rett:["Hringur 2 er minni.","25 : 5 = 5 cm"],
       x:"Athugaðu fyrst hvort myndin sem þú leitar að er stærri eða minni."}
    ]
  },
  namundun: {
    titill:"Námundun og slumpreikningur",
    inngangur:"Að námunda er að finna tölu sem er nálægt og þægilegra að reikna með. Í slumpreikningi námundum við fyrst og reiknum svo um það bil.",
    aefa:[{heiti:"Æfingapróf: Tölur", slod:"tolur-og-reikningur.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"Námundaðu 3,46 að næsta tíunda hluta.", lidir:[
      {t:"Finndu sætið", x:"Að námunda að næsta tíunda hluta merkir að svarið á að hafa einn aukastaf. Í 3,46 er 4 í tíundu hlutunum.",
       m:{teg:"saeti", tala:"3,46", merkt:[2]}},
      {t:"Skoðaðu næsta tölustaf", x:"Tölustafurinn strax á eftir tíundu hlutunum er 6.",
       m:{teg:"saeti", tala:"3,46", merkt:[3]}},
      {t:"Upp eða niður?", x:"Ef tölustafurinn er 0, 1, 2, 3 eða 4 er námundað niður. Ef hann er 5, 6, 7, 8 eða 9 er námundað upp. Hér er hann 6, svo við námundum upp. 3,46 er líka nær 3,5 en 3,4.",
       m:{teg:"talnalina", fra:340, til:350, bil:1, deilir:100, aukastafir:2, merkiHvert:5, merki:[346], merkiTexti:["3,46"], stokk:[{fra:346, til:350, t:"styttra"}], w:340}},
      {t:"Skrifaðu svarið", x:"Táknið ≈ merkir „um það bil“.",
       m:{teg:"jofnur", linur:[{s:"3,46 ≈ [3,5]"}]}}
    ]},
    auka:{titill:"Að námunda að ólíkum sætum", daemi:"12 856,239", nytt:true, x:"Sama tala námundast á ólíkan hátt eftir því að hvaða sæti er námundað.",
      m:{teg:"tafla", haus:["Námundað að","12 856,239"], radir:[["næsta hundraði","12 900"],["næstu heilu tölu","12 856"],["næsta tíunda hluta","12 856,2"]]}},
    leidir:{daemi:"Lísa á 500 kr. Hún vill kaupa húfu á 199 kr. og trefil á 299 kr. Á hún nóga peninga?", nytt:true, lidir:[
      {t:"Slumpreikningur", x:"Námundaðu að næsta hundraði og reiknaðu.", m:{teg:"jofnur", linur:[{s:"199 ≈ 200 og 299 ≈ 300"},{s:"200 + 300 = [500]"}]}, svar:"Um það bil 500 kr. Mjög nálægt!"},
      {t:"Reikna nákvæmlega", x:"Leggðu verðin saman.", m:{teg:"jofnur", linur:[{s:"199 + 299 = [498]"},{s:"500 − 498 = 2"}]}, svar:"Hún á nóg. 2 kr. eru eftir"},
      {t:"Hugsa um hvað munar", x:"Hvort verð er 1 kr. minna en heilt hundrað.", m:{teg:"jofnur", linur:[{s:"200 + 300 = 500"},{s:"500 − 1 − 1 = [498]"}]}, svar:"Hún á nóg. 2 kr. eru eftir"}
    ], nidur:"Slumpreikningurinn sýnir fljótt að verðið er nálægt 500 kr. Þegar svarið er svona nálægt er gott að reikna nákvæmlega."}
  },

  talnarunur: {
    titill:"Talnarunur",
    inngangur:"Í talnarunu fylgja tölurnar ákveðinni reglu. Þegar þú hefur fundið regluna geturðu fundið næstu tölur.",
    aefa:[{heiti:"Æfingapróf: Tölur", slod:"tolur-og-reikningur.html"},{heiti:"Aðferð: Reiknireglur og formúlur", slod:"reiknireglur-og-formulur.html?efni=talnarunur"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Hverjar eru næstu þrjár tölur? 0,001 – 0,004 – 0,007 – 0,010 – …", lidir:[
      {t:"Skoðaðu tvær fyrstu tölurnar", x:"Hve mikið breytist talan? 0,004 − 0,001 = 0,003.",
       m:{teg:"runa", tolur:["0,001","0,004"], merki:["+0,003"]}},
      {t:"Athugaðu hvort reglan gildir", x:"0,004 + 0,003 = 0,007 og 0,007 + 0,003 = 0,010. Reglan er að leggja 0,003 við.",
       m:{teg:"runa", tolur:["0,001","0,004","0,007","0,010"], merki:["+0,003","+0,003","+0,003"]}},
      {t:"Haltu áfram með regluna", x:"Leggðu 0,003 við síðustu töluna þrisvar sinnum.",
       m:{teg:"runa", tolur:["0,010","0,013","0,016","0,019"], merki:["+0,003","+0,003","+0,003"], nytt:1}}
    ]},
    auka:{titill:"Ólíkar reglur", x:"Reglan getur verið að leggja sömu tölu við, draga frá eða margfalda. Stundum stækkar bilið í hverju skrefi.",
      m:[{teg:"runa", tolur:["0,072","0,063","0,054","0,045"], merki:["−0,009","−0,009","−0,009"]},
         {teg:"runa", tolur:["0,02","0,04","0,08","0,16"], merki:["· 2","· 2","· 2"]},
         {teg:"runa", tolur:["0,002","0,004","0,008","0,014"], merki:["+0,002","+0,004","+0,006"]}]},
    leidir:{daemi:"Hvaða tala verður númer 10 í talnarununni 0,04 – 0,08 – 0,12 – …?", nytt:true, lidir:[
      {t:"Skref fyrir skref", x:"Leggðu 0,04 við aftur og aftur þar til komin eru 10 tölur.", m:{teg:"jofnur", linur:[{s:"0,04 – 0,08 – 0,12"},{s:"0,16 – 0,20 – 0,24"},{s:"0,28 – 0,32 – 0,36"},{s:"[0,40]", a:"tala nr. 10"}]}, svar:"Tala númer 10 er 0,40"},
      {t:"Tafla", x:"Skráðu númerið og töluna hlið við hlið.", m:{teg:"tafla", haus:["Nr.","Tala"], radir:[["1","0,04"],["2","0,08"],["3","0,12"],["…","…"],["9","0,36"],["10","?"]], hl:5}, svar:"0,36 + 0,04 = 0,40"},
      {t:"Sjá mynstrið", x:"Tala númer 1 er 1 · 0,04, númer 2 er 2 · 0,04 og svo framvegis.", m:{teg:"jofnur", linur:[{s:"10 · 0,04 = [0,40]"}]}, svar:"Tala númer 10 er 0,40"}
    ], nidur:"Allar leiðirnar gefa 0,40. Margföldun er fljótlegust þegar talan er langt úti í rununni."}
  },

  myndrit: {
    titill:"Myndrit: súlurit, línurit og skífurit",
    inngangur:"Myndrit sýna gögn á myndrænan hátt. Súlurit, línurit og skífurit henta hvert sínum gögnum.",
    aefa:[{heiti:"Æfingapróf: Tölfræði og líkur", slod:"tolfraedi-og-likur.html"}],
    skref:{daemi:"Búðu til súlurit sem sýnir hvað fólkið gerir á meðan það bíður eftir flugvélinni.", lidir:[
      {t:"Settu gögnin í töflu", x:"Teldu hve margir eru í hverjum flokki.",
       m:{teg:"tafla", haus:["Hvað gerir fólkið?","Fjöldi"], radir:[["Rabbar","6"],["Les","3"],["Sefur","2"],["Spilar á spil","1"]]}},
      {t:"Teiknaðu ásana", x:"Flokkarnir fara á lárétta ásinn (x-ásinn). Fjöldinn fer á lóðrétta ásinn. Hafðu jöfn bil á milli talnanna.",
       m:{teg:"sulurit", gildi:[0,0,0,0], nofn:["Rabbar","Les","Sefur","Spilar"], max:6}},
      {t:"Ein súla fyrir hvern flokk", x:"Hæð súlunnar segir til um fjöldann í flokknum. Allar súlurnar eru jafn breiðar.",
       m:{teg:"sulurit", gildi:[6,3,2,1], nofn:["Rabbar","Les","Sefur","Spilar"], max:6}},
      {t:"Lestu úr myndritinu", x:"Flestir rabba saman. Fæstir spila á spil. Gefðu myndritinu líka heiti."}
    ]},
    auka:{titill:"Línurit", x:"Línurit er svipað og súlurit nema að flokkarnir á x-ásnum eru samhangandi, t.d. ár eða klukkustundir. Ferill er dreginn milli punktanna. Hér er hitinn á vatni í hitakönnu.",
      m:{teg:"linurit", gildi:[93,78,69,64,61], nofn:["0","3","6","9","12"], min:50, max:100, skref:10, xas:"Klukkustundir", yas:"Hiti (°C)", w:320}},
    leidir:{daemi:"Hvað gerir fólkið á meðan það bíður eftir flugvélinni?", merki:"Sömu gögn og efst", x:"Sömu gögn má sýna á ólíkan hátt. Hvaða myndrit hentar best fer eftir því hvað á að sjást.", lidir:[
      {t:"Tafla", x:"Sýnir nákvæmar tölur.", m:{teg:"tafla", haus:["Flokkur","Fjöldi"], radir:[["Rabbar","6"],["Les","3"],["Sefur","2"],["Spilar","1"]]}, svar:"Samtals 12 manns"},
      {t:"Súlurit", x:"Gott til að bera saman flokkana.", m:{teg:"sulurit", gildi:[6,3,2,1], nofn:["Rabbar","Les","Sefur","Spilar"], max:6}, svar:"Flestir rabba"},
      {t:"Skífurit", x:"Gott til að sjá hve stór hver flokkur er af heildinni. Hver geiri táknar einn flokk.", m:{teg:"skifurit", hlutar:[180,90,60,30], nofn:["Rabbar","Les","Sefur","Spilar"]}, svar:"Helmingurinn rabbar"}
    ], nidur:"Öll myndritin sýna sömu gögn. Súlurit hentar til að bera saman flokka og skífurit til að sjá hlutfallið af heildinni."}
  },

  hlutfoll: {
    titill:"Hlutföll",
    inngangur:"Hlutfall er samanburður á tveimur söfnum. Það segir til um hve mikið er í hvoru safni.",
    aefa:[{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"}],
    skref:{daemi:"Í perlukeðju eru 12 rauðar og 8 bláar perlur. Hvert er hlutfallið milli rauðra og blárra perla?", lidir:[
      {t:"Það sem er nefnt fyrst kemur fyrst", x:"Rauðu perlurnar eru nefndar fyrst. Þess vegna kemur fjöldi rauðra perla fyrst. Hlutfallið er 12 : 8.",
       m:{teg:"perlur", r:12, b:8}},
      {t:"Skiptu í jafna hópa", x:"Settu perlurnar saman fjórar og fjórar. Þá verða 3 hópar af rauðum perlum og 2 hópar af bláum.",
       m:{teg:"perlur", r:12, b:8, hopur:4}},
      {t:"Fullstyttu hlutfallið", x:"12 : 8 og 3 : 2 eru jöfn hlutföll. 3 : 2 er hlutfallið skráð á einfaldasta hátt. Þá er það fullstytt.",
       m:{teg:"jofnur", orvar:true, linur:[{s:"12 : 8"},{s:"[3 : 2]", a:"Deilt með 4 í báðar tölurnar."}]}},
      {t:"Röðin skiptir máli", x:"Ef spurt er um hlutfallið milli blárra og rauðra perla koma bláu perlurnar fyrst.",
       m:{teg:"jofnur", linur:[{s:"rauðar : bláar = [3 : 2]"},{s:"bláar : rauðar = [2 : 3]"}]}}
    ]},
    leidir:{daemi:"Í ítalska fánanum er hlutfallið milli breiddar og hæðar 3 : 2. Ítalskur fáni er 20 cm hár. Hve breiður er hann?", nytt:true, lidir:[
      {t:"Margfalda báðar tölurnar", x:"Hvað þarf að margfalda 2 með til að fá 20? Margfaldaðu 3 með sömu tölu.", m:{teg:"tafla", haus:["","Breidd","Hæð"], radir:[["Hlutfall","3","2"],["Sinnum 10","30 cm","20 cm"]], hl:1}, svar:"3 · 10 = 30 cm"},
      {t:"Finna einn hlut", x:"Hæðin er 2 hlutar. Einn hlutur er 20 : 2 = 10 cm. Breiddin er 3 hlutar.", m:{teg:"jofnur", linur:[{s:"20 : 2 = 10"},{s:"3 · 10 = [30]"}]}, svar:"30 cm"},
      {t:"Margfalda með 1,5", x:"3 : 2 merkir að breiddin er {3/2} af hæðinni. {3/2} er sama og 1,5.", m:{teg:"jofnur", linur:[{s:"20 · 1,5 = [30]"}]}, svar:"30 cm"}
    ], nidur:"Allar leiðirnar gefa 30 cm."}
  },

  moguleikar: {
    titill:"Fjöldi möguleika",
    inngangur:"Við finnum fjölda möguleika á að raða saman hlutum úr tveimur eða fleiri söfnum með því að margfalda saman fjöldann í söfnunum.",
    aefa:[{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"}],
    skref:{daemi:"Elín á 2 hálskeðjur og 4 viðhengi. Á hve marga vegu getur hún valið saman eina keðju og eitt viðhengi?", lidir:[
      {t:"Teldu í hvoru safni", x:"Keðjurnar eru 2 og viðhengin eru 4.",
       m:{teg:"tafla", haus:["Safn","Fjöldi"], radir:[["Keðjur","2"],["Viðhengi","4"]]}},
      {t:"Teiknaðu tré", x:"Frá hvorri keðju liggja 4 greinar, ein fyrir hvert viðhengi. Hver grein er einn möguleiki.",
       m:{teg:"trjamynd", a:["Keðja 1","Keðja 2"], b:["Viðhengi 1","Viðhengi 2","Viðhengi 3","Viðhengi 4"], aw:72, bw:92}},
      {t:"Margfaldaðu", x:"Í hvora keðju getur hún notað fjögur viðhengi.",
       m:{teg:"jofnur", linur:[{s:"2 · 4 = [8]", a:"Möguleikarnir eru 8."}]}}
    ]},
    auka:{titill:"Fleiri en tvö söfn", daemi:"Á hamborgarastað má velja milli 4 hamborgara, 4 drykkja og 2 tegunda af kartöflum. Hve marga ólíka matseðla er hægt að velja?", nytt:true, x:"Margfaldaðu fjöldann í öllum söfnunum.",
      m:{teg:"jofnur", linur:[{s:"4 · 4 · 2 = [32]", a:"Matseðlarnir eru 32."}]}},
    leidir:{daemi:"Í matsalnum má velja milli 3 brauðtegunda og 4 áleggstegunda. Hve margar ólíkar brauðsneiðar er hægt að fá?", nytt:true, lidir:[
      {t:"Tré", x:"Ein grein fyrir hverja samsetningu.", m:{teg:"trjamynd", a:["Gróft","Fínt","Rúgbrauð"], b:["Ostur","Skinka","Egg","Kæfa"], lh:20, aw:78, bw:62}, svar:"12 brauðsneiðar"},
      {t:"Tafla", x:"Áleggið í línunum og brauðið í dálkunum. Hver reitur er ein brauðsneið.", m:{teg:"tafla", haus:["","Gróft","Fínt","Rúgbr."], radir:[["Ostur","✓","✓","✓"],["Skinka","✓","✓","✓"],["Egg","✓","✓","✓"],["Kæfa","✓","✓","✓"]]}, svar:"4 línur · 3 dálkar = 12"},
      {t:"Margföldun", x:"Margfaldaðu fjöldann í söfnunum tveimur.", m:{teg:"jofnur", linur:[{s:"3 · 4 = [12]"}]}, svar:"12 brauðsneiðar"}
    ], nidur:"Allar leiðirnar gefa 12. Margföldun er fljótlegust þegar söfnin eru stór."}
  },

  frumtolur: {
    titill:"Frumtölur og samsettar tölur",
    inngangur:"Frumtala er heil tala stærri en 1 sem aðeins er hægt að deila í með tölunni 1 og tölunni sjálfri. Samsetta tölu má skrifa sem margfeldi minni talna, t.d. 51 = 3 · 17.",
    aefa:[{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"}],
    skref:{daemi:"Er 51 frumtala eða samsett tala?", lidir:[
      {t:"Prófaðu að deila með 2", x:"51 er oddatala, svo 2 gengur ekki upp í 51.",
       m:{teg:"jofnur", linur:[{s:"51 : 2 = 25 og 1 afgangs"}]}},
      {t:"Prófaðu að deila með 3", x:"3 gengur upp í 51 án afgangs. Þá er 3 þáttur í 51.",
       m:{teg:"jofnur", linur:[{s:"51 : 3 = [17]"}]}},
      {t:"Skrifaðu sem margfeldi", x:"51 hefur fleiri þætti en 1 og 51. Þess vegna er 51 samsett tala.",
       m:{teg:"jofnur", linur:[{s:"51 = [3 · 17]"}]}},
      {t:"Ef enginn þáttur finnst", daemi:"Er 23 frumtala eða samsett tala?", x:"Hvorki 2, 3 né 5 gengur upp í 23. 5 · 5 = 25 er stærra en 23, svo það þarf ekki að prófa fleiri tölur. 23 er frumtala.",
       m:{teg:"jofnur", linur:[{s:"23 : 2 = 11 og 1 afgangs"},{s:"23 : 3 = 7 og 2 afgangs"},{s:"23 : 5 = 4 og 3 afgangs"}]}}
    ]},
    auka:{titill:"Frumtölurnar upp í 50", x:"Talan 2 er minnsta frumtalan. Allar aðrar sléttar tölur eru samsettar tölur því að það má deila í þær með 2. Allar frumtölur nema 2 eru oddatölur.",
      m:{teg:"talnatafla", til:50, merkt:[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47]}},
    leidir:{daemi:"Finndu alla þætti tölunnar 36 sem eru frumtölur.", nytt:true, lidir:[
      {t:"Byrja á 4 · 9", x:"Skiptu hverri tölu í þætti þar til aðeins frumtölur eru eftir.", m:{teg:"thattatre", tre:{t:36, b:[{t:4, b:[2,2]},{t:9, b:[3,3]}]}}, svar:"36 = 2 · 2 · 3 · 3"},
      {t:"Byrja á 6 · 6", x:"Önnur byrjun, sama aðferð.", m:{teg:"thattatre", tre:{t:36, b:[{t:6, b:[2,3]},{t:6, b:[2,3]}]}}, svar:"36 = 2 · 2 · 3 · 3"},
      {t:"Deila með minnstu frumtölunni", x:"Deildu með 2 eins lengi og hægt er, svo með 3.", m:{teg:"jofnur", linur:[{s:"36 : 2 = 18"},{s:"18 : 2 = 9"},{s:"9 : 3 = 3"}]}, svar:"36 = 2 · 2 · 3 · 3"}
    ], nidur:"Allar leiðirnar enda á sömu frumtölunum. Þættirnir í 36 sem eru frumtölur eru 2 og 3."}
  },

  jofnur: {
    titill:"Hvaða tölu táknar x?",
    inngangur:"x táknar óþekkta tölu. Hyldu hlutann sem x er í og spurðu: Hvaða tala á að vera þarna?",
    aefa:[{heiti:"Aðferð: Hvaða tölu táknar x?", slod:"hvada-tolu-taknar-x.html"},{heiti:"Aðferð: Forgangsröð reikniaðgerða", slod:"forgangsrod.html"},{heiti:"Aðferð: Jöfnur á vog", slod:"jofnur-a-vog.html"},{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"(29 − x) : 4 = 6", lidir:[
      {t:"Hyldu hlutann sem x er í", x:"Sviginn er einn hluti. Hyldu allan svigann.",
       m:{teg:"jofnur", orvar:true, linur:[{s:"[(29 − x)] : 4 = 6"},{s:"[?] : 4 = 6"}]}},
      {t:"Finndu töluna undir kassanum", x:"Hvaða tala deilt með 4 er 6? Það er 24, því að 24 : 4 = 6.",
       m:{teg:"jofnur", linur:[{s:"[24] : 4 = 6"}]}},
      {t:"Nú veistu hvað er í sviganum", x:"29 − x = 24. Hyldu x. Hvaða tölu þarf að draga frá 29 til að fá 24?",
       m:{teg:"jofnur", orvar:true, linur:[{s:"29 − x = 24"},{s:"29 − [?] = 24"}]}},
      {t:"Finndu x", x:"29 − 5 = 24. Þá hlýtur x að tákna 5.",
       m:{teg:"jofnur", linur:[{s:"x = [5]"}]}},
      {t:"Prófaðu svarið", x:"Settu 5 í staðinn fyrir x og reiknaðu í réttri röð. Ef þú færð 6 er svarið rétt.",
       m:{teg:"jofnur", jafnt:true, linur:[{s:"(29 − 5) : 4"},{s:"24 : 4"},{s:"[6]"}]}}
    ]},
    auka:{titill:"Svigi eða ekki?", daemi:"(x + 3) · 2 = 14 og x + 3 · 2 = 14", nytt:true, merki:"Ný dæmi", x:"Sömu tölur geta gefið ólík svör. Með sviga er allur sviginn hulinn. Án sviga er margfaldað fyrst.",
      m:[{teg:"jofnur", linur:[{s:"(x + 3) · 2 = 14"},{s:"x + 3 = 7", a:"? · 2 = 14, svo ? = 7"},{s:"x = [4]"}]},
         {teg:"jofnur", linur:[{s:"x + 3 · 2 = 14"},{s:"x + 6 = 14", a:"3 · 2 = 6"},{s:"x = [8]"}]}]},
    leidir:{daemi:"Hvaða tölu táknar x? x : 2 + 13 = 15", nytt:true, lidir:[
      {t:"Hylja", x:"Hyldu x : 2. Þá er ? + 13 = 15, svo ? = 2. Hvaða tala deilt með 2 er 2?", m:{teg:"jofnur", linur:[{s:"x : 2 = 2"},{s:"x = [4]"}]}, svar:"x = 4"},
      {t:"Prófa sig áfram", x:"Settu tölur í staðinn fyrir x og athugaðu hvort þú færð 15.", m:{teg:"jofnur", linur:[{s:"2 : 2 + 13 = 14", a:"of lítið"},{s:"4 : 2 + 13 = [15]", a:"rétt"}]}, svar:"x = 4"},
      {t:"Rekja til baka", x:"Byrjaðu á svarinu og gerðu öfugt við það sem gert var við x.", m:{teg:"jofnur", linur:[{s:"15 − 13 = 2"},{s:"2 · 2 = [4]"}]}, svar:"x = 4"}
    ], nidur:"Allar leiðirnar gefa x = 4. Prófaðu alltaf svarið með því að setja það í staðinn fyrir x."}
  },

  hringur: {
    titill:"Hringurinn",
    inngangur:"Frá miðju hrings og að hringferlinum er alls staðar jafn langt.",
    aefa:[{heiti:"Æfingapróf: Rúmfræði", slod:"rumfraedi.html"}],
    skref:{titill:"Hlutar hringsins", numer:false, lidir:[
      {t:"Miðja hrings", x:"Punkturinn í miðju hringsins.", m:{teg:"hringur", merkt:"midja"}},
      {t:"Hringferill", x:"Línan sem myndar hringinn. Hún er alls staðar jafn langt frá miðjunni.", m:{teg:"hringur", merkt:"ferill"}},
      {t:"Geisli", x:"Fjarlægðin frá miðju hrings að hringferlinum.", m:{teg:"hringur", merkt:"geisli"}},
      {t:"Þvermál", x:"Lengd miðstrengsins sem gengur gegnum miðju hringsins. Þvermálið er tvöfalt lengra en geislinn.", m:{teg:"hringur", merkt:"thvermal"}},
      {t:"Geiri", x:"Hluti af hringfletinum. Hann markast af tveimur geislum og hringferlinum.", m:{teg:"hringur", merkt:"geiri"}},
      {t:"Allt saman", x:"Til að teikna hring með hringfara er bilið á hringfaranum haft jafn langt og geislinn.", m:{teg:"hringur", merkt:"allt"}}
    ]},
    auka:{titill:"Geirar og gráður", x:"Heill hringur er 360°. Ef hringnum er skipt í 4 jafn stóra geira er hver geiri 360° : 4 = 90°. Ef honum er skipt í 6 jafn stóra geira er hver geiri 360° : 6 = 60°.",
      m:[{teg:"geirar", n:4, gildi:"90°"},{teg:"geirar", n:6, gildi:"60°"}]},
    leidir:{daemi:"Geisli klukkunnar er 15 cm. Hvert er þvermál hennar?", nytt:true, merki:"Dæmi", lidir:[
      {t:"Tvöfalda geislann", x:"Þvermálið er tvöfalt lengra en geislinn.", m:{teg:"jofnur", linur:[{s:"2 · 15 = [30]"}]}, svar:"30 cm"},
      {t:"Tveir geislar", x:"Þvermálið nær frá hringferlinum gegnum miðjuna og yfir að hringferlinum hinum megin. Það eru tveir geislar.", m:{teg:"jofnur", linur:[{s:"15 + 15 = [30]"}]}, svar:"30 cm"}
    ], nidur:"Báðar leiðirnar gefa 30 cm. Til að finna geislann út frá þvermálinu er deilt með 2. Geislinn er 30 : 2 = 15 cm."}
  },

  formin: {
    titill:"Þríhyrningar og ferhyrningar",
    inngangur:"Sumir þríhyrningar og ferhyrningar hafa sérstök heiti. Heitin fara eftir hliðunum og hornunum.",
    aefa:[{heiti:"Aðferð: Að finna horn", slod:"ad-finna-horn.html?efni=jafnarma"},{heiti:"Æfingapróf: Rúmfræði", slod:"rumfraedi.html"}],
    skref:{titill:"Sérstök heiti", numer:false, lidir:[
      {t:"Rétthyrndur þríhyrningur", x:"Eitt hornið er rétt horn, 90°.", m:{teg:"thri", A:90, B:40, rett:"A", w:260, h:180}},
      {t:"Jafnhliða þríhyrningur", x:"Allar hliðarnar eru jafn langar og öll hornin eru jafn stór.", m:{teg:"thri", A:60, B:60, jafnar:[0,1,2], w:260, h:190}},
      {t:"Jafnarma þríhyrningur", x:"Tvær hliðar eru jafn langar og hornin við þriðju hliðina eru jafn stór.", m:{teg:"thri", A:70, B:70, jafnar:[1,2], w:260, h:200}},
      {t:"Rétthyrningur", x:"Öll hornin eru rétt horn. Gagnstæðar hliðar eru jafn langar.", m:{teg:"form", w:260, h:160, pts:[[30,130],[230,130],[230,30],[30,30]], rett:[0,1,2,3], jafnar:[[0,1],[1,2],[2,1],[3,2]]}},
      {t:"Ferningur", x:"Öll hornin eru rétt horn og allar hliðarnar eru jafn langar.", m:{teg:"form", w:200, h:170, pts:[[40,145],[160,145],[160,25],[40,25]], rett:[0,1,2,3], jafnar:[[0,1],[1,1],[2,1],[3,1]]}},
      {t:"Samsíðungur", x:"Tvær og tvær hliðar eru samsíða og jafn langar. Gagnstæð horn eru jafn stór.", m:{teg:"form", w:280, h:150, pts:[[30,125],[200,125],[250,30],[80,30]], samsida:[[0,1],[1,2],[2,1],[3,2]]}},
      {t:"Tígull", x:"Allar hliðarnar eru jafn langar. Tvær og tvær hliðar eru samsíða.", m:{teg:"form", w:240, h:190, pts:[[120,170],[210,95],[120,20],[30,95]], jafnar:[[0,1],[1,1],[2,1],[3,1]]}},
      {t:"Trapisa", x:"Tvær hliðar eru samsíða.", m:{teg:"form", w:280, h:150, pts:[[25,125],[255,125],[195,30],[75,30]], samsida:[[0,1],[2,1]]}}
    ]},
    auka:{titill:"Hornasumma", x:"Hornin í þríhyrningi eru samtals 180°. Hornin í ferhyrningi eru samtals 360°, því að ferhyrningi má skipta í tvo þríhyrninga: 2 · 180° = 360°.",
      m:{teg:"form", w:280, h:150, pts:[[30,125],[200,125],[250,30],[80,30]], hornalina:[0,2]}},
    leidir:{daemi:"Í jafnarma þríhyrningi er eitt hornið 40°. Hin hornin tvö eru jafn stór. Hve stór eru þau?", nytt:true, merki:"Dæmi", lidir:[
      {t:"Draga frá og deila", x:"Dragðu 40° frá 180° og skiptu afganginum jafnt á milli hornanna tveggja.", m:{teg:"jofnur", linur:[{s:"180° − 40° = 140°"},{s:"140° : 2 = [70°]"}]}, svar:"Hvort horn er 70°"},
      {t:"Prófa sig áfram", x:"Prófaðu tölu og athugaðu hvort hornin verða samtals 180°.", m:{teg:"jofnur", linur:[{s:"60° + 60° + 40° = 160°", a:"of lítið"},{s:"70° + 70° + 40° = [180°]", a:"rétt"}]}, svar:"Hvort horn er 70°"}
    ], nidur:"Báðar leiðirnar gefa 70°. Hornin í þríhyrningi eru alltaf samtals 180°."}
  },

  /* ===== 5. kafli – Mælingar (Stika 3b) ===== */
  maelieiningar: {
    titill:"Mælieiningar",
    inngangur:"Lengd er mæld í millimetrum (mm), sentimetrum (cm), desimetrum (dm), metrum (m) og kílómetrum (km). Metri er 10 desimetrar, desimetri er 10 sentimetrar og sentimetri er 10 millimetrar. Kílómetri er 1 000 metrar.",
    aefa:[{heiti:"Æfingapróf: Mælingar", slod:"maelingar.html"}],
    skref:{daemi:"Skrifaðu 3,5 m í sentimetrum.", lidir:[
      {t:"Raðaðu einingunum", x:"Stærsta einingin er lengst til vinstri. Á milli eininga sem standa hlið við hlið er margfaldað eða deilt með 10. Á milli km og m er margfaldað eða deilt með 1 000.",
       m:{teg:"einingar"}},
      {t:"Í minni einingu er margfaldað", x:"Frá metrum til sentimetra eru tvö skref til hægri. Þá er margfaldað með 10 og aftur með 10. Það er það sama og að margfalda með 100.",
       m:{teg:"einingar", einingar:["m","dm","cm","mm"], merkt:[0,2], nidur:false}},
      {t:"Reiknaðu", x:"3,5 · 100 = 350. Komman færist tvö sæti til hægri. Talan verður stærri því að sentimetrarnir eru fleiri en metrarnir.",
       m:{teg:"jofnur", linur:[{s:"3,5 · 100 = 350"},{s:"3,5 m = [350 cm]"}]}},
      {t:"Í stærri einingu er deilt", x:"Frá sentimetrum til metra er farið til vinstri. Þá er deilt með 100 og 350 : 100 = 3,5. Talan verður minni.",
       m:{teg:"einingar", einingar:["m","dm","cm","mm"], merkt:[0,2], upp:false}}
    ]},
    auka:{titill:"Sama lengd í öllum einingum", x:"Hver röð í töflunni sýnir eina lengd. Í hverjum dálki er talan 10 sinnum stærri en í dálkinum á undan. Í töflunni með km og m er talan í metrum 1 000 sinnum stærri en í kílómetrum.",
      m:[{teg:"tafla", haus:["m","dm","cm","mm"], radir:[["3","30","300","3 000"],["3,5","35","350","3 500"],["0,2","2","20","200"]], hl:1},
         {teg:"tafla", haus:["km","m"], radir:[["1","1 000"],["2,5","2 500"],["0,3","300"]]}]},
    leidir:{daemi:"Hve margir sentimetrar eru 3,5 m?", x:"Svarið er alltaf 350 cm.", lidir:[
      {t:"Margfalda með 100", x:"Í einum metra eru 100 sentimetrar.", m:{teg:"jofnur", linur:[{s:"3,5 · 100 = [350]"}]}, svar:"350 cm"},
      {t:"Heilir metrar og hálfur metri", x:"3 m eru 300 cm og 0,5 m er hálfur metri, 50 cm.", m:{teg:"jofnur", linur:[{s:"3 m = 300 cm"},{s:"0,5 m = 50 cm"},{s:"300 + 50 = [350]"}]}, svar:"350 cm"},
      {t:"Tafla", x:"Farðu einn dálk í einu til hægri og margfaldaðu með 10 í hvert skipti.", m:{teg:"tafla", haus:["m","dm","cm"], radir:[["3,5","35","350"]]}, svar:"350 cm"}
    ], nidur:"Allar leiðirnar gefa 350 cm."},
    villur:[
      {t:"Margfaldað þegar á að deila", samhengi:"Skrifaðu 350 cm í metrum.", rangt:["350 · 100 = 35 000 m"], rett:["350 : 100 = 3,5 m"],
       x:"Metri er stærri eining en sentimetri. Talan verður minni og þess vegna á að deila."},
      {t:"Margfaldað með 100 í stað 1 000", samhengi:"Skrifaðu 2,5 km í metrum.", rangt:["2,5 · 100 = 250 m"], rett:["2,5 · 1 000 = 2 500 m"],
       x:"Í einum kílómetra eru 1 000 metrar."}
    ]
  },

  flatarmal: {
    titill:"Ummál og flatarmál",
    inngangur:"Ummál er lengdin allan hringinn í kringum mynd. Flatarmál er stærð flatarins inni í myndinni.",
    aefa:[{heiti:"Æfingapróf: Mælingar", slod:"maelingar.html"}],
    skref:{daemi:"Rétthyrningur er 9 m á lengd og 7 m á breidd. Finndu ummál og flatarmál.", lidir:[
      {t:"Ummál: leggðu saman allar hliðarnar", x:"Gagnstæðar hliðar í rétthyrningi eru jafn langar: 9 + 7 + 9 + 7 = 32. Ummálið er 32 m.",
       m:{teg:"flatarmynd", pts:[[0,0],[9,0],[9,7],[0,7]], hlidar:{0:"9 m", 1:"7 m", 2:"9 m", 3:"7 m"}, max:[210,150]}},
      {t:"Flatarmál: reitir í neðstu röðinni sinnum fjöldi raða", x:"Í neðstu röðinni eru 9 reitir og raðirnar eru 7. Reitirnir eru því 9 · 7 = 63. Hver reitur er 1 m² og flatarmálið er 63 m².",
       m:{teg:"flatarmynd", pts:[[0,0],[9,0],[9,7],[0,7]], rudunet:"inni", hlidar:{0:"9 m", 3:"7 m"}, max:[210,150]}},
      {t:"Formúla", x:"Flatarmál rétthyrnings: _F_ = _l_ · _b_ (lengd · breidd). Í ferningi eru allar hliðarnar jafn langar: _F_ = _l_ · _l_.",
       m:{teg:"jofnur", linur:[{s:"_F_ = _l_ · _b_"},{s:"_F_ = 9 · 7 = [63]", a:"Flatarmálið er 63 m²."}]}},
      {t:"Reglulegur marghyrningur", daemi:"Hver hlið í reglulegum fimmhyrningi er 12 cm. Hvert er ummálið?", x:"Í reglulegum marghyrningi eru allar hliðarnar jafn langar og öll hornin jafn stór. Ummálið er lengd einnar hliðar sinnum fjöldi hliðanna: _U_ = 5 · 12 = 60 cm.",
       m:{teg:"flatarmynd", pts:[[0,0],[4,0],[5.236,3.804],[2,6.155],[-1.236,3.804]], jafnar:[[0,1],[1,1],[2,1],[3,1],[4,1]], hlidar:{0:"12 cm"}, max:[170,130]}},
      {t:"Breidd sem vantar", daemi:"Flatarmál rétthyrnings er 24 m² og lengdin er 6 m. Hver er breiddin?", x:"Hvaða tala margfölduð með 6 er 24? Breiddin er 24 : 6 = 4 m.",
       m:{teg:"flatarmynd", pts:[[0,0],[6,0],[6,4],[0,4]], hlidar:{0:"6 m", 3:"?"}, texti:"F = 24 m²", max:[200,130]}}
    ]},
    auka:{titill:"Einingar", x:"Ummál er lengd og er mælt t.d. í cm eða m. Flatarmál er mælt í einingum eins og fersentimetrum (cm²), fermetrum (m²) og ferkílómetrum (km²). Einn fersentimetri er ferningur með 1 cm langar hliðar.",
      m:{teg:"flatarmynd", pts:[[0,0],[1,0],[1,1],[0,1]], hlidar:{0:"1 cm", 3:"1 cm"}, texti:"1 cm²", max:[80,80]}},
    leidir:{daemi:"Rétthyrningur er 9 m á lengd og 7 m á breidd. Hvert er ummálið?", merki:"Sami rétthyrningur og efst", x:"Svarið er alltaf 32 m.", lidir:[
      {t:"Leggja saman allar hliðarnar", x:"Farðu allan hringinn.", m:{teg:"jofnur", linur:[{s:"9 + 7 + 9 + 7 = [32]"}]}, svar:"32 m"},
      {t:"Tvær og tvær hliðar", x:"Tvær hliðar eru 9 m og tvær eru 7 m.", m:{teg:"jofnur", linur:[{s:"2 · 9 = 18"},{s:"2 · 7 = 14"},{s:"18 + 14 = [32]"}]}, svar:"32 m"},
      {t:"Hálft ummálið tvisvar", x:"Lengd og breidd eru saman hálft ummálið.", m:{teg:"jofnur", linur:[{s:"9 + 7 = 16"},{s:"2 · 16 = [32]"}]}, svar:"32 m"}
    ], nidur:"Allar leiðirnar gefa 32 m."},
    villur:[
      {t:"Ummáli og flatarmáli ruglað saman", samhengi:"Rétthyrningur er 9 m á lengd og 7 m á breidd. Hvert er flatarmálið?", rangt:["9 + 7 + 9 + 7 = 32 m²"], rett:["9 · 7 = 63 m²"],
       x:"Ummál er lengdin í kringum myndina. Til að finna flatarmálið er margfaldað."},
      {t:"Röng eining", samhengi:"Flatarmál rétthyrnings sem er 9 m á lengd og 7 m á breidd", rangt:["63 m"], rett:["63 m²"],
       x:"Flatarmál er mælt í fermetrum, m². Ummál er mælt í metrum, m."}
    ]
  },

  thrihyrningur: {
    titill:"Flatarmál þríhyrninga og samsíðunga",
    inngangur:"Flatarmál þríhyrnings er helmingurinn af flatarmáli rétthyrnings með sömu grunnlínu og hæð. Samsíðungur hefur sama flatarmál og rétthyrningur með sömu grunnlínu og hæð.",
    aefa:[{heiti:"Æfingapróf: Mælingar", slod:"maelingar.html"}],
    skref:{daemi:"Reiknaðu flatarmál þríhyrnings þar sem grunnlínan er 8 cm og hæðin 4 cm.", lidir:[
      {t:"Grunnlína og hæð", x:"Í þríhyrningi eru notuð heitin grunnlína (_g_) og hæð (_h_). Hæðin er alltaf hornrétt á grunnlínuna.",
       m:{teg:"flatarmynd", pts:[[0,0],[8,0],[3,4]], strik:[{a:[3,4], b:[3,0], merki:"_h_ = 4 cm", rettVid:[8,0]}], hlidar:{0:"_g_ = 8 cm"}, max:[220,120]}},
      {t:"Helmingur af rétthyrningi", x:"Rétthyrningur með sömu grunnlínu og hæð er 8 · 4 = 32 cm². Þríhyrningurinn er helmingurinn af honum.",
       m:{teg:"flatarmynd", pts:[[0,0],[8,0],[8,4],[0,4]], fylla:"#FFFFFF", svaedi:[{pts:[[0,0],[8,0],[3,4]], lit:"#FCEFB4", utlina:true}], strik:[{a:[3,4], b:[3,0], rettVid:[8,0]}], hlidar:{0:"8 cm", 1:"4 cm"}, max:[220,120]}},
      {t:"Reiknaðu", x:"Flatarmál þríhyrnings er _F_ = {_g_ · _h_/2}. Flatarmálið er 16 cm².",
       m:{teg:"jofnur", linur:[{s:"_F_ = {_g_ · _h_/2}"},{s:"_F_ = {8 · 4/2} = {32/2} = [16]"}]}},
      {t:"Hæðin getur lent utan við þríhyrninginn", x:"Ef annað hornið við grunnlínuna er gleitt lendir hæðin utan við þríhyrninginn. Þá er grunnlínan framlengd með striki.",
       m:{teg:"flatarmynd", pts:[[0,0],[5,0],[7.5,3.5]], strik:[{a:[7.5,3.5], b:[7.5,0], merki:"_h_", rettVid:[0,0], framlengja:[[5,0],[7.5,0]]}], hlidar:{0:"_g_"}, max:[220,110]}},
      {t:"Samsíðungur", daemi:"Reiknaðu flatarmál samsíðungsins.", x:"Hugsaðu þér að litaði þríhyrningurinn sé fluttur eins og örin sýnir. Þá fæst rétthyrningur: 6 · 4 = 24 cm². Flatarmál samsíðungs er _F_ = _g_ · _h_.",
       m:{teg:"flatarmynd", pts:[[0,0],[6,0],[8,4],[2,4]], svaedi:[{pts:[[0,0],[2,0],[2,4]], lit:"#E3D7F3", utlina:true},{pts:[[6,0],[8,0],[8,4]], strikad:true}], strik:[{a:[2,4], b:[2,0], merki:"_h_ = 4 cm"}], hlidar:{0:"_g_ = 6 cm"}, orv:{fra:[1,0], til:[7,0]}, max:[220,110]}},
      {t:"Hæð sem vantar", daemi:"Flatarmál þríhyrnings er 12 cm² og grunnlínan er 6 cm. Hver er hæðin?", x:"Rétthyrningur með sömu grunnlínu og hæð er tvöfalt stærri, 24 cm². Hæðin er 24 : 6 = 4 cm.",
       m:{teg:"jofnur", linur:[{s:"2 · 12 = 24"},{s:"24 : 6 = [4]", a:"Hæðin er 4 cm."}]}}
    ]},
    leidir:{daemi:"Grunnlínan er 8 cm og hæðin 4 cm. Hvert er flatarmálið?", x:"Svarið er alltaf 16 cm².", lidir:[
      {t:"Margfalda og deila svo með 2", x:"Fyrst rétthyrningurinn, svo helmingurinn.", m:{teg:"jofnur", linur:[{s:"8 · 4 = 32"},{s:"32 : 2 = [16]"}]}, svar:"16 cm²"},
      {t:"Helminga grunnlínuna fyrst", x:"Helmingurinn af 8 er 4.", m:{teg:"jofnur", linur:[{s:"8 : 2 = 4"},{s:"4 · 4 = [16]"}]}, svar:"16 cm²"},
      {t:"Helminga hæðina fyrst", x:"Helmingurinn af 4 er 2.", m:{teg:"jofnur", linur:[{s:"4 : 2 = 2"},{s:"8 · 2 = [16]"}]}, svar:"16 cm²"}
    ], nidur:"Allar leiðirnar gefa 16 cm². Það skiptir ekki máli hvenær deilt er með 2."},
    villur:[
      {t:"Gleymt að deila með 2", samhengi:"Grunnlínan er 8 cm og hæðin 4 cm.", rangt:["8 · 4 = 32 cm²"], rett:["8 · 4 = 32","32 : 2 = 16 cm²"],
       x:"Þríhyrningurinn er helmingurinn af rétthyrningnum. Þess vegna er deilt með 2."},
      {t:"Hallandi hlið notuð sem hæð", samhengi:"Grunnlínan er 6 cm.", rangt:["{6 · 5/2} = 15 cm²"], rett:["{6 · 4/2} = 12 cm²"],
       x:"Hæðin er hornrétt á grunnlínuna. Litli ferningurinn sýnir rétta hornið.",
       m:{teg:"flatarmynd", pts:[[0,0],[6,0],[3,4]], strik:[{a:[3,4], b:[3,0], merki:"4 cm", rettVid:[6,0]}], hlidar:{0:"6 cm", 1:"5 cm"}, max:[180,110]}}
    ]
  },

  samsettar: {
    titill:"Flatarmál samsettra mynda",
    inngangur:"Samsettri mynd er skipt í hluta sem auðvelt er að reikna, t.d. rétthyrninga og þríhyrninga. Svo er flatarmál hlutanna lagt saman.",
    aefa:[{heiti:"Æfingapróf: Mælingar", slod:"maelingar.html"}],
    skref:{daemi:"Reiknaðu flatarmál og ummál myndarinnar.", lidir:[
      {t:"Finndu lengdirnar sem vantar", x:"Hægri hliðin er 6 − 2 = 4 m. Lárétta hliðin í skarðinu er 8 − 3 = 5 m.",
       m:{teg:"flatarmynd", pts:[[0,0],[8,0],[8,4],[3,4],[3,6],[0,6]], hlidar:{0:"8 m", 1:"?", 2:"?", 3:"2 m", 4:"3 m", 5:"6 m"}, max:[210,150]}},
      {t:"Skiptu myndinni í rétthyrninga", x:"Strikið skiptir myndinni í rétthyrningana A og B.",
       m:{teg:"flatarmynd", pts:[[0,0],[8,0],[8,4],[3,4],[3,6],[0,6]], svaedi:[{pts:[[0,0],[3,0],[3,6],[0,6]], lit:"#BFE3F5", texti:"A"},{pts:[[3,0],[8,0],[8,4],[3,4]], lit:"#F9D0E1", texti:"B"}], strik:[{a:[3,4], b:[3,0]}], hlidar:{0:"8 m", 1:"4 m", 2:"5 m", 3:"2 m", 4:"3 m", 5:"6 m"}, max:[210,150]}},
      {t:"Reiknaðu hvorn hluta fyrir sig", x:"A er 3 m á breidd og 6 m á hæð. B er 5 m á breidd og 4 m á hæð.",
       m:{teg:"jofnur", linur:[{s:"A: 3 · 6 = 18"},{s:"B: 5 · 4 = 20"}]}},
      {t:"Leggðu saman", x:"18 + 20 = 38. Flatarmálið er 38 m².",
       m:{teg:"jofnur", linur:[{s:"18 + 20 = [38]", a:"38 m²"}]}},
      {t:"Ummál: allar hliðarnar", x:"Leggðu saman allar sex hliðarnar. Ummálið er 28 m.",
       m:{teg:"jofnur", linur:[{s:"8 + 4 + 5 + 2 + 3 + 6 = [28]", a:"28 m"}]}}
    ]},
    auka:{titill:"Trapisa", daemi:"Reiknaðu flatarmál trapisunnar.", nytt:true, x:"Hægt er að reikna flatarmál trapisu á marga vegu. Hér er henni skipt í rétthyrning og tvo þríhyrninga: 3 + 12 + 3 = 18 cm².",
      m:[{teg:"flatarmynd", pts:[[0,0],[8,0],[6,3],[2,3]], svaedi:[{pts:[[0,0],[2,0],[2,3]], lit:"#F9D0E1"},{pts:[[2,0],[6,0],[6,3],[2,3]], lit:"#BFE3F5"},{pts:[[6,0],[8,0],[6,3]], lit:"#F9D0E1"}], strik:[{a:[2,3], b:[2,0]},{a:[6,3], b:[6,0], merki:"3 cm"}], hlidar:{0:"8 cm", 2:"4 cm"}, max:[230,110]},
         {teg:"jofnur", linur:[{s:"{2 · 3/2} + 4 · 3 + {2 · 3/2}"},{s:"= 3 + 12 + 3 = [18]", a:"18 cm²"}]}]},
    leidir:{daemi:"Hvert er flatarmál myndarinnar?", merki:"Sama mynd og efst", x:"Svarið er alltaf 38 m².", lidir:[
      {t:"Skipta með lóðréttu striki", x:"Vinstri hlutinn er 3 · 6 = 18 m² og hægri hlutinn 5 · 4 = 20 m².",
       m:{teg:"flatarmynd", pts:[[0,0],[8,0],[8,4],[3,4],[3,6],[0,6]], svaedi:[{pts:[[0,0],[3,0],[3,6],[0,6]], lit:"#BFE3F5", texti:"18"},{pts:[[3,0],[8,0],[8,4],[3,4]], lit:"#F9D0E1", texti:"20"}], strik:[{a:[3,4], b:[3,0]}], max:[170,120], padX:20, padY:16}, svar:"18 + 20 = 38 m²"},
      {t:"Skipta með láréttu striki", x:"Neðri hlutinn er 8 · 4 = 32 m² og efri hlutinn 3 · 2 = 6 m².",
       m:{teg:"flatarmynd", pts:[[0,0],[8,0],[8,4],[3,4],[3,6],[0,6]], svaedi:[{pts:[[0,0],[8,0],[8,4],[0,4]], lit:"#BFE3F5", texti:"32"},{pts:[[0,4],[3,4],[3,6],[0,6]], lit:"#F9D0E1", texti:"6"}], strik:[{a:[0,4], b:[3,4]}], max:[170,120], padX:20, padY:16}, svar:"32 + 6 = 38 m²"},
      {t:"Draga skarðið frá", x:"Heill rétthyrningur er 8 · 6 = 48 m². Skarðið er 5 · 2 = 10 m² og það er dregið frá.",
       m:{teg:"flatarmynd", pts:[[0,0],[8,0],[8,4],[3,4],[3,6],[0,6]], svaedi:[{pts:[[3,4],[8,4],[8,6],[3,6]], lit:"#FFFFFF", strikad:true, texti:"10"}], max:[170,120], padX:20, padY:16}, svar:"48 − 10 = 38 m²"}
    ], nidur:"Allar leiðirnar gefa 38 m²."}
  },

  yfirbord: {
    titill:"Yfirborðsflatarmál",
    inngangur:"Yfirborðsflatarmál er samanlagt flatarmál allra flata þrívíðs forms. Réttstrendingur, sem við getum kallað kassa, hefur sex fleti.",
    aefa:[{heiti:"Æfingapróf: Mælingar", slod:"maelingar.html"}],
    skref:{daemi:"Reiknaðu yfirborðsflatarmál kassans: 6,5 cm á lengd, 4,0 cm á breidd og 3,0 cm á hæð.", lidir:[
      {t:"Sex fletir", x:"Gagnstæðir fletir eru eins og hafa sama lit: botn og lok, framhlið og bakhlið og hliðarnar tvær.",
       m:{teg:"kassi", l:6.5, b:4, h:3, litir:true, merki:{l:"6,5 cm", b:"4,0 cm", h:"3,0 cm"}}},
      {t:"Útflatta formið", x:"Ef kassinn er flattur út sjást allir sex fletirnir.",
       m:{teg:"utflatt", l:6.5, b:4, h:3, merki:{l:"6,5 cm", b:"4,0 cm", h:"3,0 cm"}, max:[330,190]}},
      {t:"Reiknaðu flatarmál flatanna", x:"Tveir og tveir fletir eru eins og hafa sama lit.",
       m:{teg:"jofnur", linur:[{s:"Bleikir fletir: 2 · 6,5 · 4,0 = 52"},{s:"Bláir fletir: 2 · 6,5 · 3,0 = 39"},{s:"Gulir fletir: 2 · 4,0 · 3,0 = 24"}]}},
      {t:"Leggðu saman", x:"52 + 39 + 24 = 115. Yfirborðsflatarmálið er 115 cm².",
       m:{teg:"jofnur", linur:[{s:"52 + 39 + 24 = [115]", a:"115 cm²"}]}},
      {t:"Teningur", daemi:"Hliðin í teningi er 4 cm. Hvert er yfirborðsflatarmálið?", x:"Allir sex fletir tenings eru eins ferningar. Hver flötur er 4 · 4 = 16 cm² og yfirborðsflatarmálið er 6 · 16 = 96 cm².",
       m:{teg:"kassi", l:4, b:4, h:4, merki:{l:"4 cm"}, max:[150,130]}},
      {t:"Píramídi", daemi:"Reiknaðu yfirborðsflatarmál píramídans.", x:"Píramídinn hefur ferningslaga botn og fjóra eins þríhyrninga. Botninn er 4 · 4 = 16 cm² og hver þríhyrningur {4 · 3/2} = 6 cm². Samtals: 16 + 4 · 6 = 40 cm².",
       m:[{teg:"piramidi", a:4, hT:3, merki:{a:"4 cm", a2:"4 cm", hT:"3 cm"}, max:[200,150]},{teg:"piramidiUtflatt", a:4, hT:3, merki:{a:"4 cm", hT:"3 cm"}, kv:22}]}
    ]},
    leidir:{daemi:"Kassi er 6,5 cm á lengd, 4,0 cm á breidd og 3,0 cm á hæð. Hvert er yfirborðsflatarmálið?", x:"Svarið er alltaf 115 cm².", lidir:[
      {t:"Einn flötur í einu", x:"Reiknaðu alla sex fletina og leggðu saman.", m:{teg:"jofnur", linur:[{s:"26 + 26 + 19,5 + 19,5 + 12 + 12"},{s:"= [115]"}]}, svar:"115 cm²"},
      {t:"Tveir og tveir eins", x:"Gagnstæðir fletir eru eins.", m:{teg:"jofnur", linur:[{s:"2 · 26 + 2 · 19,5 + 2 · 12"},{s:"= 52 + 39 + 24 = [115]"}]}, svar:"115 cm²"},
      {t:"Hliðarfletirnir í einum borða", x:"Í útflatta forminu mynda fjórir fletir einn langan rétthyrning: 6,5 + 4,0 + 6,5 + 4,0 = 21 cm á lengd og 3,0 cm á hæð.",
       m:{teg:"jofnur", linur:[{s:"21 · 3,0 = 63"},{s:"2 · 6,5 · 4,0 = 52", a:"botn og lok"},{s:"63 + 52 = [115]"}]}, svar:"115 cm²"}
    ], nidur:"Allar leiðirnar gefa 115 cm²."},
    villur:[
      {t:"Aðeins þrír fletir taldir", samhengi:"Kassinn er 6,5 cm á lengd, 4,0 cm á breidd og 3,0 cm á hæð.", rangt:["26 + 19,5 + 12 = 57,5 cm²"], rett:["2 · 26 + 2 · 19,5 + 2 · 12 = 115 cm²"],
       x:"Á myndinni sjást aðeins þrír fletir en kassinn hefur sex. Hver flötur á sér eins flöt hinum megin."}
    ]
  },

  rummal: {
    titill:"Rúmmál",
    inngangur:"Rúmmál segir hve mikið rými þrívítt form tekur. Stærð rúmmyndar má mæla í rúmsentimetrum (cm³), rúmdesimetrum (dm³) og rúmmetrum (m³).",
    aefa:[{heiti:"Æfingapróf: Mælingar", slod:"maelingar.html"}],
    skref:{daemi:"Kassi er 6 cm á lengd, 3 cm á breidd og 5 cm á hæð. Hvert er rúmmálið?", lidir:[
      {t:"Kubbarnir í botninum", x:"Hver kubbur er 1 cm³. Í botninum eru 6 · 3 = 18 kubbar.",
       m:{teg:"kubbar", l:6, b:3, h:5, log:1, botn:true, kv:30}},
      {t:"Fjöldi laga", x:"Það komast 5 lög af kubbum fyrir í kassanum: 5 · 18 = 90. Rúmmálið er 90 cm³.",
       m:{teg:"kubbar", l:6, b:3, h:5, adskilin:true, botn:true, kv:22}},
      {t:"Formúla", x:"Rúmmál réttstrendings: _R_ = _l_ · _b_ · _h_ (lengd · breidd · hæð).",
       m:[{teg:"kassi", l:6, b:3, h:5, merki:{l:"6 cm", b:"3 cm", h:"5 cm"}, max:[150,130]},{teg:"jofnur", linur:[{s:"_R_ = 6 · 3 · 5 = [90]", a:"90 cm³"}]}]},
      {t:"Teningur", daemi:"Hliðin í teningi er 4 cm. Hvert er rúmmálið?", x:"Í teningi eru allar hliðarnar jafn langar. Við köllum hliðina _a_ og notum formúluna _R_ = _a_ · _a_ · _a_.",
       m:[{teg:"kassi", l:4, b:4, h:4, merki:{l:"4 cm"}, max:[130,110]},{teg:"jofnur", linur:[{s:"_R_ = 4 · 4 · 4 = [64]", a:"64 cm³"}]}]},
      {t:"Lítrar", x:"1 dm³ er teningur með 10 cm langar hliðar. Í hann kemst 1 lítri: 1 dm³ = 1 lítri.",
       m:{teg:"kassi", l:10, b:10, h:10, merki:{l:"10 cm", b:"10 cm", h:"10 cm"}, textar:{fram:"1 dm³"}, max:[140,120]}},
      {t:"Breyttu fyrst í dm", daemi:"Ílát er 25 cm á lengd, 20 cm á breidd og 30 cm á hæð. Hve marga lítra rúmar það?", x:"Breyttu öllum mælitölum í dm áður en þú reiknar. Í ílátið komast 15 lítrar.",
       m:{teg:"jofnur", linur:[{s:"25 cm = 2,5 dm"},{s:"20 cm = 2,0 dm"},{s:"30 cm = 3,0 dm"},{s:"2,5 · 2,0 · 3,0 = [15]", a:"15 dm³ = 15 lítrar"}]}}
    ]},
    leidir:{daemi:"Kassi er 6 cm á lengd, 3 cm á breidd og 5 cm á hæð. Hvert er rúmmálið?", x:"Svarið er alltaf 90 cm³.", lidir:[
      {t:"Botninn fyrst", x:"Kubbarnir í botninum sinnum fjöldi laga.", m:{teg:"jofnur", linur:[{s:"6 · 3 = 18"},{s:"18 · 5 = [90]"}]}, svar:"90 cm³"},
      {t:"Framhliðin fyrst", x:"Kubbarnir í framhliðinni sinnum fjöldi laga inn í kassann.", m:{teg:"jofnur", linur:[{s:"6 · 5 = 30"},{s:"30 · 3 = [90]"}]}, svar:"90 cm³"},
      {t:"Hliðin fyrst", x:"Kubbarnir í hliðinni sinnum fjöldi laga til hliðar.", m:{teg:"jofnur", linur:[{s:"3 · 5 = 15"},{s:"15 · 6 = [90]"}]}, svar:"90 cm³"}
    ], nidur:"Allar leiðirnar gefa 90 cm³. Röðin skiptir ekki máli þegar margfaldað er."},
    villur:[
      {t:"Ólíkar einingar", samhengi:"Kassi er 2 dm á lengd, 15 cm á breidd og 1 dm á hæð. Hve marga lítra rúmar hann?", rangt:["2 · 15 · 1 = 30 lítrar"], rett:["15 cm = 1,5 dm","2 · 1,5 · 1 = 3 lítrar"],
       x:"Breyttu öllum mælitölum í dm áður en þú reiknar."}
    ]
  },

  timi: {
    titill:"Tími og tímaútreikningar",
    inngangur:"Ein klukkustund er 60 mínútur og ein mínúta er 60 sekúndur. Þegar reiknað er hve langur tími líður er gott að fara fyrst upp í heila klukkustund.",
    aefa:[{heiti:"Aðferð: Hve langur tími líður?", slod:"hve-langur-timi.html"},{heiti:"Æfingapróf: Mælingar", slod:"maelingar.html"}],
    skref:{daemi:"Hve langur tími líður frá kl. 08:45 til kl. 13:20?", lidir:[
      {t:"Upp í heila klukkustund", x:"Frá kl. 08:45 til kl. 09:00 eru 15 mínútur.",
       m:{teg:"timalina", fra:"08:45", til:"13:20", hopp:[{fra:"08:45", til:"09:00", t:"15 mín."}], merki:["13:00"], breidd:420}},
      {t:"Heilar klukkustundir", x:"Frá kl. 09:00 til kl. 13:00 eru 4 klukkustundir.",
       m:{teg:"timalina", fra:"08:45", til:"13:20", hopp:[{fra:"08:45", til:"09:00", t:"15 mín."},{fra:"09:00", til:"13:00", t:"4 klst."}], breidd:420}},
      {t:"Mínúturnar sem eftir eru", x:"Frá kl. 13:00 til kl. 13:20 eru 20 mínútur.",
       m:{teg:"timalina", fra:"08:45", til:"13:20", hopp:[{fra:"08:45", til:"09:00", t:"15 mín."},{fra:"09:00", til:"13:00", t:"4 klst."},{fra:"13:00", til:"13:20", t:"20 mín."}], breidd:420}},
      {t:"Leggðu saman", x:"4 klst. + 15 mín. + 20 mín. = 4 klst. og 35 mín.",
       m:{teg:"jofnur", linur:[{s:"15 mín. + 20 mín. = 35 mín."},{s:"[4 klst. og 35 mín.]"}]}},
      {t:"Ef mínúturnar verða 60 eða fleiri", daemi:"Hve langur tími líður frá kl. 10:35 til kl. 12:50?", x:"25 mín. upp í kl. 11:00, 1 klst. upp í kl. 12:00 og 50 mín. að lokum. Mínúturnar verða samtals 75. Því er 60 mín. breytt í 1 klst.",
       m:{teg:"jofnur", linur:[{s:"25 mín. + 50 mín. = 75 mín."},{s:"75 mín. = 1 klst. og 15 mín."},{s:"Samtals: [2 klst. og 15 mín.]"}]}},
      {t:"Yfir miðnætti", daemi:"Hve langur tími líður frá kl. 21:50 til kl. 06:30 næsta morgun?", x:"10 mín. upp í kl. 22:00, 8 klst. upp í kl. 06:00 og 30 mín. að lokum. Samtals 8 klst. og 40 mín.",
       m:{teg:"timalina", fra:"21:50", til:"06:30", hopp:[{fra:"21:50", til:"22:00", t:"10 mín."},{fra:"22:00", til:"06:00", t:"8 klst."},{fra:"06:00", til:"06:30", t:"30 mín."}], breidd:420}}
    ]},
    auka:{titill:"Tímaeiningar", x:"1 klst. = 60 mín. og 1 mín. = 60 sek. Korter er 15 mínútur og hálftími er 30 mínútur.",
      m:{teg:"tafla", haus:["Klukkustundir","Mínútur"], radir:[["1 klst.","60 mín."],["{1/2} klst.","30 mín."],["{1/4} klst.","15 mín."],["2{1/2} klst.","150 mín."]]}},
    leidir:{daemi:"Hve langur tími líður frá kl. 08:45 til kl. 13:20?", x:"Svarið er alltaf 4 klst. og 35 mín.", lidir:[
      {t:"Upp í heila klukkustund fyrst", x:"Fyrst upp í kl. 09:00, svo heilar klukkustundir og síðast mínúturnar sem eftir eru.",
       m:{teg:"timalina", fra:"08:45", til:"13:20", hopp:[{fra:"08:45", til:"09:00", t:"15 mín."},{fra:"09:00", til:"13:00", t:"4 klst."},{fra:"13:00", til:"13:20", t:"20 mín."}], breidd:400}, svar:"4 klst. og 35 mín."},
      {t:"Heilar klukkustundir fyrst", x:"Farðu áfram um heilar klukkustundir eins langt og hægt er, upp í kl. 12:45. Kl. 13:45 væri of langt. Svo eru mínúturnar taldar.",
       m:{teg:"timalina", fra:"08:45", til:"13:20", hopp:[{fra:"08:45", til:"12:45", t:"4 klst."},{fra:"12:45", til:"13:00", t:"15 mín."},{fra:"13:00", til:"13:20", t:"20 mín."}], breidd:400}, svar:"4 klst. og 35 mín."}
    ], nidur:"Báðar leiðirnar gefa 4 klst. og 35 mín."},
    villur:[
      {t:"Reiknað eins og tugabrot", samhengi:"Frá kl. 08:45 til kl. 13:20", rangt:["13,20 − 8,45 = 4,75","4 klst. og 75 mín."], rett:["4 klst. og 35 mín."],
       x:"Klukkustund er 60 mínútur, ekki 100. Farðu fyrst upp í heila klukkustund og teldu svo."}
    ]
  },

  hradi: {
    titill:"Vegalengd, hraði og tími",
    inngangur:"Hraði segir hve langt er farið á ákveðnum tíma, t.d. á einni klukkustund. Í raunveruleikanum er hraðinn oft misjafn en hér er notast við hraðann að meðaltali, þ.e. meðalhraða.",
    aefa:[{heiti:"Æfingapróf: Mælingar", slod:"maelingar.html"}],
    skref:{titill:"Svona reiknum við", lidir:[
      {t:"Hraði", x:"80 km/klst. merkir 80 kílómetrar á klukkustund.",
       m:{teg:"ferdarit", klst:3, km:240, skref:80, linur:[{pts:[[0,0],[3,240]]}], lesa:[[1,80]], breidd:300}},
      {t:"Vegalengd: hraði sinnum tími", daemi:"Maður hjólar 15 km á klukkustund. Hve langt hjólar hann á 3 klst.?", x:"Á 3 klst. hjólar hann 3 · 15 = 45 km.",
       m:{teg:"jofnur", linur:[{s:"3 · 15 = [45]", a:"Hann hjólar 45 km."}]}},
      {t:"Meðalhraði: vegalengd deilt með tíma", daemi:"Bíl er ekið 420 km á 6 klst. Hver er meðalhraðinn?", x:"Deildu í vegalengdina með tímanum. Þá fæst 420 : 6 = 70.",
       m:{teg:"jofnur", linur:[{s:"420 : 6 = [70]", a:"Meðalhraðinn er 70 km/klst."}]}},
      {t:"Hálf klukkustund", daemi:"Bíl er ekið 80 km á klukkustund. Hve langt fer hann á hálfri klukkustund?", x:"Á hálfri klukkustund er farið helmingi styttra en á einni klukkustund.",
       m:{teg:"jofnur", linur:[{s:"80 : 2 = [40]", a:"Á {1/2} klst. eru eknir 40 km."}]}},
      {t:"Lesið af línuriti", x:"Línuritið sýnir hve langt er búið að aka eftir hverja klukkustund. Þar sem línan er lárétt stendur bíllinn kyrr.",
       m:{teg:"ferdarit", klst:5, km:300, skref:100, yas:"Eknir km", linur:[{pts:[[0,0],[2,130],[2.5,130],[4,200],[5,290]]}], breidd:320}},
      {t:"Metrar á sekúndu", daemi:"Þú hleypur 60 m á 10 sekúndum. Hver er hraðinn?", x:"Hraðinn er 60 : 10 = 6 m/sek.",
       m:{teg:"jofnur", linur:[{s:"60 : 10 = [6]", a:"6 m/sek."}]}}
    ]},
    auka:{titill:"Tafla", x:"Ef hraðinn er sá sami alla leiðina tvöfaldast vegalengdin þegar tíminn tvöfaldast.",
      m:{teg:"tafla", haus:["Tími","Vegalengd"], radir:[["{1/2} klst.","40 km"],["1 klst.","80 km"],["2 klst.","160 km"],["3 klst.","240 km"]]}},
    leidir:{daemi:"Bíll ekur 80 km á klukkustund. Hve langt fer hann á 2{1/2} klst.?", nytt:true, x:"Svarið er alltaf 200 km.", lidir:[
      {t:"Í tveimur hlutum", x:"Fyrst 2 klst. og svo hálf klukkustund.", m:{teg:"jofnur", linur:[{s:"80 · 2 = 160"},{s:"80 : 2 = 40"},{s:"160 + 40 = [200]"}]}, svar:"200 km"},
      {t:"Tafla", x:"Ein lína fyrir hverja hálfa klukkustund.", m:{teg:"tafla", haus:["Tími","Vegalengd"], radir:[["{1/2} klst.","40 km"],["1 klst.","80 km"],["1{1/2} klst.","120 km"],["2 klst.","160 km"],["2{1/2} klst.","200 km"]], hl:4}, svar:"200 km"},
      {t:"Línurit", x:"Lestu af línuritinu við 2{1/2} klst.", m:{teg:"ferdarit", klst:3, km:240, skref:40, linur:[{pts:[[0,0],[3,240]]}], lesa:[[2.5,200]], breidd:280}, svar:"200 km"}
    ], nidur:"Allar leiðirnar gefa 200 km."},
    villur:[
      {t:"Margfaldað í stað þess að deila", samhengi:"420 km á 6 klst. Hver er meðalhraðinn?", rangt:["420 · 6 = 2 520 km/klst."], rett:["420 : 6 = 70 km/klst."],
       x:"Meðalhraðinn er fundinn með því að deila í vegalengdina með tímanum."}
    ]
  },

  /* =====================  6. kafli: Almenn brot og prósent (Stika 3b)  ===================== */

  brot: {
    titill:"Almenn brot – hluti af heild og safni",
    inngangur:"Almennt brot sýnir hluta af einhverju. Nefnarinn, talan fyrir neðan strikið, segir í hve marga jafn stóra hluta heildinni er skipt. Teljarinn, talan fyrir ofan strikið, segir hve marga af þessum hlutum brotið sýnir.",
    aefa:[{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"}],
    skref:{daemi:"Hve stór hluti hringsins er gulur?", lidir:[
      {t:"Teldu alla hlutana", x:"Hringnum er skipt í 8 jafn stóra hluta. Talan 8 er nefnarinn.",
       m:{teg:"brotamynd", form:"hringur", n:8, heildir:[0], merki:["8 hlutar"]}},
      {t:"Teldu gulu hlutana", x:"Þrír hlutar eru gulir. Talan 3 er teljarinn.",
       m:{teg:"brotamynd", form:"hringur", n:8, heildir:[3], merki:["3 gulir hlutar"]}},
      {t:"Skrifaðu brotið", x:"Guli hlutinn er {3/8} af hringnum.",
       m:{teg:"jofnur", linur:[{s:"[{3/8}]", a:"3 gulir hlutar af 8 hlutum"}]}},
      {t:"Hluti af safni", daemi:"Hve stór hluti af molunum er rauður?", x:"Brot getur líka sýnt hluta af safni. Hér eru 6 molar og einn þeirra er rauður. Þá er {1/6} af molunum rauður.",
       m:{teg:"safn", hopar:[[1,"raud"],[5,"#fff"]], dalkar:6, texti:"{1/6}"}},
      {t:"Allir hlutarnir litaðir", x:"Ef allir hlutarnir eru litaðir er öll heildin lituð. Þá er brotið jafnt og 1.",
       m:[{teg:"brotamynd", form:"rett", n:5, heildir:[5], merki:["{5/5} = 1"]}]},
      {t:"Hluti af klukkustund", daemi:"Hve stór hluti úr klukkustund er frá kl. 09:15 til 09:30?", x:"Tíminn er 15 mínútur. Klukkustund er 60 mínútur og 15 mínútur eru {1/4} úr klukkustund.",
       m:{teg:"brotamynd", form:"hringur", n:4, heildir:[1], lit:"bla", merki:["{15/60} = {1/4}"]}}
    ]},
    auka:{titill:"Helmingur, þriðjungur og fjórðungur", x:"Sum brot eiga sér sérstök heiti.",
      m:{teg:"tafla", haus:["Almennt brot","Heiti"], radir:[["{1/2}","helmingur"],["{1/3}","þriðjungur"],["{1/4}","fjórðungur"],["{1/8}","áttundi hluti"]]}},
    villur:[
      {t:"Rangur nefnari", samhengi:"Þrír hlutar af átta eru gulir. Hve stór hluti er gulur?", rangt:["{3/5}"], rett:["{3/8}"],
       x:"Nefnarinn er fjöldi allra hlutanna, líka þeirra sem ekki eru litaðir."}
    ]
  },

  jafngild: {
    titill:"Jafngild brot – lenging og stytting",
    inngangur:"Þegar brot er lengt eða stytt kemur fram nýtt brot sem er jafngilt (eða jafn stórt) og fyrra brotið.",
    aefa:[{heiti:"Aðferð: Reikningur með almennum brotum", slod:"reikningur-med-brotum.html"},{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"}],
    skref:{daemi:"Lengdu {3/4} þannig að nefnarinn verði 100. Styttu svo {75/100}.", lidir:[
      {t:"Jafngild brot", x:"{1/2}, {2/4} og {3/6} eru jafngild brot. Þau eru skrifuð á ólíkan hátt en litaði hlutinn er alltaf jafn stór.",
       m:{teg:"brotamynd", form:"hringur", n:[2,4,6], heildir:[1,2,3], merki:["{1/2}","{2/4}","{3/6}"], sk:40}},
      {t:"Lenging", x:"Við lengjum brot með því að margfalda teljara og nefnara með sömu tölu. 4 · 25 = 100 og þess vegna er margfaldað með 25.",
       m:{teg:"jofnur", linur:[{s:"{3/4} = {3 · 25/4 · 25} = [{75/100}]"}]}},
      {t:"Stytting", x:"Við styttum brot með því að deila í teljara og nefnara með sömu tölu.",
       m:{teg:"jofnur", linur:[{s:"{75/100} = {75 : 25/100 : 25} = [{3/4}]"}]}},
      {t:"Styttu eins mikið og hægt er", daemi:"Styttu {24/36} eins mikið og hægt er.", x:"Finndu tölu sem gengur upp í bæði teljarann og nefnarann. Haltu áfram þangað til engin tala nema 1 gengur upp í þá báða. Þá er brotið fullstytt.",
       m:{teg:"jofnur", linur:[{s:"{24/36} = {24 : 4/36 : 4} = {6/9}"},{s:"{6/9} = {6 : 3/9 : 3} = [{2/3}]"}]}},
      {t:"Hvaða tölu vantar?", daemi:"{2/5} = {?/10}", x:"Nefnarinn 5 var margfaldaður með 2. Þá er teljarinn líka margfaldaður með 2.",
       m:[{teg:"jofnur", linur:[{s:"{2/5} = {2 · 2/5 · 2} = [{4/10}]"}]},{teg:"brotamynd", form:"rett", n:[5,10], heildir:[2,4], merki:["{2/5}","{4/10}"], sk:24}]},
      {t:"Berðu saman brot", daemi:"Hvort er stærra, {3/5} eða {2/3}?", x:"Það er gott að lengja bæði brotin þannig að nefnarinn verði sá sami, 15.",
       m:{teg:"jofnur", linur:[{s:"{3/5} = {9/15} og {2/3} = {10/15}"},{s:"[{3/5} < {2/3}]", a:"Níu fimmtándu hlutar eru minna en tíu fimmtándu hlutar."}]}}
    ]},
    leidir:{daemi:"Styttu {24/36} eins mikið og hægt er.", nytt:true, merki:"Sama dæmi og í 4. skrefi", x:"Svarið er alltaf {2/3}.", lidir:[
      {t:"Deila strax með 12", x:"12 er stærsta talan sem gengur upp í bæði 24 og 36.", m:{teg:"jofnur", linur:[{s:"{24 : 12/36 : 12} = [{2/3}]"}]}, svar:"{2/3}"},
      {t:"Deila í nokkrum skrefum", x:"Deildu fyrst með 2, svo aftur með 2 og síðast með 3.", m:{teg:"jofnur", linur:[{s:"{24/36} = {12/18} = {6/9} = [{2/3}]"}]}, svar:"{2/3}"},
      {t:"Deila með 6 og svo með 2", x:"Það skiptir ekki máli með hvaða tölu er byrjað.", m:{teg:"jofnur", linur:[{s:"{24/36} = {4/6} = [{2/3}]"}]}, svar:"{2/3}"}
    ], nidur:"Allar leiðirnar gefa {2/3}."},
    villur:[
      {t:"Aðeins nefnarinn margfaldaður", samhengi:"Lengdu {3/4} þannig að nefnarinn verði 100.", rangt:["{3/4} = {3/100}"], rett:["{3/4} = {3 · 25/4 · 25} = {75/100}"],
       x:"Teljari og nefnari eru alltaf margfaldaðir með sömu tölu."}
    ]
  },

  brotsamlagning: {
    titill:"Samlagning og frádráttur með almennum brotum",
    inngangur:"Þegar brotin hafa sama nefnara má leggja saman teljarana eða draga annan frá hinum. Ef nefnararnir eru ólíkir eru brotin ósamnefnd. Þá eru þau fyrst lengd þannig að þau verði samnefnd.",
    aefa:[{heiti:"Aðferð: Reikningur með almennum brotum", slod:"reikningur-med-brotum.html"},{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"}],
    skref:{daemi:"Reiknaðu dæmið {3/4} + {2/5} − {7/10}.", lidir:[
      {t:"Sami nefnari", daemi:"{3/12} + {4/12}", merki:"Einfaldara dæmi", x:"Brotin hafa sama nefnara. Leggðu saman teljarana. Nefnarinn breytist ekki.",
       m:{teg:"jofnur", linur:[{s:"{3/12} + {4/12} = {3 + 4/12} = [{7/12}]"}]}},
      {t:"Styttu svarið ef hægt er", daemi:"{13/15} − {10/15}", merki:"Einfaldara dæmi", x:"Svarið er {3/15}. Það má stytta {3/15} með 3.",
       m:{teg:"jofnur", linur:[{s:"{13 − 10/15} = {3/15} = [{1/5}]"}]}},
      {t:"Finndu samnefnara", x:"Í dæminu {3/4} + {2/5} − {7/10} eru nefnararnir 4, 5 og 10. Talan 20 er samnefnari vegna þess að nefnararnir 4, 5 og 10 ganga allir upp í 20.",
       m:{teg:"jofnur", linur:[{s:"4 · 5 = 20"},{s:"5 · 4 = 20"},{s:"10 · 2 = 20"}]}},
      {t:"Lengdu brotin", x:"Við lengjum brotin þannig að þau verði samnefnd.",
       m:{teg:"jofnur", linur:[{s:"{3 · 5/4 · 5} + {2 · 4/5 · 4} − {7 · 2/10 · 2}"},{s:"= {15/20} + {8/20} − {14/20}"}]}},
      {t:"Leggðu saman og dragðu frá", x:"Nú hafa brotin sama nefnara. Reiknaðu aðeins með teljurunum. Nefnarinn breytist ekki.",
       m:{teg:"jofnur", linur:[{s:"{15 + 8 − 14/20} = [{9/20}]"}]}},
      {t:"Heilar tölur og brot", daemi:"2{3/5} + 1{1/5}", x:"Heilu tölurnar eru lagðar saman og brotin lögð saman.",
       m:{teg:"jofnur", linur:[{s:"2 + 1 = 3"},{s:"{3/5} + {1/5} = {4/5}"},{s:"2{3/5} + 1{1/5} = [3{4/5}]"}]}}
    ]},
    leidir:{daemi:"{1/4} + {1/6}", nytt:true, x:"Svarið er alltaf {5/12}.", lidir:[
      {t:"Minnsti samnefnarinn", x:"Tölurnar 4 og 6 ganga báðar upp í 12.", m:{teg:"jofnur", linur:[{s:"{3/12} + {2/12} = [{5/12}]"}]}, svar:"{5/12}"},
      {t:"Nefnararnir margfaldaðir saman", x:"4 · 6 = 24 er líka samnefnari. Þá þarf að stytta svarið í lokin.", m:{teg:"jofnur", linur:[{s:"{6/24} + {4/24} = {10/24}"},{s:"{10/24} = [{5/12}]"}]}, svar:"{5/12}"},
      {t:"Mynd", x:"Skiptu heildinni í 12 jafna hluta. Þá er {1/4} sama og 3 hlutar og {1/6} sama og 2 hlutar.",
       m:{teg:"brotamynd", form:"rett", n:12, litir:["gul","gul","gul","bla","bla",0,0,0,0,0,0,0], sk:26}, svar:"{5/12}"}
    ], nidur:"Allar leiðirnar gefa {5/12}."},
    villur:[
      {t:"Nefnararnir lagðir saman", samhengi:"{2/5} + {1/5}", rangt:["{2/5} + {1/5} = {3/10}"], rett:["{2/5} + {1/5} = {3/5}"],
       x:"Nefnarinn segir hve stórir hlutarnir eru. Hlutarnir eru áfram fimmtu hlutar og þess vegna breytist nefnarinn ekki."}
    ]
  },

  brotogheiltala: {
    titill:"Margföldun almennra brota með heilli tölu",
    inngangur:"Þegar almennt brot er margfaldað með heilli tölu er teljarinn margfaldaður. Nefnarinn breytist ekki. {1/6} · 42 er það sama og {1/6} af 42.",
    aefa:[{heiti:"Aðferð: Reikningur með almennum brotum", slod:"reikningur-med-brotum.html"},{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"}],
    skref:{daemi:"Súkkulaðiplötu er skipt í 16 jafn stóra hluta. Fimm stelpur borða {3/16} hver. Hvað borða þær samtals stóran hluta af súkkulaðinu?", lidir:[
      {t:"Við getum lagt saman", x:"Hver stelpa borðar {3/16} og stelpurnar eru fimm. Leggðu {3/16} saman fimm sinnum.",
       m:{teg:"jofnur", linur:[{s:"{3/16} + {3/16} + {3/16} + {3/16} + {3/16}"},{s:"= [{15/16}]"}]}},
      {t:"Við getum margfaldað", x:"Margfaldaðu teljarann með heilu tölunni. Nefnarinn breytist ekki.",
       m:[{teg:"jofnur", linur:[{s:"5 · {3/16} = {5 · 3/16} = [{15/16}]"}]},{teg:"brotamynd", form:"rett", radir:4, dalkar:4, heildir:[15], lit:"#D9A066", sk:30}]},
      {t:"Á talnalínu", daemi:"4 · {2/5}", x:"Hoppin eru fjögur og hvert hopp er {2/5}. {8/5} er það sama og 1{3/5} því að {5/5} = 1.",
       m:[{teg:"brotalina", nefnari:5, til:2, hopp:4, skref:2, breidd:440},{teg:"jofnur", linur:[{s:"4 · {2/5} = {8/5} = [1{3/5}]"}]}]},
      {t:"Brot af tölu", daemi:"Í poka eru 42 molar og {1/6} af molunum er rauður. Hve margir molar eru rauðir?", x:"{1/6} af 42 er það sama og {1/6} · 42 eða 42 deilt með 6.",
       m:{teg:"jofnur", linur:[{s:"{1/6} · 42 = {1 · 42/6} = {42/6} = [7]", a:"Það eru 7 rauðir molar."}]}},
      {t:"Fleiri en einn hluti", daemi:"Hvað er {2/3} af 600?", x:"{2/3} hlýtur að vera tvöfalt meira en {1/3}. {1/3} af 600 er 200 og þá er {2/3} af 600 tvöfalt meira, 400.",
       m:[{teg:"strimill", n:3, litad:2, lit:"gra", innan:["200","200","200"], ofan:[{vid:0,t:"0"},{vid:3,t:"600"}], sviga:[{fra:0,til:2,t:"{2/3}",nidri:true}], breidd:380},
          {teg:"jofnur", linur:[{s:"{2/3} · 600 = {2 · 600/3}"},{s:"= {1 200/3} = [400]"}]}]},
      {t:"Heil tala og brot", daemi:"4 · 1{2/3}", x:"Margfaldaðu heilu töluna og brotið með 4 hvort í sínu lagi. Leggðu svo saman.",
       m:[{teg:"brotamynd", form:"hringur", n:3, heildir:[3,2,3,2,3,2,3,2], lit:"gra", sk:22, bil:4, hopur:2, hopbil:18},
          {teg:"jofnur", linur:[{s:"4 · 1 = 4"},{s:"4 · {2/3} = {8/3} = 2{2/3}"},{s:"4 + 2{2/3} = [6{2/3}]"}]}]}
    ]},
    leidir:{daemi:"Hvað er {3/4} af 20?", nytt:true, x:"Svarið er alltaf 15.", lidir:[
      {t:"Finna fyrst fjórðung", x:"Finndu fyrst {1/4} af 20 og margfaldaðu svo með 3.", m:{teg:"jofnur", linur:[{s:"20 : 4 = 5"},{s:"3 · 5 = [15]"}]}, svar:"15"},
      {t:"Margfalda teljarann", x:"{3/4} af 20 er það sama og {3/4} · 20.", m:{teg:"jofnur", linur:[{s:"{3 · 20/4} = {60/4} = [15]"}]}, svar:"15"},
      {t:"Mynd", x:"Skiptu 20 í 4 jafna hluta. Hver hluti er 5 og þrír hlutar eru 3 · 5 = 15.",
       m:{teg:"strimill", n:4, litad:3, lit:"gra", innan:["5","5","5","5"], ofan:[{vid:0,t:"0"},{vid:4,t:"20"}], sviga:[{fra:0,til:3,t:"{3/4}",nidri:true}], breidd:300}, svar:"15"}
    ], nidur:"Allar leiðirnar gefa 15."},
    villur:[
      {t:"Nefnarinn líka margfaldaður", samhengi:"5 · {3/16}", rangt:["5 · {3/16} = {15/80}"], rett:["5 · {3/16} = {15/16}"],
       x:"Hlutarnir eru áfram sextándu hlutar. Aðeins teljarinn er margfaldaður."}
    ]
  },

  brotsinnumbrot: {
    titill:"Margföldun tveggja almennra brota",
    inngangur:"Við margföldum teljara með teljara og nefnara með nefnara. {1/3} · {2/5} er það sama og {1/3} af {2/5}.",
    aefa:[{heiti:"Aðferð: Reikningur með almennum brotum", slod:"reikningur-med-brotum.html"},{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"}],
    skref:{daemi:"Hve mikið er {1/3} af {2/5}?", lidir:[
      {t:"Litaðu {2/5}", x:"Við notum rétthyrning. Hér eru {2/5} af rétthyrningnum litaðir gulir.",
       m:{teg:"brotsinnumbrot", a:[1,3], b:[2,5], stig:1}},
      {t:"Finndu {1/3} af {2/5}", x:"Skiptu rétthyrningnum líka í 3 dálka. Hér er {1/3} af {2/5} litaður blár.",
       m:{teg:"brotsinnumbrot", a:[1,3], b:[2,5]}},
      {t:"Teldu reitina", x:"Rétthyrningnum er nú skipt í 15 hluta og tveir þeirra eru bláir. Við skrifum:",
       m:{teg:"jofnur", linur:[{s:"{1/3} · {2/5} = [{2/15}]"}]}},
      {t:"Reiknaðu án þess að teikna", daemi:"{3/4} · {2/7}", x:"Það þarf ekki alltaf að teikna reiti. Við margföldum teljara með teljara og nefnara með nefnara.",
       m:{teg:"jofnur", linur:[{s:"{3/4} · {2/7} = {3 · 2/4 · 7} = {6/28}"}]}},
      {t:"Styttu svarið", x:"Við getum stytt {6/28} í {3/14} með því að deila í teljara og nefnara með 2.",
       m:{teg:"jofnur", linur:[{s:"{6/28} = {6 : 2/28 : 2} = [{3/14}]"}]}},
      {t:"Hluti af hluta", daemi:"Í bekkjardeild eru strákarnir {3/5} af hópnum. Af þeim spila {3/4} fótbolta. Hve stór hluti af bekkjardeildinni er það?", x:"Strákar sem spila fótbolta eru {3/4} af {3/5} af bekkjardeildinni.",
       m:{teg:"jofnur", linur:[{s:"{3/4} · {3/5} = {3 · 3/4 · 5} = [{9/20}]"}]}}
    ]},
    auka:{titill:"Hve stór hluti er …?", x:"Orðið „af“ merkir hér margföldun. Helmingurinn af einum þriðja hluta er {1/2} · {1/3}.",
      m:{teg:"tafla", haus:["Hve stór hluti er …","Reikningur","Svar"], radir:[["helmingurinn af einum þriðja hluta","{1/2} · {1/3}","{1/6}"],["þriðjungurinn af einum fimmta","{1/3} · {1/5}","{1/15}"],["fjórði hluti af einum fimmta hluta","{1/4} · {1/5}","{1/20}"]]}},
    leidir:{daemi:"{3/4} · {2/7}", nytt:true, merki:"Sama dæmi og í 4. skrefi", x:"Svarið er alltaf {3/14}.", lidir:[
      {t:"Teljari sinnum teljari", x:"Margfaldaðu og styttu svo svarið.", m:{teg:"jofnur", linur:[{s:"{3 · 2/4 · 7} = {6/28}"},{s:"{6/28} = [{3/14}]"}]}, svar:"{3/14}"},
      {t:"Rétthyrningur", x:"Litaðu {2/7} af rétthyrningnum með gulum lit og svo {3/4} af gula hlutanum með bláum lit. Þá eru 6 reitir af 28 bláir.", m:{teg:"brotsinnumbrot", a:[3,4], b:[2,7], sk:30}, svar:"{6/28} = {3/14}"}
    ], nidur:"Báðar leiðirnar gefa {3/14}."}
  },

  brotdeiling: {
    titill:"Deiling almennra brota með heilli tölu",
    inngangur:"Þegar almennu broti er skipt í jafn stóra hluta er deilt í brotið með heilli tölu. Að deila með 8 er það sama og að finna {1/8} af brotinu.",
    aefa:[{heiti:"Aðferð: Reikningur með almennum brotum", slod:"reikningur-med-brotum.html"},{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"}],
    skref:{daemi:"Spýta er {4/5} m á lengd. Henni er skipt í átta jafn langa búta. Hve langur er hver bútur?", lidir:[
      {t:"Teiknaðu mynd", x:"Spýtan er {4/5} úr metra. Henni er skipt í 8 jafn langa búta.",
       m:{teg:"strimill", n:8, litad:8, lit:"#E0A458", punktad:2, ofan:[{vid:0,t:"0"},{vid:10,t:"1 m"}], sviga:[{fra:0,til:8,t:"{4/5} m"},{fra:0,til:1,t:"?",nidri:true}], breidd:400}},
      {t:"Finndu {1/8} af {4/5}", x:"Að deila í {4/5} með 8 er það sama og að finna {1/8} af {4/5}.",
       m:{teg:"jofnur", linur:[{s:"{4/5} : 8 = {1/8} · {4/5}"},{s:"= {1 · 4/8 · 5} = {4/40}"}]}},
      {t:"Styttu svarið", x:"Styttu {4/40} með 4.",
       m:{teg:"jofnur", linur:[{s:"{4/40} = {4 : 4/40 : 4} = [{1/10}]", a:"Hver bútur er {1/10} úr metra."}]}},
      {t:"Deildu í teljarann", daemi:"Af stórri pitsu var {6/8} skipt jafnt milli þriggja stelpna. Hve stóran hluta af pitsunni fékk hver þeirra?", x:"Ef heila talan gengur upp í teljarann má deila í teljarann. Nefnarinn breytist ekki.",
       m:[{teg:"brotamynd", form:"hringur", n:8, litir:["gul","gul","bla","bla","gra","gra",0,0], sk:46},{teg:"jofnur", linur:[{s:"{6/8} : 3 = {6 : 3/8} = {2/8} = [{1/4}]"}]}]},
      {t:"Þegar heila talan gengur ekki upp í teljarann", daemi:"Hálfri köku á að skipta jafnt milli þriggja barna. Hve stóran hluta af kökunni fær hvert þeirra?", x:"{1/2} : 3 er það sama og {1/3} af {1/2}.",
       m:[{teg:"strimill", n:3, litad:1, lit:"#D9A066", punktad:3, sviga:[{fra:0,til:3,t:"{1/2} kaka"},{fra:0,til:1,t:"?",nidri:true}], breidd:340},
          {teg:"jofnur", linur:[{s:"{1/2} : 3 = {1/3} · {1/2} = [{1/6}]"}]}]}
    ]},
    leidir:{daemi:"{4/5} : 8", x:"Svarið er alltaf {1/10}.", lidir:[
      {t:"{1/8} af brotinu", x:"Að deila með 8 er það sama og að finna {1/8}.", m:{teg:"jofnur", linur:[{s:"{1/8} · {4/5} = {4/40}"},{s:"{4/40} = [{1/10}]"}]}, svar:"{1/10}"},
      {t:"Lengja fyrst", x:"Lengdu {4/5} með 2 svo að teljarinn verði 8. Þá má deila í teljarann með 8.", m:{teg:"jofnur", linur:[{s:"{4/5} = {4 · 2/5 · 2} = {8/10}"},{s:"{8/10} : 8 = {8 : 8/10} = [{1/10}]"}]}, svar:"{1/10}"},
      {t:"Mynd", x:"{4/5} m er það sama og {8/10} m. Bútarnir eru 8 og hver þeirra er því {1/10} úr metra.", m:{teg:"strimill", n:8, litad:8, lit:"#E0A458", punktad:2, sviga:[{fra:0,til:1,t:"{1/10} m",nidri:true}], breidd:300}, svar:"{1/10}"}
    ], nidur:"Allar leiðirnar gefa {1/10}."},
    villur:[
      {t:"Deilt bæði í teljara og nefnara", samhengi:"{6/8} : 2", rangt:["{6 : 2/8 : 2} = {3/4}"], rett:["{6/8} : 2 = {6 : 2/8} = {3/8}"],
       x:"Ef deilt er bæði í teljara og nefnara er brotið aðeins stytt og stærðin breytist ekki. Deildu aðeins í teljarann."}
    ]
  },

  prosent: {
    titill:"Prósent – almenn brot – tugabrot",
    inngangur:"Prósent þýðir af hundraði eða hundraðshluti. Þess vegna er 1% = {1/100} = 0,01 og 100% = {100/100} = 1.",
    aefa:[{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"},{heiti:"Aðferð: Prósentureikningur", slod:"prosentureikningur.html"}],
    skref:{daemi:"Í rúðunetinu eru 40 af 100 reitum bláir. Skráðu það á þrjá vegu.", lidir:[
      {t:"Hundrað reitir", x:"Rúðunetinu er skipt í 100 jafn stóra reiti. Hver reitur er einn hundraðshluti, 1%.",
       m:{teg:"prosentunet", eitt:"1%"}},
      {t:"Almennt brot", x:"40 af 100 reitum eru bláir. Sem almennt brot er það {40/100}.",
       m:{teg:"prosentunet", litir:[[40,"bla"]], texti:"{40/100}"}},
      {t:"Tugabrot", x:"{40/100} eru 40 hundraðshlutar. Sem tugabrot er það 0,40.",
       m:{teg:"jofnur", linur:[{s:"{40/100} = [0,40]"}]}},
      {t:"Prósent", x:"Prósent þýðir af hundraði. 40 af hundraði eru 40%.",
       m:{teg:"tafla", haus:["Almenn brot","Tugabrot","Prósent"], radir:[["{40/100}","0,40","40%"]]}},
      {t:"Á talnalínu", daemi:"Hvaða tala er merkt á talnalínunni?", x:"Skráðu töluna sem almennt brot, tugabrot og prósent.",
       m:{teg:"prosentulina", gildi:[{p:30}], breidd:460}},
      {t:"Þegar nefnarinn er ekki 100", daemi:"Skrifaðu {3/5} sem prósent.", x:"Lengdu brotið þannig að nefnarinn verði 100. Þá sést hve mörg prósentin eru.",
       m:{teg:"jofnur", linur:[{s:"{3/5} = {3 · 20/5 · 20} = {60/100} = [60%]"}]}}
    ]},
    auka:{titill:"Gott að kunna", x:"50% er sama og helmingur og 25% er sama og fjórðungur.",
      m:{teg:"tafla", haus:["Almenn brot","Tugabrot","Prósent"], radir:[["{1/2}","0,50","50%"],["{1/4}","0,25","25%"],["{3/4}","0,75","75%"],["{1/5}","0,20","20%"],["{1/10}","0,10","10%"],["{1/100}","0,01","1%"]]}},
    leidir:{daemi:"Skrifaðu {3/4} sem prósent.", nytt:true, x:"Svarið er alltaf 75%.", lidir:[
      {t:"Lengja í hundraðshluta", x:"4 · 25 = 100. Lengdu brotið með 25.", m:{teg:"jofnur", linur:[{s:"{3 · 25/4 · 25} = {75/100}"},{s:"{75/100} = [75%]"}]}, svar:"75%"},
      {t:"Deila", x:"Deildu í teljarann með nefnaranum. 0,75 eru 75 hundraðshlutar.", m:{teg:"jofnur", linur:[{s:"3 : 4 = 0,75"},{s:"0,75 = [75%]"}]}, svar:"75%"},
      {t:"Fjórðungar", x:"{1/4} er 25%. Margfaldaðu með 3 til að finna {3/4}.", m:{teg:"jofnur", linur:[{s:"3 · 25% = [75%]"}]}, svar:"75%"}
    ], nidur:"Allar leiðirnar gefa 75%."},
    villur:[
      {t:"Rangur fjöldi hundraðshluta", samhengi:"Skrifaðu 0,04 sem prósent.", rangt:["0,04 = 40%"], rett:["0,04 = {4/100} = 4%"],
       x:"0,04 eru 4 hundraðshlutar. Það eru 4%, ekki 40%."}
    ]
  },

  prosentureikningur: {
    titill:"Prósentureikningur",
    inngangur:"Til að reikna prósent af tölu er gott að finna fyrst 1%. Heildin er alltaf 100%.",
    aefa:[{heiti:"Aðferð: Prósentureikningur", slod:"prosentureikningur.html"},{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"}],
    skref:{daemi:"Á Ódýra markaðnum kostar skyrta 500 kr. Hún er seld með 20% afslætti. Hvað er afslátturinn mikill í krónum og hvað þarf að borga fyrir skyrtuna?", lidir:[
      {t:"Heildin er 100%", x:"Fullt verð skyrtunnar er 500 kr. Það er 100%.",
       m:{teg:"strimill", n:10, litad:0, ofan:[{vid:0,t:"0"},{vid:10,t:"500"}], nedan:[{vid:0,t:"0%"},{vid:10,t:"100%"}], breidd:400}},
      {t:"Finndu 1%", x:"1% er einn hundraðshluti af heildinni. Deildu með 100.",
       m:{teg:"jofnur", linur:[{s:"1% er {500/100} = [5]", a:"1% er 5 kr."}]}},
      {t:"Reiknaðu 20%", x:"Margfaldaðu 1% með 20.",
       m:[{teg:"jofnur", linur:[{s:"20 · 5 = [100]", a:"Afslátturinn er 100 kr."}]},
          {teg:"strimill", n:10, litad:[8,9], lit:"raud", ofan:[{vid:0,t:"0"},{vid:10,t:"500"}], nedan:[{vid:0,t:"0%"},{vid:10,t:"100%"}], sviga:[{fra:0,til:8,t:"400"},{fra:8,til:10,t:"100"}], breidd:400}]},
      {t:"Dragðu afsláttinn frá", x:"Afsláttur er það sem við sleppum við að borga.",
       m:{teg:"jofnur", linur:[{s:"500 − 100 = [400]", a:"Það þarf að borga 400 kr."}]}},
      {t:"Önnur leið: 10% fyrst", x:"Það má líka hugsa sem svo að 10% sé sama og {1/10} af verðinu. Þá er afslátturinn tvöfalt meiri.",
       m:{teg:"jofnur", linur:[{s:"10% er 500 : 10 = 50"},{s:"20% er 2 · 50 = [100]"}]}},
      {t:"Önnur leið: tugabrot", x:"20% er 0,20. Margfaldaðu heildina með tugabrotinu. Þegar reiknað er með stórum og erfiðum tölum er fljótlegra að nota vasareikni.",
       m:{teg:"jofnur", linur:[{s:"0,20 · 500 = [100]", a:"Afslátturinn er 100 kr."}]}}
    ]},
    auka:{titill:"Verð með afslætti", daemi:"Skyrta kostar 500 kr. og er seld með 20% afslætti. Hvað þarf að borga?", x:"Ef afslátturinn er 20% þarf að borga 100% − 20% = 80% af fullu verði.",
      m:{teg:"jofnur", linur:[{s:"100% − 20% = 80%"},{s:"80% af 500 = 80 · 5 = [400]"}]}},
    leidir:{daemi:"Hvað er 15% af 600?", nytt:true, x:"Svarið er alltaf 90.", lidir:[
      {t:"1% fyrst", x:"Finndu 1% og margfaldaðu svo með 15.", m:{teg:"jofnur", linur:[{s:"1% er {600/100} = 6"},{s:"15% er 15 · 6 = [90]"}]}, svar:"90"},
      {t:"10% og 5%", x:"10% er {1/10} af heildinni. 5% er helmingurinn af 10%.", m:{teg:"jofnur", linur:[{s:"10% er 60"},{s:"5% er 30"},{s:"60 + 30 = [90]"}]}, svar:"90"},
      {t:"Tugabrot", x:"15% er 0,15.", m:{teg:"jofnur", linur:[{s:"0,15 · 600 = [90]"}]}, svar:"90"}
    ], nidur:"Allar leiðirnar gefa 90."},
    villur:[
      {t:"Afslátturinn ekki dreginn frá", samhengi:"Skyrta kostar 500 kr. og er seld með 20% afslætti. Hvað þarf að borga?", rangt:["100 kr."], rett:["Afslátturinn er 100 kr.","500 − 100 = 400 kr."],
       x:"100 kr. er afslátturinn. Til að finna hvað þarf að borga er afslátturinn dreginn frá fullu verði."}
    ]
  },

  hvemorgprosent: {
    titill:"Hve mörg prósent?",
    inngangur:"Skrifaðu fyrst almennt brot. Ef þú getur fundið hvað hundraðshlutarnir eru margir veistu hvað prósentin eru mörg.",
    aefa:[{heiti:"Aðferð: Prósentureikningur", slod:"prosentureikningur.html"},{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"Þrír af fimm strákum eru með húfu. Hve mörg prósent af strákunum eru með húfu?", lidir:[
      {t:"Skrifaðu almennt brot", x:"Teljarinn er fjöldi stráka með húfu, 3. Nefnarinn er fjöldi allra strákanna, 5.",
       m:{teg:"safn", hopar:[[3,"raud"],[2,"#fff"]], dalkar:5, texti:"{3/5}"}},
      {t:"Lengdu í hundraðshluta", x:"5 · 20 = 100. Lengdu brotið með 20.",
       m:{teg:"jofnur", linur:[{s:"{3/5} = {3 · 20/5 · 20} = {60/100}"}]}},
      {t:"Skrifaðu sem prósent", x:"60 hundraðshlutar eru 60%.",
       m:{teg:"jofnur", linur:[{s:"{60/100} = [60%]", a:"60% af strákunum eru með húfu."}]}},
      {t:"Deildu ef erfitt er að lengja", daemi:"Hve mörg prósent eru 96 af 320?", x:"Deildu í 96 með 320. Það er sniðugt að nota vasareikni.",
       m:{teg:"jofnur", linur:[{s:"96 af 320 = {96/320}"},{s:"96 : 320 = 0,30"},{s:"0,30 = [30%]"}]}},
      {t:"Afsláttur í prósentum", daemi:"Peysa kostaði áður 800 kr. og kostar nú 560 kr. Hve mörg prósent er afslátturinn?", x:"Afslátturinn er 800 − 560 = 240 kr. Hve mörg prósent eru 240 af 800?",
       m:{teg:"jofnur", linur:[{s:"{240/800} = {240 : 8/800 : 8} = {30/100}"},{s:"{30/100} = [30%]", a:"Afslátturinn er 30%."}]}},
      {t:"Hækkun í prósentum", daemi:"Verðið á strætómiða hækkaði úr 200 kr. í 250 kr. Um hve mörg prósent hækkaði það?", x:"Hækkunin er 50 kr. Finndu hve mörg prósent hún er af verðinu áður en það hækkaði.",
       m:{teg:"jofnur", linur:[{s:"{50/200} = {25/100} = [25%]", a:"Verðið hækkaði um 25%."}]}}
    ]},
    leidir:{daemi:"Hve mörg prósent eru 30 af 120?", nytt:true, x:"Svarið er alltaf 25%.", lidir:[
      {t:"Stytta", x:"Styttu {30/120} með 30. {1/4} er sama og 25%.", m:{teg:"jofnur", linur:[{s:"{30/120} = {1/4}"},{s:"{1/4} = [25%]"}]}, svar:"25%"},
      {t:"Deila", x:"Deildu í 30 með 120.", m:{teg:"jofnur", linur:[{s:"30 : 120 = 0,25"},{s:"0,25 = [25%]"}]}, svar:"25%"}
    ], nidur:"Báðar leiðirnar gefa 25%."},
    villur:[
      {t:"Borið saman við nýja verðið", samhengi:"Verð hækkaði úr 200 kr. í 250 kr. Um hve mörg prósent hækkaði það?", rangt:["{50/250} = 20%"], rett:["{50/200} = 25%"],
       x:"Hækkunin er borin saman við verðið áður en það hækkaði."}
    ]
  },

  hundradprosent: {
    titill:"Að finna 100%",
    inngangur:"Stundum vitum við hvað hluti af heildinni er mikill, t.d. að 15% eru 30 nemendur, og eigum að finna heildina, 100%. Þá er gott að finna fyrst 1% eða 10%.",
    aefa:[{heiti:"Aðferð: Prósentureikningur", slod:"prosentureikningur.html"},{heiti:"Æfingapróf: Almenn brot og prósent", slod:"almenn-brot-og-prosent.html"}],
    skref:{daemi:"Í skóla nokkrum voru 15% nemenda fæddir erlendis. Þetta voru 30 nemendur. Hve margir nemendur voru í skólanum?", lidir:[
      {t:"Skráðu það sem þú veist", x:"15% eru 30 nemendur.",
       m:{teg:"prosentunet", litir:[[15,"bla"]], texti:"15% eru 30 nemendur."}},
      {t:"Finndu 1%", x:"Bláu reitirnir eru 15. Skiptu 30 nemendum jafnt á þessa 15 reiti.",
       m:{teg:"jofnur", linur:[{s:"1% er 30 : 15 = [2]", a:"Hver reitur táknar 2 nemendur."}]}},
      {t:"Finndu 100%", x:"Reitirnir eru alls 100. Margfaldaðu 1% með 100.",
       m:{teg:"jofnur", linur:[{s:"100% er 100 · 2 = [200]", a:"Það eru 200 nemendur í skólanum."}]}},
      {t:"Almennt brot", daemi:"Fimm nemendur eru 25% af öllum nemendum í bekkjardeild. Hve margir nemendur eru í henni?", x:"25% = {1/4}. Fjórðungur af bekkjardeildinni er því 5 nemendur.",
       m:[{teg:"strimill", n:4, litad:1, lit:"gra", ofan:[{vid:1,t:"5"}], nedan:[{vid:1,t:"25%"},{vid:4,t:"100%"}], breidd:340},
          {teg:"jofnur", linur:[{s:"4 · 5 = [20]", a:"Það eru 20 nemendur í bekkjardeildinni."}]}]},
      {t:"10% fyrst", daemi:"Elías notaði 40% af peningunum sínum til að kaupa gráðuboga á 240 kr. Hve mikla peninga átti hann?", x:"Deildu með 4 til að finna 10%.",
       m:{teg:"jofnur", linur:[{s:"10% er 240 : 4 = 60"},{s:"100% er 10 · 60 = [600]", a:"Elías átti 600 kr."}]}},
      {t:"Prófaðu svarið", x:"Í fyrsta dæminu var svarið 200 nemendur. Reiknaðu 15% af 200. Þá áttu að fá 30.",
       m:{teg:"jofnur", linur:[{s:"15% af 200 er 15 · 2 = [30]", a:"Svarið er rétt."}]}}
    ]},
    leidir:{daemi:"Pétur fékk 20% afslátt af minnislykli. Afslátturinn nam 800 krónum. Hvað kostaði minnislykillinn án afsláttarins?", nytt:true, x:"Svarið er alltaf 4 000 kr.", lidir:[
      {t:"1% fyrst", x:"Deildu 800 með 20 til að finna 1%.", m:{teg:"jofnur", linur:[{s:"1% er 800 : 20 = 40"},{s:"100% er 100 · 40 = [4 000]"}]}, svar:"4 000 kr."},
      {t:"Fimmtungar", x:"20% er {1/5}. Í heildinni eru fimm fimmtu hlutar.",
       m:[{teg:"strimill", n:5, litad:1, lit:"bla", ofan:[{vid:1,t:"800"}], nedan:[{vid:1,t:"20%"},{vid:5,t:"100%"}], breidd:280},{teg:"jofnur", linur:[{s:"5 · 800 = [4 000]"}]}], svar:"4 000 kr."},
      {t:"10% fyrst", x:"10% er helmingurinn af 20%.", m:{teg:"jofnur", linur:[{s:"10% er 800 : 2 = 400"},{s:"100% er 10 · 400 = [4 000]"}]}, svar:"4 000 kr."}
    ], nidur:"Allar leiðirnar gefa 4 000 kr."},
    villur:[
      {t:"Prósent reiknuð af hlutanum", samhengi:"15% eru 30 nemendur. Hve margir eru allir nemendurnir?", rangt:["15% af 30 = 4,5"], rett:["1% er 30 : 15 = 2","100% er 100 · 2 = 200"],
       x:"Nemendurnir 30 eru aðeins hluti af heildinni. Heildin hlýtur að vera stærri en 30."}
    ]
  },
  /* ---------- 7. kafli: Reikningur ---------- */
  verdbreytingar: {
    titill:"Hækkun og lækkun í prósentum",
    inngangur:"Verð getur hækkað eða lækkað um ákveðinn fjölda prósenta. Upphaflega verðið er alltaf 100%.",
    aefa:[{heiti:"Aðferð: Prósentureikningur", slod:"prosentureikningur.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"Viðgerð á hjóli kostar 2 400 kr. Auk þess þarf að borga 25% virðisaukaskatt. Hvað kostar viðgerðin samtals?", lidir:[
      {t:"Upphaflega verðið er 100%", x:"Verðið án virðisaukaskatts er 2 400 kr. Það er 100%. Skatturinn bætist við.",
       m:{teg:"strimill", n:5, litad:[4], lit:"raud", ofan:[{vid:0,t:"0"},{vid:4,t:"2 400"},{vid:5,t:"?"}], nedan:[{vid:0,t:"0%"},{vid:4,t:"100%"},{vid:5,t:"125%"}], breidd:400}},
      {t:"Finndu 1%", x:"Deildu verðinu með 100.",
       m:{teg:"jofnur", linur:[{s:"1% er {2 400/100} = [24]"}]}},
      {t:"Reiknaðu hækkunina", x:"Skatturinn er 25%. Margfaldaðu 1% með 25.",
       m:{teg:"jofnur", linur:[{s:"25% er 25 · 24 = [600]", a:"Skatturinn er 600 kr."}]}},
      {t:"Leggðu hækkunina við", x:"Þegar verð hækkar er hækkunin lögð við upphaflega verðið.",
       m:{teg:"jofnur", linur:[{s:"2 400 + 600 = [3 000]", a:"Viðgerðin kostar 3 000 kr."}]}}
    ]},
    auka:{titill:"Þegar verð lækkar", daemi:"Tölva kostar 80 000 kr. Ári seinna hefur verðið lækkað um 15%. Hvað kostar tölvan þá?", nytt:true, x:"Þegar verð lækkar er lækkunin dregin frá upphaflega verðinu.",
      m:{teg:"jofnur", linur:[{s:"1% er {80 000/100} = 800"},{s:"15% er 15 · 800 = 12 000", a:"Verðið lækkar um 12 000 kr."},{s:"80 000 − 12 000 = [68 000]", a:"Tölvan kostar 68 000 kr."}]}},
    leidir:{daemi:"Spil kostar 3 000 kr. Verðið hækkar um 20%. Hvað kostar spilið eftir hækkunina?", nytt:true, lidir:[
      {t:"1% fyrst", x:"Finndu 1%, reiknaðu 20% og leggðu við.", m:{teg:"jofnur", linur:[{s:"1% er 30"},{s:"20% er 20 · 30 = 600"},{s:"3 000 + 600 = [3 600]"}]}, svar:"3 600 kr."},
      {t:"10% fyrst", x:"20% er tvöfalt meira en 10%.", m:{teg:"jofnur", linur:[{s:"10% er 300"},{s:"20% er 2 · 300 = 600"},{s:"3 000 + 600 = [3 600]"}]}, svar:"3 600 kr."},
      {t:"120% af verðinu", x:"Eftir hækkunina er verðið 100% + 20% = 120% af upphaflega verðinu.", m:{teg:"jofnur", linur:[{s:"1% er 30"},{s:"120% er 120 · 30 = [3 600]"}]}, svar:"3 600 kr."}
    ], nidur:"Allar leiðirnar gefa 3 600 kr."},
    villur:[
      {t:"Hækkunin ekki lögð við", samhengi:"Spil kostar 3 000 kr. Verðið hækkar um 20%. Hvað kostar spilið þá?", rangt:["600 kr."], rett:["Hækkunin er 600 kr.","3 000 + 600 = 3 600 kr."],
       x:"600 kr. er aðeins hækkunin. Nýja verðið hlýtur að vera hærra en 3 000 kr."}
    ]
  },
  slump: {
    titill:"Að reikna um það bil",
    inngangur:"Í slumpreikningi námundum við tölurnar fyrst og reiknum svo. Svarið er ekki nákvæmt en það sýnir fljótt hvað er líklegt.",
    aefa:[{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"Úlpa kostar 6 890 kr. Á útsölunni er verðið lækkað um 30%. Um það bil hvað kostar úlpan á útsölunni?", lidir:[
      {t:"Námundaðu verðið", x:"Veldu tölu sem er nálægt og þægilegt er að reikna með. Hér er námundað að næsta þúsundi.",
       m:{teg:"jofnur", linur:[{s:"6 890 ≈ [7 000]"}]}},
      {t:"Finndu 10%", x:"10% er {1/10} af verðinu.",
       m:{teg:"jofnur", linur:[{s:"10% er um það bil [700]"}]}},
      {t:"Reiknaðu 30%", x:"Margfaldaðu 10% með 3.",
       m:{teg:"jofnur", linur:[{s:"30% er 3 · 700 = [2 100]"}]}},
      {t:"Dragðu frá", x:"Dragðu afsláttinn frá námundaða verðinu.",
       m:{teg:"jofnur", linur:[{s:"7 000 − 2 100 = [4 900]", a:"Úlpan kostar um það bil 4 900 kr."}]}}
    ]},
    auka:{titill:"Svörin þurfa ekki að vera alveg eins", daemi:"Um það bil hvað kostar úlpan á útsölunni?", x:"Ef þú námundar að næsta hundraði í stað næsta þúsunds færðu annað svar. Bæði svörin eru rétt í slumpreikningi því að þau eru nálægt nákvæma svarinu.",
      m:{teg:"tafla", haus:["Námundað að","Verð áður","30%","Um það bil"], radir:[["næsta þúsundi","7 000","2 100","4 900 kr."],["næsta hundraði","6 900","2 070 ≈ 2 100","4 800 kr."],["Nákvæmt svar","6 890","2 067","4 823 kr."]], hl:2}},
    leidir:{x:"Slumpreikningur nýtist við allar reikniaðgerðirnar fjórar. Námundaðu fyrst og reiknaðu svo.", heiti:"Fleiri dæmi um slumpreikning", numer:false, lidir:[
      {t:"Samlagning", daemi:"Um það bil hvað er 4,8 + 7,1 + 3,6?", m:{teg:"jofnur", linur:[{s:"4,8 ≈ 5"},{s:"7,1 ≈ 7"},{s:"3,6 ≈ 4"}]}, svar:"5 + 7 + 4 = 16"},
      {t:"Frádráttur", daemi:"Áður voru 57 200 sæti á velli en nú eru þau 38 900. Um það bil hve mörgum sætum var fækkað?", m:{teg:"jofnur", linur:[{s:"57 200 ≈ 57 000"},{s:"38 900 ≈ 39 000"}]}, svar:"57 000 − 39 000 = 18 000"},
      {t:"Margföldun", daemi:"Í rútu eru 48 sæti. Um það bil hve margir komast í 21 rútu?", m:{teg:"jofnur", linur:[{s:"48 ≈ 50"},{s:"21 ≈ 20"}]}, svar:"50 · 20 = 1 000"}
    ]},
    villur:[
      {t:"Námundað tvisvar", samhengi:"Námundaðu 3,46 að næstu heilu tölu.", rangt:["3,46 ≈ 3,5 ≈ 4"], rett:["3,46 ≈ 3"],
       x:"Skoðaðu aðeins tölustafinn strax á eftir sætinu sem þú námundar að. Á eftir einingunum kemur 4, svo að námundað er niður."}
    ]
  },
  samlagning: {
    titill:"Samlagning og frádráttur",
    inngangur:"Skrifaðu tölurnar hvora undir aðra þannig að sömu sætin standist á. Reiknaðu svo hvern dálk fyrir sig og byrjaðu á einingunum.",
    aefa:[{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"4 738 + 2 596 og 5 264 − 2 738", lidir:[
      {t:"Einingarnar fyrst", x:"8 + 6 = 14 einingar. Skrifaðu 4 í einingasætið og geymdu 1 tug.",
       m:{teg:"lodrett", a:"4738", b:"2596", adgerd:"+", svar:"7334", geymt:{1:"1"}, dalkur:0, syna:1}},
      {t:"Svo tugir, hundruð og þúsundir", x:"1 + 3 + 9 = 13 tugir. Skrifaðu 3 og geymdu 1 hundrað. Haltu svona áfram dálk fyrir dálk.",
       m:{teg:"lodrett", a:"4738", b:"2596", adgerd:"+", svar:"7334", geymt:{1:"1", 2:"1", 3:"1"}}},
      {t:"Frádráttur: tekið til láns", x:"Við getum ekki dregið 8 frá 4. Þá tökum við 1 tug til láns og skiptum honum í 10 einingar. Nú er dæmið 14 − 8 = 6.",
       m:{teg:"lodrett", a:"5264", b:"2738", adgerd:"−", svar:"2526", geymt:{0:"10"}, lan:[1], dalkur:0, syna:1}},
      {t:"Aftur tekið til láns", x:"5 − 3 = 2 tugir. Við getum ekki dregið 7 hundruð frá 2 hundruðum. Þá tökum við 1 þúsund til láns og skiptum því í 10 hundruð.",
       m:{teg:"lodrett", a:"5264", b:"2738", adgerd:"−", svar:"2526", geymt:{0:"10", 2:"10"}, lan:[1,3]}}
    ]},
    auka:{titill:"Tugabrot", daemi:"12,6 + 4,85 og 9,4 − 3,15", nytt:true, merki:"Ný dæmi", x:"Komma á að vera undir kommu. Bættu við núlli þannig að aukastafirnir verði jafn margir. Þá sérðu vel hvað á að leggja saman eða draga frá.",
      m:[{teg:"lodrett", a:"12,60", b:"4,85", adgerd:"+", svar:"17,45", geymt:{2:"1"}, vidbot:[1,0]},
         {teg:"lodrett", a:"9,40", b:"3,15", adgerd:"−", svar:"6,25", geymt:{0:"10"}, lan:[1], vidbot:[1,0]}]},
    leidir:{daemi:"3 000 − 1 850", nytt:true, x:"Svarið er alltaf 1 150.", lidir:[
      {t:"Draga frá í hlutum", x:"Leystu 1 850 upp í 1 000 + 800 + 50.", m:{teg:"jofnur", linur:[{s:"3 000 − 1 000 = 2 000"},{s:"2 000 − 800 = 1 200"},{s:"1 200 − 50 = [1 150]"}]}, svar:"1 150"},
      {t:"Telja upp á talnalínu", x:"Farðu frá 1 850 upp í 2 000 og svo upp í 3 000.", m:{teg:"talnalina", fra:1800, til:3000, bil:50, merkiHvert:200, merki:[1850,2000,3000], stokk:[{fra:1850,til:2000,t:"150"},{fra:2000,til:3000,t:"1 000"}], w:440}, svar:"150 + 1 000 = 1 150"},
      {t:"Bæta sömu tölu við báðar", x:"Leggðu 50 við báðar tölurnar. Þá breytist mismunurinn ekki.", m:{teg:"jofnur", linur:[{s:"3 050 − 1 900 = [1 150]"}]}, svar:"1 150"}
    ], nidur:"Það þarf ekki alltaf að setja dæmin upp. Stundum er fljótlegra að reikna í huganum."},
    villur:[
      {t:"Komma ekki undir kommu", samhengi:"12,6 + 4,85", rangt:["12,6 + 4,85 = 6,11"], rett:["12,60 + 4,85 = 17,45"],
       x:"Hér voru öftustu tölustafirnir settir hvor undir annan. Það er komman sem á að standast á."},
      {t:"Alltaf dregið frá stærri tölustafnum", samhengi:"52 − 38", rangt:["5 − 3 = 2 og 8 − 2 = 6","52 − 38 = 26"], rett:["12 − 8 = 4 og 4 − 3 = 1","52 − 38 = 14"],
       x:"Það á að draga 8 frá 2, ekki öfugt. Þess vegna þarf að taka 1 tug til láns."}
    ]
  },
  margftugir: {
    titill:"Margföldun með tveggja stafa tölum",
    inngangur:"Margföldun með stærri tölum verður auðveldari ef þú bútar tölurnar niður í tugi og einingar.",
    aefa:[{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"},{heiti:"Æfingapróf: Margföldun og deiling", slod:"margfoldun-og-deiling.html"}],
    skref:{daemi:"26 · 34", lidir:[
      {t:"Margföldun með 10", x:"Hver tölustafur færist um eitt sæti til vinstri. 26 einingar verða 26 tugir.",
       m:{teg:"jofnur", linur:[{s:"26 · 10 = [260]"}]}},
      {t:"Margföldun með tugum", x:"30 er það sama og 3 · 10. Margfaldaðu fyrst með 3 og svo með 10.",
       m:{teg:"jofnur", jafnt:true, linur:[{s:"20 · 30"},{s:"20 · 3 · 10"},{s:"60 · 10"},{s:"[600]"}]}},
      {t:"Bútaðu tölurnar niður", x:"26 = 20 + 6 og 34 = 30 + 4. Reiknaðu hvern reit fyrir sig.",
       m:{teg:"rudunet", a:[20,6], b:[30,4]}},
      {t:"Leggðu saman", x:"Svarið er summa reitanna fjögurra.",
       m:{teg:"jofnur", linur:[{s:"600 + 180 = 780"},{s:"80 + 24 = 104"},{s:"780 + 104 = [884]"}]}}
    ]},
    auka:{titill:"Margföldun með tugabrotum", daemi:"0,4 · 7 og 0,4 · 0,7", nytt:true, merki:"Ný dæmi", x:"Tíundu hlutar sinnum heil tala verða tíundu hlutar. Tíundu hlutar sinnum tíundu hlutar verða hundraðshlutar.",
      m:[{teg:"jofnur", linur:[{s:"0,4 · 7 = [2,8]", a:"28 tíundu hlutar"},{s:"0,4 · 0,7 = [0,28]", a:"28 hundraðshlutar"}]},{teg:"flatarmal", a:7, b:4}]},
    leidir:{daemi:"26 · 34", x:"Svarið er alltaf 884.", lidir:[
      {t:"Rúðunet", x:"Báðar tölurnar eru bútaðar niður.", m:{teg:"rudunet", a:[20,6], b:[30,4]}, svar:"600 + 180 + 80 + 24 = 884"},
      {t:"Einingar og tugir", x:"Aðeins 34 er bútuð niður í 30 + 4.", m:{teg:"jofnur", linur:[{s:"26 · 4 = 104"},{s:"26 · 30 = 780"},{s:"104 + 780 = [884]"}]}, svar:"884"},
      {t:"Uppsetning eins og í Stiku", x:"Margfaldaðu fyrst með einingunum og síðan með tugunum.", m:{teg:"uppsetning", thattur:"26", sinnum:"34", linur:["104","780"], svar:"884"}, svar:"884"}
    ], nidur:"Allar leiðirnar gefa 884. Tölurnar eru aðeins bútaðar niður á ólíkan hátt."},
    villur:[
      {t:"Tugirnir reiknaðir sem einingar", samhengi:"26 · 34", rangt:["26 · 4 = 104 og 26 · 3 = 78","104 + 78 = 182"], rett:["26 · 4 = 104 og 26 · 30 = 780","104 + 780 = 884"],
       x:"Tölustafurinn 3 í 34 táknar 3 tugi. Þess vegna er margfaldað með 30 en ekki 3."}
    ]
  },
  deilingtugir: {
    titill:"Deiling með tveggja stafa tölum",
    inngangur:"Þegar deilt er með tveggja stafa tölu er gott að námunda fyrst. Þá sérðu um það bil hvert svarið verður.",
    aefa:[{heiti:"Aðferð: Deiling – Stikuaðferð", slod:"deiling-stikuadferd.html"},{heiti:"Aðferð: Deiling – Ausuaðferð", slod:"deiling-ausuadferd.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"100 : 18", lidir:[
      {t:"Námundaðu fyrst", x:"18 er nálægt 20 og 20 kemst 5 sinnum í 100. Svarið er því líklega nálægt 5.",
       m:{teg:"jofnur", linur:[{s:"18 ≈ 20"},{s:"5 · 20 = 100"}]}},
      {t:"Prófaðu", x:"Prófaðu hvort 18 kemst 5 eða 6 sinnum í 100.",
       m:{teg:"jofnur", linur:[{s:"18 · 5 = [90]", a:"passar"},{s:"18 · 6 = 108", a:"of mikið"}]}},
      {t:"Dragðu frá", x:"18 kemst 5 sinnum í 100. Dragðu 90 frá. Þá eru 10 eftir. Það er afgangurinn.",
       m:{teg:"deiling", tala:"100", deilir:18, skref:[5]}},
      {t:"Prófaðu svarið", x:"Margfaldaðu og leggðu afganginn við.",
       m:{teg:"jofnur", linur:[{s:"18 · 5 = 90"},{s:"90 + 10 = [100]"}]}}
    ]},
    auka:{titill:"Tugir og tugabrot", daemi:"240 : 30, 3 200 : 40 og 6 : 0,5", nytt:true, merki:"Ný dæmi", x:"Í deilingardæmi má deila í báðar tölurnar með 10. Það má líka margfalda báðar tölurnar með 10. Svarið breytist ekki.",
      m:{teg:"jofnur", linur:[{s:"240 : 30 = 24 : 3 = [8]"},{s:"3 200 : 40 = 320 : 4 = [80]"},{s:"6 : 0,5 = 60 : 5 = [12]", a:"0,5 kemst 12 sinnum í 6"}]}},
    leidir:{daemi:"868 : 7", nytt:true, x:"Byrjað er á hundruðunum, síðan koma tugirnir og loks einingarnar. Svarið er alltaf 124.", lidir:[
      {t:"Stikuaðferð", x:"Notaðu margföldun sem þú kannt og leggðu tölurnar hægra megin saman.", m:{teg:"deiling", tala:"868", deilir:7, skref:[100,20,4]}, svar:"100 + 20 + 4 = 124"},
      {t:"Ausuaðferð", x:"Deila, margfalda, draga frá, færa niður og endurtaka.", m:{teg:"ausa", tala:868, deilir:7}, svar:"124"},
      {t:"Búta töluna niður", x:"868 = 700 + 140 + 28. Deildu í hvern hluta með 7.", m:{teg:"jofnur", linur:[{s:"700 : 7 = 100"},{s:"140 : 7 = 20"},{s:"28 : 7 = 4"}]}, svar:"100 + 20 + 4 = 124"}
    ], nidur:"Allar leiðirnar gefa 124. Veldu þá leið sem þér finnst best að nota."},
    villur:[
      {t:"Afgangurinn er of stór", samhengi:"100 : 18", rangt:["4 og 28 afgangs"], rett:["5 og 10 afgangs"],
       x:"28 er stærra en 18, svo að 18 kemst einu sinni enn. Afgangurinn verður alltaf að vera minni en talan sem deilt er með."},
      {t:"Aðeins annarri tölunni breytt", samhengi:"240 : 30", rangt:["240 : 3 = 80"], rett:["24 : 3 = 8"],
       x:"Það verður að deila í báðar tölurnar með 10."}
    ]
  },
  negreikningur: {
    titill:"Reikningur með negatífum tölum",
    inngangur:"Á talnalínu förum við til vinstri þegar við drögum frá og til hægri þegar við leggjum við. Þegar negatíf tala er í sviga er best að skrifa dæmið fyrst án sviga.",
    aefa:[{heiti:"Aðferð: Reikningur með negatífum tölum", slod:"reikningur-med-negatifum-tolum.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"4 − 10, −8 + 5, 7 + (−4) og 6 − (−2)", lidir:[
      {t:"Farið niður fyrir 0", x:"Byrjaðu í 4 og farðu 10 til vinstri. Fyrst eru 4 skref að 0 og svo 6 skref í viðbót.",
       m:{teg:"talnalina", fra:-10, til:5, bil:1, merkiHvert:5, merki:[4,-6], stokk:[{fra:4,til:0,t:"4"},{fra:0,til:-6,t:"6"}], titill:"4 − 10 = −6", w:420}},
      {t:"Byrjað í negatífri tölu", x:"Byrjaðu í −8 og farðu 5 til hægri.",
       m:{teg:"talnalina", fra:-10, til:5, bil:1, merkiHvert:5, merki:[-8,-3], stokk:[{fra:-8,til:-3,t:"+5"}], titill:"−8 + 5 = −3", w:420}},
      {t:"Negatíf tala lögð við", x:"Að leggja negatífa tölu við er það sama og að draga samsvarandi pósitífa tölu frá.",
       m:{teg:"jofnur", linur:[{s:"7 [+ (−4)]"},{s:"= 7 [− 4]"},{s:"= 3"}]}},
      {t:"Negatíf tala dregin frá", x:"Að draga negatífa tölu frá er það sama og að leggja samsvarandi pósitífa tölu við.",
       m:{teg:"jofnur", linur:[{s:"6 [− (−2)]"},{s:"= 6 [+ 2]"},{s:"= 8"}]}}
    ]},
    auka:{titill:"Hve mikið hækkar eða lækkar hitinn?", daemi:"Frá −4° til 3° og frá 4° til −5°", nytt:true, merki:"Ný dæmi", x:"Taktu hitann í lokin og dragðu hitann í upphafi frá. Ef svarið er pósitíf tala hækkar hitinn. Ef svarið er negatíf tala lækkar hann.",
      m:[{teg:"hitamaelar", por:[{fra:-4,til:3,t:"frá −4° til 3°"},{fra:4,til:-5,t:"frá 4° til −5°"}]},
         {teg:"jofnur", linur:[{s:"3 − (−4) = 3 + 4 = [7]", a:"Hitinn hækkar um 7°."},{s:"−5 − 4 = [−9]", a:"Hitinn lækkar um 9°."}]}]},
    leidir:{daemi:"Hvers vegna er 6 − (−2) = 8?", merki:"Sama dæmi og í 4. skrefi", lidir:[
      {t:"Skoða mynstur", x:"Þegar talan sem er dregin frá minnkar um 1 stækkar svarið um 1.", m:{teg:"jofnur", linur:[{s:"6 − 2 = 4"},{s:"6 − 1 = 5"},{s:"6 − 0 = 6"},{s:"6 − (−1) = 7"},{s:"6 − (−2) = [8]"}]}, svar:"8"},
      {t:"Mismunur á talnalínu", x:"Frá −2 eru 2 skref að 0 og svo 6 skref að 6.", m:{teg:"talnalina", fra:-5, til:10, bil:1, merkiHvert:5, merki:[-2,6], stokk:[{fra:-2,til:0,t:"2"},{fra:0,til:6,t:"6"}], w:420}, svar:"2 + 6 = 8"},
      {t:"Hitamælir", x:"Frá −2° til 6° hækkar hitinn um 8°.", m:{teg:"hitamaelar", por:[{fra:-2,til:6}]}, svar:"6 − (−2) = 8"}
    ]},
    villur:[
      {t:"Farið í ranga átt", samhengi:"−5 − 3", rangt:["−5 − 3 = −2"], rett:["−5 − 3 = −8"],
       x:"Byrjaðu í −5 og farðu 3 til vinstri. Þá verður talan enn minni."},
      {t:"Aðeins annað mínusmerkið lesið", samhengi:"6 − (−2)", rangt:["6 − 2 = 4"], rett:["6 + 2 = 8"],
       x:"Skrifaðu dæmið fyrst án sviga. Tvö mínusmerki saman verða plús."}
    ]
  },
  svigar: {
    titill:"Svigar í reikningi",
    inngangur:"Með svigum er hægt að skrifa allt orðadæmið sem eitt talnadæmi. Það sem er inni í sviganum er reiknað fyrst.",
    aefa:[{heiti:"Aðferð: Svigar í reikningi", slod:"svigar-i-reikningi.html"},{heiti:"Aðferð: Forgangsröð reikniaðgerða", slod:"forgangsrod.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"Hekla á 900 kr. Hún verslar fyrir 560 kr. og fær 180 kr. í skilagjald fyrir flöskur. Hve mikið á hún eftir af peningunum sínum?", lidir:[
      {t:"Hvað á að reikna saman?", x:"Skilagjaldið er dregið frá því sem hún verslar fyrir. Þess vegna á þetta tvennt að vera saman í sviga.",
       m:{teg:"jofnur", linur:[{s:"[(560 − 180)]"}]}},
      {t:"Skrifaðu allt dæmið", x:"Hekla átti 900 kr. Dragðu svigann frá.",
       m:{teg:"bogar", lidir:["900","−","(560","−","180)"], bogar:[[2,4],[0,"b1"]]}},
      {t:"Reiknaðu fyrst út úr sviganum", x:"560 − 180 = 380. Þetta borgar hún þegar skilagjaldið hefur verið dregið frá.",
       m:{teg:"jofnur", jafnt:true, linur:[{s:"900 − [(560 − 180)]"},{s:"900 − [380]"}]}},
      {t:"Ljúktu við dæmið", x:"Hekla á 520 kr. eftir.",
       m:{teg:"jofnur", linur:[{s:"900 − 380 = [520]"}]}}
    ]},
    auka:{titill:"Svigar með margföldun og deilingu", x:"Notaðu sviga þegar leggja þarf saman eða draga frá áður en margfaldað er eða deilt.",
      m:{teg:"tafla", haus:["Orðadæmi","Talnadæmi"], radir:[["Þrjú börn kaupa hvert sinn ís á 450 kr. og drykk á 250 kr.","3 · (450 + 250) = 3 · 700 = 2 100"],["Þrjú systkini fá 2 400 kr. og 900 kr. og skipta jafnt.","(2 400 + 900) : 3 = 3 300 : 3 = 1 100"]]}},
    leidir:{daemi:"80 − (35 − 15)", nytt:true, x:"Svarið er alltaf 60.", lidir:[
      {t:"Svigann fyrst", x:"Reiknaðu fyrst út úr sviganum.", m:{teg:"jofnur", linur:[{s:"35 − 15 = 20"},{s:"80 − 20 = [60]"}]}, svar:"60"},
      {t:"Án sviga", x:"Ef við drögum 35 frá er dregið 15 of mikið frá. Þess vegna leggjum við 15 við aftur.", m:{teg:"jofnur", linur:[{s:"80 − 35 + 15"},{s:"45 + 15 = [60]"}]}, svar:"60"}
    ], nidur:"Báðar leiðirnar gefa 60. Oftast er einfaldast að reikna fyrst út úr sviganum."},
    villur:[
      {t:"Svigann vantar", samhengi:"Reiknaðu dæmið 75 − (40 + 20).", rangt:["75 − 40 + 20 = 55"], rett:["75 − 60 = 15"],
       x:"Sviginn sýnir að bæði 40 og 20 eru dregin frá."}
    ]
  },
  margirlidir: {
    titill:"Dæmi með mörgum liðum",
    inngangur:"Reiknaðu eitt skref í einu og skráðu milliútreikningana. Bogarnir sýna í hvaða röð er reiknað.",
    aefa:[{heiti:"Aðferð: Forgangsröð reikniaðgerða", slod:"forgangsrod.html"},{heiti:"Aðferð: Svigar í reikningi", slod:"svigar-i-reikningi.html"},{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{titill:"Í hvaða röð er reiknað?", numer:false, lidir:[
      {t:"Svigar fyrst", x:"Reiknaðu fyrst út úr sviganum.",
       m:[{teg:"bogar", lidir:["45","−","(20","−","8)"], bogar:[[2,4],[0,"b1"]]},{teg:"jofnur", linur:[{s:"45 − 12 = [33]"}]}]},
      {t:"Margföldun og deiling á undan", x:"Ef engir svigar eru í dæminu er margfaldað og deilt áður en lagt er saman og dregið frá.",
       m:[{teg:"bogar", lidir:["30","+","6","·","5"], bogar:[[2,4],[0,"b1"]]},{teg:"jofnur", linur:[{s:"30 + 30 = [60]"}]}]},
      {t:"Margfaldað og deilt á tveimur stöðum", x:"Margfaldaðu og deildu fyrst. Dragðu svo frá.",
       m:[{teg:"bogar", lidir:["8","·","9","−","12",":","4"], bogar:[[0,2],[4,6],["b1","b2"]]},{teg:"jofnur", linur:[{s:"72 − 3 = [69]"}]}]},
      {t:"Tveir svigar", x:"Reiknaðu fyrst út úr báðum svigunum.",
       m:[{teg:"bogar", lidir:["(7","+","3)","·","(15","−","9)"], bogar:[[0,2],[4,6],["b1","b2"]]},{teg:"jofnur", linur:[{s:"10 · 6 = [60]"}]}]},
      {t:"Frá vinstri til hægri", x:"Þegar aðeins er eftir að leggja saman og draga frá er reiknað frá vinstri til hægri.",
       m:[{teg:"bogar", lidir:["50","−","20","+","5"], bogar:[[0,2],["b1",4]]},{teg:"jofnur", linur:[{s:"30 + 5 = [35]"}]}]},
      {t:"Lengra dæmi", x:"Svigarnir fyrst, svo deiling og margföldun og síðast frádráttur.",
       m:{teg:"jofnur", jafnt:true, linur:[{s:"800 : [(50 − 30)] − 5 · [(12 − 9)]"},{s:"[800 : 20] − [5 · 3]"},{s:"40 − 15"},{s:"[25]"}]}}
    ]},
    auka:{titill:"Svigi getur breytt svarinu", x:"Sömu tölur og sömu reikniaðgerðir geta gefið ólík svör. Skráðu milliútreikningana líka þegar þú notar vasareikni því að sumir vasareiknar reikna alltaf frá vinstri til hægri.",
      m:{teg:"tafla", haus:["Án sviga","Með sviga"], radir:[["20 − 7 · 2 = 20 − 14 = 6","(20 − 7) · 2 = 13 · 2 = 26"],["60 : 12 + 3 = 5 + 3 = 8","60 : (12 + 3) = 60 : 15 = 4"],["100 − 80 + 20 = 20 + 20 = 40","100 − (80 + 20) = 100 − 100 = 0"]]}},
    villur:[
      {t:"Margföldunin ekki reiknuð fyrst", samhengi:"12 + 5 · 3", rangt:["17 · 3 = 51"], rett:["12 + 15 = 27"],
       x:"Margföldun kemur á undan samlagningu þó að hún standi aftar í dæminu."},
      {t:"Lagt saman á undan", samhengi:"100 − 80 + 20", rangt:["100 − 100 = 0"], rett:["20 + 20 = 40"],
       x:"Hér er enginn svigi. Þá er dregið frá og lagt við í þeirri röð sem tölurnar standa í dæminu."}
    ]
  },
  reiknireglur: {
    titill:"Víxlregla, tengiregla og dreifiregla",
    inngangur:"Reglurnar sýna hvernig má breyta dæmi án þess að svarið breytist. Þær nýtast vel þegar þú reiknar í huganum.",
    aefa:[{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{titill:"Reglurnar", numer:false, lidir:[
      {t:"Víxlregla samlagningar", x:"Það má víxla tölunum þegar lagt er saman. Summan breytist ekki.",
       m:[{teg:"punktar", r:1, d:8, skipt:3, texti:"3 + 5 = 8"},{teg:"punktar", r:1, d:8, skipt:5, snua:true, texti:"5 + 3 = 8"},{teg:"jofnur", linur:[{s:"3 + 28 = [28 + 3] = 31"}]}]},
      {t:"Víxlregla margföldunar", x:"Það má víxla þáttunum þegar margfaldað er. Margfeldið breytist ekki.",
       m:[{teg:"punktar", r:3, d:5, texti:"3 · 5 = 15"},{teg:"punktar", r:5, d:3, texti:"5 · 3 = 15"}]},
      {t:"Tengiregla", x:"Þegar aðeins er lagt saman ræður þú hvaða tölur þú leggur saman fyrst. Sama gildir þegar aðeins er margfaldað.",
       m:{teg:"jofnur", linur:[{s:"(17 + 6) + 4 = 17 + [(6 + 4)] = 27"},{s:"(7 · 5) · 2 = 7 · [(5 · 2)] = 70"}]}},
      {t:"Dreifiregla", x:"Það má margfalda hvorn lið í sviganum fyrir sig og leggja svo saman. Þannig er reiknað í rúðuneti.",
       m:[{teg:"rudunet", a:[10,3], b:[6]},{teg:"jofnur", linur:[{s:"(10 + 3) · 6 = [10 · 6] + [3 · 6] = 78"}]}]}
    ]},
    auka:{titill:"Ekki má víxla tölunum í frádrætti og deilingu", x:"Víxlreglan og tengireglan gilda aðeins um samlagningu og margföldun.",
      m:{teg:"tafla", haus:["Frádráttur","Deiling"], radir:[["8 − 3 = 5","12 : 4 = 3"],["3 − 8 = −5","4 : 12 = {1/3}"]]}},
    leidir:{daemi:"4 · 17 · 25", nytt:true, x:"Svarið er alltaf 1 700.", lidir:[
      {t:"Frá vinstri til hægri", x:"Þetta er rétt en tekur lengri tíma.", m:{teg:"jofnur", linur:[{s:"4 · 17 = 68"},{s:"68 · 25 = [1 700]"}]}, svar:"1 700"},
      {t:"Víxla fyrst", x:"4 · 25 = 100. Þess vegna er gott að víxla og reikna það fyrst.", m:{teg:"jofnur", linur:[{s:"4 · 25 · 17"},{s:"100 · 17 = [1 700]"}]}, svar:"1 700"}
    ], nidur:"Leitaðu að tölum sem verða 10, 100 eða önnur þægileg tala þegar þær eru reiknaðar saman."},
    villur:[
      {t:"Aðeins annar liðurinn margfaldaður", samhengi:"(10 + 3) · 6", rangt:["60 + 3 = 63"], rett:["60 + 18 = 78"],
       x:"Það verður að margfalda báða liðina í sviganum með 6."}
    ]
  },
  toflureiknir: {
    titill:"Formúlur í töflureikni",
    inngangur:"Töflureiknir reiknar fyrir þig ef þú skrifar formúlu í reit. Ef þú breytir tölu í töflunni breytist svarið um leið.",
    aefa:[{heiti:"Æfingapróf: Reikningur", slod:"reikningur.html"}],
    skref:{daemi:"Nemendur halda kökubasar. Hver er hagnaðurinn hvern dag?", lidir:[
      {t:"Finndu heiti reitsins", x:"Reitur fær heiti eftir dálki og röð. Merkti reiturinn er í dálki D og röð 3. Hann heitir D3.",
       m:{teg:"toflureiknir", dalkar:["A","B","C","D"], radir:["Kökubasar",["Dagur","Tekjur","Gjöld","Hagnaður"],["Fimmtud.","6 200","2 500",""],["Föstud.","7 400","3 100",""]], merkt:["D3"]}},
      {t:"Skrifaðu formúlu", x:"Dragðu gjöldin frá tekjunum til að finna hagnaðinn. Formúla byrjar alltaf á jöfnumerki. Notaðu heiti reitanna í stað talnanna.",
       m:{teg:"toflureiknir", dalkar:["A","B","C","D"], radir:["Kökubasar",["Dagur","Tekjur","Gjöld","Hagnaður"],["Fimmtud.","6 200","2 500","=B3−C3"],["Föstud.","7 400","3 100",""]], merkt:["D3"], ljos:["B3","C3"]}},
      {t:"Svarið birtist í reitnum", x:"Töflureiknirinn reiknar 6 200 − 2 500. Formúluna má sjá fyrir ofan reitina.",
       m:{teg:"toflureiknir", dalkar:["A","B","C","D"], radir:["Kökubasar",["Dagur","Tekjur","Gjöld","Hagnaður"],["Fimmtud.","6 200","2 500","3 700"],["Föstud.","7 400","3 100",""]], merkt:["D3"], ljos:["B3","C3"]}},
      {t:"Sama formúla í næstu röð", x:"Í röð 4 er formúlan eins en hún notar reitina í röð 4.",
       m:{teg:"toflureiknir", dalkar:["A","B","C","D"], radir:["Kökubasar",["Dagur","Tekjur","Gjöld","Hagnaður"],["Fimmtud.","6 200","2 500","3 700"],["Föstud.","7 400","3 100","=B4−C4"]], merkt:["D4"], ljos:["B4","C4"]}}
    ]},
    auka:{titill:"Merki í töflureikni", x:"Töflureiknirinn notar önnur merki en við fyrir margföldun og deilingu.",
      m:{teg:"tafla", haus:["Reikniaðgerð","Svona skrifum við","Í töflureikni"], radir:[["Samlagning","6 + 2","=A1+B1"],["Frádráttur","6 − 2","=A1−B1"],["Margföldun","6 · 2","=A1*B1"],["Deiling","6 : 2","=A1/B1"]]}},
    leidir:{daemi:"Tekjurnar eru í reitunum B3, B4 og B5. Hverjar eru tekjurnar samtals?", nytt:true, lidir:[
      {t:"Leggja reitina saman", x:"Hentar vel þegar reitirnir eru fáir.", m:{teg:"toflureiknir", dalkar:["A","B"], fyrsta:3, radir:[["Fimmtud.","6 200"],["Föstud.","7 400"],["Laugard.","5 900"],["Samtals","=B3+B4+B5"]], merkt:["B6"], ljos:["B3","B4","B5"]}, svar:"19 500 kr."},
      {t:"Nota SUM", x:"SUM leggur saman alla reitina frá B3 til B5. Hentar vel þegar reitirnir eru margir.", m:{teg:"toflureiknir", dalkar:["A","B"], fyrsta:3, radir:[["Fimmtud.","6 200"],["Föstud.","7 400"],["Laugard.","5 900"],["Samtals","=SUM(B3:B5)"]], merkt:["B6"], ljos:["B3","B4","B5"]}, svar:"19 500 kr."}
    ]},
    villur:[
      {t:"Jöfnumerkið vantar", rangt:["B3−C3"], rett:["=B3−C3"],
       x:"Án jöfnumerkis heldur töflureiknirinn að þú sért að skrifa texta. Þá birtist ekkert svar."}
    ]
  },
  /* ---------- 8. kafli: Mynstur og algebra ---------- */
  flutningar: {
    titill:"Flutningar",
    inngangur:"Hliðrun, speglun og snúningur eru flutningar. Við flutning fæst eins mynd. Stærð hennar og lögun breytast ekki.",
    aefa:[{heiti:"Aðferð: Flutningar í hnitakerfi", slod:"flutningar.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{titill:"Þrenns konar flutningar", numer:false, lidir:[
      {t:"Hliðrun", x:"Allir punktar myndarinnar færast í sömu átt og jafn langt. Myndin snýr eins og áður.",
       m:{teg:"hnitakerfi", asar:false, x:[0,10], y:[0,5], sk:30, myndir:[{pts:[[1,1],[3,1],[3,2],[2,2],[2,4],[1,4]]},{pts:[[6,1],[8,1],[8,2],[7,2],[7,4],[6,4]], ny:true}], strik:[{fra:[2,4], til:[7,4], or:true}]}},
      {t:"Speglun", x:"Myndin er spegluð um spegilás. Þá fæst spegilmynd sem snýr öfugt.",
       m:{teg:"hnitakerfi", asar:false, x:[0,10], y:[0,5], sk:30, spegill:[[5,0],[5,5]], spegillT:{p:[5.2,0.5]}, myndir:[{pts:[[1,1],[3,1],[3,2],[2,2],[2,4],[1,4]]},{pts:[[9,1],[7,1],[7,2],[8,2],[8,4],[9,4]], ny:true}], strik:[{fra:[2,4], til:[8,4]}]}},
      {t:"Snúningur", x:"Myndinni er snúið ákveðinn fjölda gráða um snúningspunkt. Hér er henni snúið 90°.",
       m:{teg:"hnitakerfi", asar:false, x:[0,10], y:[0,5], sk:30, myndir:[{pts:[[5,1],[7,1],[7,2],[6,2],[6,4],[5,4]]},{pts:[[5,1],[5,3],[4,3],[4,2],[2,2],[2,1]], ny:true}], snun:[{um:[5,1], fra:[6,4], horn:90, t:"90°", dx:-8, dy:-2}]}},
      {t:"Eins myndir", x:"Tvær myndir eru eins ef þær hafa sama form og sömu stærð. Þær þekja hvor aðra fullkomlega þegar önnur er lögð ofan á hina.",
       m:[{teg:"hnitakerfi", asar:false, x:[0,7], y:[0,5], sk:24, myndir:[{pts:[[1,1],[3,1],[3,2],[2,2],[2,4],[1,4]]},{pts:[[6,4],[4,4],[4,3],[5,3],[5,1],[6,1]], ny:true}], texti:"eins myndir"},
          {teg:"hnitakerfi", asar:false, x:[0,8], y:[0,5], sk:24, myndir:[{pts:[[1,1],[2,1],[2,1.5],[1.5,1.5],[1.5,2.5],[1,2.5]]},{pts:[[4,1],[6,1],[6,2],[5,2],[5,4],[4,4]], lit:"#E3D7F3"}], texti:"ekki eins myndir"}]}
    ]},
    auka:{titill:"Hvaða flutningur er þetta?", x:"Skoðaðu hvernig nýja myndin snýr miðað við upphaflegu myndina.",
      m:{teg:"tafla", haus:["Nýja myndin","Flutningur"], radir:[["Hún snýr eins og áður.","Hliðrun"],["Hún er eins og spegilmynd.","Speglun"],["Henni hefur verið snúið um punkt.","Snúningur"]]}},
    leidir:{heiti:"Mynstur með flutningum", x:"Þegar sami flutningurinn er endurtekinn aftur og aftur verður til mynstur.", numer:false, lidir:[
      {t:"Mynstur með hliðrun", m:{teg:"hnitakerfi", asar:false, x:[0,13], y:[0,5], sk:22, myndir:[{pts:[[1,1],[3,1],[3,2],[2,2],[2,4],[1,4]]},{pts:[[4,1],[6,1],[6,2],[5,2],[5,4],[4,4]], ny:true},{pts:[[7,1],[9,1],[9,2],[8,2],[8,4],[7,4]], ny:true},{pts:[[10,1],[12,1],[12,2],[11,2],[11,4],[10,4]], ny:true}]}, svar:"Þrír reitir til hægri í hvert sinn"},
      {t:"Mynstur með speglun", m:{teg:"hnitakerfi", asar:false, x:[0,12], y:[0,5], sk:22, myndir:[{pts:[[1,1],[3,1],[3,2],[2,2],[2,4],[1,4]]},{pts:[[5,1],[3,1],[3,2],[4,2],[4,4],[5,4]], ny:true},{pts:[[7,1],[9,1],[9,2],[8,2],[8,4],[7,4]], ny:true},{pts:[[11,1],[9,1],[9,2],[10,2],[10,4],[11,4]], ny:true}], strik:[{fra:[3,0], til:[3,5]},{fra:[6,0], til:[6,5]},{fra:[9,0], til:[9,5]}]}, svar:"Nýr spegilás í hvert sinn"},
      {t:"Mynstur með snúningi", m:{teg:"hnitakerfi", asar:false, x:[0,8], y:[0,8], sk:20, myndir:[{pts:[[4,4],[6,4],[6,5],[5,5],[5,7],[4,7]]},{pts:[[4,4],[4,6],[3,6],[3,5],[1,5],[1,4]], ny:true},{pts:[[4,4],[2,4],[2,3],[3,3],[3,1],[4,1]], ny:true},{pts:[[4,4],[4,2],[5,2],[5,3],[7,3],[7,4]], ny:true}], punktar:[{p:[4,4]}]}, svar:"90° í hvert sinn"}
    ]}
  },
  hnitakerfi: {
    titill:"Hnitakerfi",
    inngangur:"Í hnitakerfi eru tvær talnalínur sem kallast x-ás og y-ás. Með tveimur tölum, hnitunum, getum við sagt nákvæmlega hvar punktur er.",
    aefa:[{heiti:"Aðferð: Flutningar í hnitakerfi", slod:"flutningar.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Hver eru hnit punktsins A?", lidir:[
      {t:"Byrjaðu í upphafspunktinum", x:"Þar skerast ásarnir. Hnit upphafspunktsins eru (0, 0).",
       m:{teg:"hnitakerfi", x:[-1,6], y:[-1,5], sk:28, punktar:[{p:[0,0], t:"(0, 0)", dx:30, dy:-13},{p:[4,3], t:"A", lit:"var(--ink)"}]}},
      {t:"Lestu fyrst af x-ásnum", x:"Frá upphafspunktinum eru 4 reitir til hægri. Fyrri talan er 4.",
       m:{teg:"hnitakerfi", x:[-1,6], y:[-1,5], sk:28, leid:[{fra:[0,0], til:[4,0]}], punktar:[{p:[4,3], t:"A", lit:"var(--ink)"}]}},
      {t:"Lestu svo af y-ásnum", x:"Þaðan eru 3 reitir upp að A. Seinni talan er 3.",
       m:{teg:"hnitakerfi", x:[-1,6], y:[-1,5], sk:28, leid:[{fra:[0,0], til:[4,3]}], punktar:[{p:[4,3], t:"A", lit:"var(--ink)"}]}},
      {t:"Skrifaðu hnitin", x:"x-hnitið er alltaf á undan y-hnitinu.",
       m:{teg:"jofnur", linur:[{s:"A [(4, 3)]"}]}}
    ]},
    auka:{titill:"Negatífar tölur á ásunum", x:"Vinstra megin við y-ásinn er x-hnitið negatíf tala. Fyrir neðan x-ásinn er y-hnitið negatíf tala.",
      m:[{teg:"hnitakerfi", x:[-5,5], y:[-4,4], sk:26, punktar:[{p:[-4,2], t:"B"},{p:[-3,-2], t:"C"},{p:[2,-3], t:"D"}]},
         {teg:"tafla", haus:["Punktur","Frá upphafspunktinum","Hnit"], radir:[["B","4 til vinstri og 2 upp","(−4, 2)"],["C","3 til vinstri og 2 niður","(−3, −2)"],["D","2 til hægri og 3 niður","(2, −3)"]]}]},
    villur:[
      {t:"Hnitunum víxlað", samhengi:"A er 4 til hægri og 3 upp.", rangt:["A (3, 4)"], rett:["A (4, 3)"],
       x:"Lestu alltaf fyrst af x-ásnum og svo af y-ásnum."}
    ]
  },
  hlidrun: {
    titill:"Hliðrun",
    inngangur:"Þegar mynd er hliðrað færist hver punktur í henni í sömu átt og jafn langt. Þá fæst eins mynd á nýjum stað.",
    aefa:[{heiti:"Aðferð: Flutningar í hnitakerfi", slod:"flutningar.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Hliðraðu þríhyrningnum ABC sjö reiti til hægri og sex reiti niður.", lidir:[
      {t:"Færðu einn hornpunkt", x:"Byrjaðu í A. Teldu sjö reiti til hægri og sex reiti niður. Þar er A¹. Það er lesið „A merkt“.",
       m:{teg:"hnitakerfi", x:[-5,6], y:[-6,5], sk:25, myndir:[{pts:[[-4,1],[-2,2],[-3,4]], nofn:["A","B","C"]}], leid:[{fra:[-4,1], til:[3,-5], undir:true, vid:[0.3,0.62]}], punktar:[{p:[3,-5], t:"A¹"}]}},
      {t:"Færðu hina hornpunktana eins", x:"B og C færast líka sjö reiti til hægri og sex reiti niður.",
       m:{teg:"hnitakerfi", x:[-5,6], y:[-6,5], sk:25, myndir:[{pts:[[-4,1],[-2,2],[-3,4]], nofn:["A","B","C"]}], strik:[{fra:[-4,1], til:[3,-5], or:true},{fra:[-2,2], til:[5,-4], or:true},{fra:[-3,4], til:[4,-2], or:true}], punktar:[{p:[3,-5], t:"A¹", dx:-15, dy:8},{p:[5,-4], t:"B¹", dx:14, dy:8},{p:[4,-2], t:"C¹"}]}},
      {t:"Tengdu punktana saman", x:"Þá er nýja myndin tilbúin. Hún heitir A¹B¹C¹ og er eins og upphaflega myndin.",
       m:{teg:"hnitakerfi", x:[-5,6], y:[-6,5], sk:25, myndir:[{pts:[[-4,1],[-2,2],[-3,4]], nofn:["A","B","C"]},{pts:[[3,-5],[5,-4],[4,-2]], nofn:["A","B","C"], ny:true}]}},
      {t:"Berðu saman hnitin", x:"Öll x-hnitin hækka um 7 og öll y-hnitin lækka um 6.",
       m:{teg:"tafla", haus:["Mynd ABC","Mynd A¹B¹C¹"], radir:[["A (−4, 1)","A¹ (3, −5)"],["B (−2, 2)","B¹ (5, −4)"],["C (−3, 4)","C¹ (4, −2)"]]}}
    ]},
    auka:{titill:"Lárétt, lóðrétt og á ská", x:"Við lárétta hliðrun færist myndin samsíða x-ásnum. Við lóðrétta hliðrun færist hún samsíða y-ásnum. Við hliðrun á ská færist hún bæði samsíða x-ásnum og y-ásnum.",
      m:[{teg:"hnitakerfi", x:[-4,4], y:[-3,4], sk:22, myndir:[{pts:[[-3,1],[-1,1],[-1,3]]},{pts:[[1,1],[3,1],[3,3]], ny:true}], leid:[{fra:[-3,1], til:[1,1], vid:[0.87,0.5]}], texti:"lárétt hliðrun"},
         {teg:"hnitakerfi", x:[-4,4], y:[-3,4], sk:22, myndir:[{pts:[[-3,1],[-1,1],[-1,3]]},{pts:[[-3,-3],[-1,-3],[-1,-1]], ny:true}], leid:[{fra:[-3,1], til:[-3,-3], vinstri:true, vid:[0.5,0.74]}], texti:"lóðrétt hliðrun"},
         {teg:"hnitakerfi", x:[-4,4], y:[-3,4], sk:22, myndir:[{pts:[[-3,1],[-1,1],[-1,3]]},{pts:[[1,-3],[3,-3],[3,-1]], ny:true}], leid:[{fra:[-3,1], til:[1,-3], vid:[0.87,0.74], vinstri:true}], texti:"hliðrun á ská"}]},
    leidir:{daemi:"Hvernig er myndinni ABCD hliðrað í myndina A¹B¹C¹D¹?", nytt:true, lidir:[
      {t:"Telja reiti", x:"Veldu einn hornpunkt, t.d. A. Teldu reitina að A¹.",
       m:{teg:"hnitakerfi", x:[-6,5], y:[-5,5], sk:22, myndir:[{pts:[[-5,-4],[-2,-4],[-2,-2],[-4,-2]], nofn:["A","B","C","D"]},{pts:[[1,1],[4,1],[4,3],[2,3]], nofn:["A","B","C","D"], ny:true}], leid:[{fra:[-5,-4], til:[1,1], vid:[0.68,0.4]}]}, svar:"Sex reiti til hægri og fimm reiti upp"},
      {t:"Bera saman hnit", x:"Skoðaðu hve mikið hnit eins hornpunkts breytast. Hér er A í (−5, −4) og A¹ í (1, 1).",
       m:{teg:"jofnur", linur:[{s:"1 − (−5) = [6]", a:"x-hnitið hækkar um 6"},{s:"1 − (−4) = [5]", a:"y-hnitið hækkar um 5"}]}, svar:"Sex reiti til hægri og fimm reiti upp"}
    ], nidur:"Það er sama hvaða hornpunktur er valinn. Þeir færast allir jafn langt."},
    villur:[
      {t:"Talið á milli myndanna", samhengi:"Hve marga reiti hefur myndinni verið hliðrað?", rangt:["Tvo reiti til hægri"], rett:["Fimm reiti til hægri"],
       m:{teg:"hnitakerfi", asar:false, x:[0,10], y:[0,4], sk:24, myndir:[{pts:[[1,1],[4,1],[4,2],[1,3]]},{pts:[[6,1],[9,1],[9,2],[6,3]], ny:true}], leid:[{fra:[1,1], til:[6,1], undir:true}], punktar:[{p:[1,1]},{p:[6,1]}]},
       x:"Teldu frá hornpunkti að sama hornpunkti á nýju myndinni, ekki bilið á milli myndanna."}
    ]
  },
  speglun: {
    titill:"Speglun og samhverfa",
    inngangur:"Við speglun fær hver punktur spegilmynd hinum megin við spegilásinn. Punkturinn og spegilmynd hans eru í sömu fjarlægð frá spegilásnum.",
    aefa:[{heiti:"Aðferð: Flutningar í hnitakerfi", slod:"flutningar.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Speglaðu þríhyrninginn ABC um y-ásinn.", lidir:[
      {t:"Finndu spegilásinn", x:"Hér er y-ásinn spegilás.",
       m:{teg:"hnitakerfi", x:[-6,6], y:[-1,6], sk:26, spegill:"y", myndir:[{pts:[[-5,2],[-2,3],[-3,5]], nofn:["A","B","C"]}]}},
      {t:"Teldu reitina að spegilásnum", x:"Frá A að spegilásnum eru 5 reitir.",
       m:{teg:"hnitakerfi", x:[-6,6], y:[-1,6], sk:26, spegill:"y", myndir:[{pts:[[-5,2],[-2,3],[-3,5]], nofn:["A","B","C"]}], strik:[{fra:[-5,2], til:[0,2], t:"5", dy:13}]}},
      {t:"Teldu jafn marga reiti hinum megin", x:"Frá spegilásnum að A¹ eru líka 5 reitir. A¹ er beint á móti A.",
       m:{teg:"hnitakerfi", x:[-6,6], y:[-1,6], sk:26, spegill:"y", myndir:[{pts:[[-5,2],[-2,3],[-3,5]], nofn:["A","B","C"]}], strik:[{fra:[-5,2], til:[0,2], t:"5", dy:13},{fra:[0,2], til:[5,2], t:"5", dy:13}], punktar:[{p:[5,2], t:"A¹"}]}},
      {t:"Gerðu eins við hina hornpunktana", x:"Finndu B¹ og C¹ og tengdu punktana saman. Þá er spegilmyndin tilbúin.",
       m:{teg:"hnitakerfi", x:[-6,6], y:[-1,6], sk:26, spegill:"y", myndir:[{pts:[[-5,2],[-2,3],[-3,5]], nofn:["A","B","C"]},{pts:[[5,2],[2,3],[3,5]], nofn:["A","B","C"], ny:true}]}}
    ]},
    auka:{titill:"Hvað verður um hnitin?", x:"Við speglun um y-ásinn skiptir x-hnitið um formerki en y-hnitið breytist ekki. Við speglun um x-ásinn skiptir y-hnitið um formerki en x-hnitið breytist ekki.",
      m:[{teg:"tafla", haus:["Punktur","Speglun um y-ásinn","Speglun um x-ásinn"], radir:[["A (−5, 2)","A¹ (5, 2)","A¹ (−5, −2)"],["B (−2, 3)","B¹ (2, 3)","B¹ (−2, −3)"],["C (−3, 5)","C¹ (3, 5)","C¹ (−3, −5)"]]},
         {teg:"hnitakerfi", x:[-6,2], y:[-6,6], sk:19, spegill:"x", myndir:[{pts:[[-5,2],[-2,3],[-3,5]], nofn:["A","B","C"]},{pts:[[-5,-2],[-2,-3],[-3,-5]], nofn:["A","B","C"], ny:true}], texti:"speglun um x-ásinn"}]},
    leidir:{heiti:"Samhverfa", x:"Mynd er samhverf um spegilás ef spegilmyndin lendir nákvæmlega ofan á myndinni sjálfri. Samhverfa er eiginleiki myndar en speglun er nokkuð sem við gerum við mynd.", numer:false, lidir:[
      {t:"Jafnarma þríhyrningur", m:{teg:"flatarmynd", pts:[[0,0],[4,0],[2,3.6]], strik:[{a:[2,-0.6], b:[2,4.2], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"}], padX:14, padY:8, max:[130,110]}, svar:"1 spegilás"},
      {t:"Jafnhliða þríhyrningur", m:{teg:"flatarmynd", pts:[[0,0],[4,0],[2,3.464]], strik:[{a:[2,-0.6], b:[2,4.06], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"},{a:[-0.52,-0.3], b:[3.52,2.03], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"},{a:[4.52,-0.3], b:[0.48,2.03], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"}], padX:14, padY:8, max:[140,110]}, svar:"3 spegilásar"},
      {t:"Rétthyrningur", m:{teg:"flatarmynd", pts:[[0,0],[5,0],[5,3],[0,3]], strik:[{a:[2.5,-0.6], b:[2.5,3.6], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"},{a:[-0.6,1.5], b:[5.6,1.5], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"}], padX:14, padY:8, max:[150,110]}, svar:"2 spegilásar"},
      {t:"Ferningur", m:{teg:"flatarmynd", pts:[[0,0],[3,0],[3,3],[0,3]], strik:[{a:[1.5,-0.6], b:[1.5,3.6], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"},{a:[-0.6,1.5], b:[3.6,1.5], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"},{a:[-0.5,-0.5], b:[3.5,3.5], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"},{a:[-0.5,3.5], b:[3.5,-0.5], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"}], padX:14, padY:8, max:[130,110]}, svar:"4 spegilásar"},
      {t:"Tígull", m:{teg:"flatarmynd", pts:[[2.6,0],[5.2,1.8],[2.6,3.6],[0,1.8]], strik:[{a:[2.6,-0.5], b:[2.6,4.1], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"},{a:[-0.5,1.8], b:[5.7,1.8], stil:"stroke:var(--acc);stroke-width:2.6;stroke-dasharray:7 5"}], padX:14, padY:8, max:[150,110]}, svar:"2 spegilásar"},
      {t:"Samsíðungur", m:{teg:"flatarmynd", pts:[[0,0],[4,0],[5.4,3],[1.4,3]], padX:14, padY:16, max:[150,94]}, svar:"Enginn spegilás"}
    ]},
    villur:[
      {t:"Speglað um rangan ás", samhengi:"Speglaðu punktinn A (−5, 2) um y-ásinn.", rangt:["A¹ (−5, −2)"], rett:["A¹ (5, 2)"],
       x:"A¹ á að vera hinum megin við y-ásinn. Punkturinn (−5, −2) er spegilmynd A um x-ásinn."}
    ]
  },
  snuningur: {
    titill:"Snúningur",
    inngangur:"Við snúning er hverjum punkti myndarinnar snúið ákveðinn fjölda gráða um snúningspunkt. Myndin verður eins eftir snúninginn.",
    aefa:[{heiti:"Aðferð: Flutningar í hnitakerfi", slod:"flutningar.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Snúðu þríhyrningnum ABC 180° um upphafspunktinn (0, 0).", lidir:[
      {t:"Finndu snúningspunktinn", x:"Hér er upphafspunkturinn (0, 0) snúningspunktur. Hann er kyrr en myndin snýst um hann.",
       m:{teg:"hnitakerfi", x:[-6,6], y:[-6,6], sk:22, myndir:[{pts:[[3,2],[5,4],[2,5]], nofn:["A","B","C"]}], punktar:[{p:[0,0], r:6}]}},
      {t:"Snúðu einum hornpunkti", x:"180° er hálfur hringur. Frá snúningspunktinum að A eru 3 reitir til hægri og 2 upp. Að A¹ eru þá 3 reitir til vinstri og 2 niður.",
       m:{teg:"hnitakerfi", x:[-6,6], y:[-6,6], sk:22, myndir:[{pts:[[3,2],[5,4],[2,5]], nofn:["A","B","C"]}], strik:[{fra:[3,2], til:[-3,-2], heilt:true}], snun:[{fra:[3,2], horn:180, t:"180°", vid:0.5, dx:-10, dy:-2}], punktar:[{p:[-3,-2], t:"A¹", dx:-2, dy:16}]}},
      {t:"Gerðu eins við hina hornpunktana", x:"Frá snúningspunktinum að B eru 5 reitir til hægri og 4 upp. Að B¹ eru þá 5 reitir til vinstri og 4 niður. Finndu C¹ á sama hátt og tengdu punktana saman.",
       m:{teg:"hnitakerfi", x:[-6,6], y:[-6,6], sk:22, myndir:[{pts:[[3,2],[5,4],[2,5]], nofn:["A","B","C"]},{pts:[[-3,-2],[-5,-4],[-2,-5]], nofn:["A","B","C"], ny:true}], punktar:[{p:[0,0], r:6}]}},
      {t:"Berðu saman hnitin", x:"Við 180° snúning um upphafspunktinn skipta bæði hnitin um formerki.",
       m:{teg:"tafla", haus:["Mynd ABC","Mynd A¹B¹C¹"], radir:[["A (3, 2)","A¹ (−3, −2)"],["B (5, 4)","B¹ (−5, −4)"],["C (2, 5)","C¹ (−2, −5)"]]}}
    ]},
    auka:{titill:"Fjórðungur úr hring", daemi:"Snúðu þríhyrningnum ABC 90° rangsælis um upphafspunktinn.", nytt:true, x:"90° er fjórðungur úr hring. Rangsælis er í öfuga átt við vísana á klukku. Teldu reitina frá snúningspunktinum. Það sem var til hægri fer upp og það sem var upp fer til vinstri.",
      m:[{teg:"hnitakerfi", x:[-6,6], y:[-1,6], sk:24, myndir:[{pts:[[3,2],[5,4],[2,5]], nofn:["A","B","C"]},{pts:[[-2,3],[-4,5],[-5,2]], nofn:["A","B","C"], ny:true}], snun:[{fra:[3,2], horn:90, t:"90°", vid:0.5, dx:6}]},
         {teg:"tafla", haus:["Punktur","Frá snúningspunktinum","Eftir snúninginn"], radir:[["A","3 til hægri og 2 upp","3 upp og 2 til vinstri"],["B","5 til hægri og 4 upp","5 upp og 4 til vinstri"],["C","2 til hægri og 5 upp","2 upp og 5 til vinstri"]]}]},
    leidir:{heiti:"Snúningshorn í mynstri", x:"Heill hringur er 360°. Snúningshornið þarf að ganga upp í 360 til að myndirnar passi í hringinn.", numer:false, lidir:[
      {t:"Fjórar myndir", m:{teg:"rosetta", n:4, r:66}, svar:"360° : 4 = 90°"},
      {t:"Sex myndir", m:{teg:"rosetta", n:6, r:66}, svar:"360° : 6 = 60°"},
      {t:"Átta myndir", m:{teg:"rosetta", n:8, r:66}, svar:"360° : 8 = 45°"}
    ]}
  },
  myndtolur: {
    titill:"Myndtölur",
    inngangur:"Myndirnar stækka í ákveðnu mynstri. Ef þú finnur mynstrið geturðu búið til reiknireglu.",
    aefa:[{heiti:"Aðferð: Reiknireglur og formúlur", slod:"reiknireglur-og-formulur.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Hve margir reitir verða í mynd 20?", lidir:[
      {t:"Skoðaðu hvað bætist við", x:"Í miðjunni er alltaf 1 reitur. Í hverri mynd bætast 4 reitir við, einn á hvern arm.",
       m:{teg:"myndarod", mynstur:"plus", merkja:"nf", sk:20}},
      {t:"Búðu til töflu", x:"Skráðu myndnúmerið og fjölda reita.",
       m:{teg:"tafla", haus:["Mynd","Fjöldi reita"], radir:[["1","5"],["2","9"],["3","13"],["4","17"]]}},
      {t:"Finndu reikniregluna", x:"Margfaldaðu myndnúmerið með 4 og bættu 1 við. Bókstafurinn _n_ táknar hvaða myndnúmer sem er.",
       m:{teg:"tafla", haus:["Mynd","Reikniregla"], radir:[["1","4 · 1 + 1 = 5"],["2","4 · 2 + 1 = 9"],["3","4 · 3 + 1 = 13"],["_n_","4 · _n_ + 1"]], hl:3}},
      {t:"Notaðu reikniregluna", x:"Settu 20 í staðinn fyrir _n_.",
       m:{teg:"jofnur", linur:[{s:"4 · [20] + 1"},{s:"80 + 1 = [81]", a:"Í mynd 20 er 81 reitur."}]}}
    ]},
    auka:{titill:"Ferningstölur", x:"1, 4, 9, 16 og 25 eru fyrstu fimm ferningstölurnar. Reitirnir mynda alltaf ferning. Þú finnur ferningstölu með því að margfalda myndnúmerið með sjálfu sér.",
      m:[{teg:"myndarod", mynstur:"ferningur", nr:[1,2,3,4], sk:20},
         {teg:"jofnur", linur:[{s:"5 · 5 = [25]", a:"ferningstala nr. 5"},{s:"10 · 10 = [100]", a:"ferningstala nr. 10"},{s:"[_n_ · _n_]", a:"reikniregla"}]}]},
    leidir:{daemi:"Hve margar eldspýtur þarf í mynd 10?", nytt:true, x:"Svarið er alltaf 31 eldspýta.", lidir:[
      {t:"Byrja á einni eldspýtu", x:"Fyrst er 1 eldspýta. Svo þarf 3 eldspýtur í hvern ferning.", m:[{teg:"myndarod", mynstur:"eldferningar", merkja:"f", sk:32, bil:26},{teg:"jofnur", linur:[{s:"1 + 3 · 10 = [31]"}]}], svar:"31 eldspýta"},
      {t:"Byrja á fyrsta ferningnum", x:"Í fyrsta ferninginn þarf 4 eldspýtur. Svo þarf 3 í hvern af hinum níu.", m:{teg:"jofnur", linur:[{s:"4 + 3 · 9"},{s:"4 + 27 = [31]"}]}, svar:"31 eldspýta"},
      {t:"Tafla", x:"Bættu alltaf 3 við þar til þú kemur að mynd 10.", m:{teg:"tafla", haus:["Mynd","Eldspýtur"], radir:[["1","4"],["2","7"],["3","10"],["…","…"],["9","28"],["10","31"]], hl:5}, svar:"31 eldspýta"}
    ], nidur:"Reiknireglan fyrir eldspýturnar er 3 · _n_ + 1. Það er fljótlegast að nota hana þegar myndnúmerið er hátt."}
  },
  talnamynstur: {
    titill:"Reikniregla fyrir talnarunu",
    inngangur:"Í talnarunu halda tölurnar áfram í ákveðnu mynstri. Með reiknireglu finnur þú hvaða tölu sem er í rununni. _n_ er tölunúmerið og _T_ er talan.",
    aefa:[{heiti:"Aðferð: Reiknireglur og formúlur", slod:"reiknireglur-og-formulur.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Búðu til reiknireglu fyrir talnarununa 7 – 11 – 15 – 19 – …", lidir:[
      {t:"Hvað bætist við?", x:"Talan hækkar um 4 í hverju skrefi.",
       m:{teg:"runa", tolur:["7","11","15","19"], merki:["+4","+4","+4"], bw:60}},
      {t:"Margfaldaðu tölunúmerið", x:"Talan hækkar um 4. Þess vegna byrjar reiknireglan á 4 · _n_.",
       m:{teg:"tafla", haus:["Tölunr. (_n_)","4 · _n_","Tala (_T_)"], radir:[["1","4","7"],["2","8","11"],["3","12","15"],["4","16","19"]]}},
      {t:"Berðu saman við töluna", x:"Talan er alltaf 3 stærri en 4 · _n_. Þess vegna þarf að bæta 3 við.",
       m:{teg:"jofnur", linur:[{s:"4 + 3 = 7"},{s:"8 + 3 = 11"},{s:"_T_ = [4 · _n_ + 3]", a:"reikniregla"}]}},
      {t:"Notaðu reikniregluna", x:"Hvaða tala er númer 100? Settu 100 í staðinn fyrir _n_.",
       m:{teg:"jofnur", linur:[{s:"_T_ = 4 · [100] + 3"},{s:"_T_ = [403]"}]}}
    ]},
    auka:{titill:"Með orðum og með bókstöfum", x:"Það má skrifa reiknireglu með orðum eða með tölum og bókstöfum.",
      m:{teg:"tafla", haus:["Með orðum","Með tölum og bókstöfum"], radir:[["Margfalda tölunúmerið með 5 og bæta 1 við.","_T_ = 5 · _n_ + 1"],["Margfalda tölunúmerið með 6 og draga 2 frá.","_T_ = 6 · _n_ − 2"],["Margfalda tölunúmerið með sjálfu sér.","_T_ = _n_ · _n_"]]}},
    leidir:{daemi:"Hvaða tala er númer 50 í talnarununni 1 – 6 – 11 – 16 – …?", nytt:true, lidir:[
      {t:"Búa til reiknireglu", x:"Talan hækkar um 5 í hverju skrefi. Fyrsta talan er 1 en 5 · 1 = 5. Þess vegna þarf að draga 4 frá.", m:{teg:"jofnur", linur:[{s:"_T_ = 5 · _n_ − 4"},{s:"_T_ = 5 · 50 − 4"},{s:"_T_ = 250 − 4 = [246]"}]}, svar:"246"},
      {t:"Telja skrefin", x:"Frá fyrstu tölunni að tölu númer 50 eru 49 skref. Í hverju skrefi bætast 5 við.", m:{teg:"jofnur", linur:[{s:"49 · 5 = 245"},{s:"1 + 245 = [246]"}]}, svar:"246"}
    ], nidur:"Báðar leiðirnar gefa 246."},
    villur:[
      {t:"Aðeins horft á það sem bætist við", samhengi:"7 – 11 – 15 – 19 – …", rangt:["_T_ = _n_ + 4"], rett:["_T_ = 4 · _n_ + 3"],
       x:"Prófaðu regluna á fyrstu tölunni. Þá fæst 1 + 4 = 5 en fyrsta talan er 7. Rétta reglan gefur 4 · 1 + 3 = 7."}
    ]
  },
  formulur: {
    titill:"Að reikna með formúlu",
    inngangur:"Formúla er reikniregla skrifuð með tölum og bókstöfum. Þegar þú veist hvaða tölu bókstafurinn táknar geturðu reiknað.",
    aefa:[{heiti:"Aðferð: Reiknireglur og formúlur", slod:"reiknireglur-og-formulur.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Notaðu formúluna _T_ = 6 · _n_ − 4. Hvaða tala verður _T_ ef _n_ = 8?", lidir:[
      {t:"Skrifaðu formúluna", x:"Skrifaðu hana eins og hún er.",
       m:{teg:"jofnur", linur:[{s:"_T_ = 6 · _n_ − 4"}]}},
      {t:"Settu töluna í staðinn fyrir n", x:"Hér á 8 að koma í staðinn fyrir _n_.",
       m:{teg:"jofnur", linur:[{s:"_T_ = 6 · [8] − 4"}]}},
      {t:"Margfaldaðu fyrst", x:"Margföldun kemur á undan frádrætti. 6 · 8 = 48.",
       m:{teg:"jofnur", linur:[{s:"_T_ = [48] − 4"}]}},
      {t:"Ljúktu við dæmið", x:"Dragðu 4 frá 48.",
       m:{teg:"jofnur", linur:[{s:"_T_ = [44]"}]}}
    ]},
    auka:{titill:"Formúla er eins og vél", x:"Tala fer inn, vélin reiknar og ný tala kemur út. Vélin gerir alltaf það sama við tölurnar sem fara inn.",
      m:[{teg:"vel", gildi:["8","48","44"], adgerdir:["· 6","− 4"], inn:"_n_", ut:"_T_"},{teg:"vel", gildi:["10","60","56"], adgerdir:["· 6","− 4"], inn:"_n_", ut:"_T_"}]},
    leidir:{heiti:"Hvað gerir vélmennið við tölurnar?", x:"Finndu eina formúlu sem passar við allar tölurnar í töflunni.", numer:false, lidir:[
      {t:"Margfaldar", x:"Það margfaldar töluna sem fer inn með 7, t.d. 3 · 7 = 21.", m:{teg:"velmenni", radir:[["3","21"],["5","35"],["10","70"],["_n_","7 · _n_"]], merkt:3}, svar:"_T_ = 7 · _n_"},
      {t:"Deilir", x:"Það deilir í töluna sem fer inn með 4, t.d. 20 : 4 = 5.", m:{teg:"velmenni", radir:[["20","5"],["36","9"],["80","20"],["_n_","_n_ : 4"]], merkt:3}, svar:"_T_ = _n_ : 4"},
      {t:"Margfaldar og bætir við", x:"Þegar talan sem fer inn hækkar um 1 hækkar talan sem kemur út um 5. Þess vegna er margfaldað með 5. Svo er 1 bætt við.", m:{teg:"velmenni", radir:[["2","11"],["3","16"],["10","51"],["_n_","5 · _n_ + 1"]], merkt:3}, svar:"_T_ = 5 · _n_ + 1"}
    ]},
    villur:[
      {t:"Dregið frá of snemma", samhengi:"_T_ = 6 · 8 − 4", rangt:["6 · 4 = 24"], rett:["48 − 4 = 44"],
       x:"Hér er enginn svigi. Þá er margfaldað fyrst."}
    ]
  },
  daglegtlif: {
    titill:"Formúlur í daglegu lífi",
    inngangur:"Formúla getur sýnt hvernig ein stærð fer eftir annarri, t.d. hvernig launin fara eftir því hve marga klukkutíma þú vinnur.",
    aefa:[{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"},{heiti:"Aðferð: Reiknireglur og formúlur", slod:"reiknireglur-og-formulur.html"}],
    skref:{daemi:"Birta passar barn og fær 900 kr. á klukkutímann. Búðu til formúlu sem sýnir hve mikið hún vinnur sér inn.", lidir:[
      {t:"Hvað getur breyst?", x:"Tímafjöldinn getur breyst. Við köllum hann _n_. Launin fara eftir tímafjöldanum. Við köllum þau _L_.",
       m:{teg:"tafla", haus:["Fjöldi tíma (_n_)","Laun (_L_)"], radir:[["1","900 kr."],["2","1 800 kr."],["3","2 700 kr."]]}},
      {t:"Skrifaðu regluna með orðum", x:"Launin finnast með því að margfalda tímafjöldann með 900 kr.",
       m:{teg:"jofnur", linur:[{s:"Laun = fjöldi tíma · 900 kr."}]}},
      {t:"Skrifaðu formúluna", x:"Notaðu bókstafi í staðinn fyrir orðin.",
       m:{teg:"jofnur", linur:[{s:"_L_ = [_n_ · 900]"}]}},
      {t:"Notaðu formúluna", x:"Hve mikið vinnur Birta sér inn á 6 klukkutímum? Settu 6 í staðinn fyrir _n_.",
       m:{teg:"jofnur", linur:[{s:"_L_ = 6 · 900 = [5 400]", a:"Hún fær 5 400 kr."}]}}
    ]},
    auka:{titill:"Flatarmál með bókstöfum", daemi:"Búðu til formúlu fyrir flatarmál grasflatarinnar.", nytt:true, x:"Flatarmál alls garðsins er _l_ · _b_. Tjörnin er ferningur og hver hlið hennar er _a_. Dragðu flatarmál tjarnarinnar frá flatarmáli garðsins.",
      m:[{teg:"flatarmynd", pts:[[0,0],[8,0],[8,5],[0,5]], fylla:"#CFE8B5", svaedi:[{pts:[[5,1.5],[7,1.5],[7,3.5],[5,3.5]], lit:"#BFE3F5", utlina:true, texti:"tjörn", s:15}], hlidar:{0:"_l_", 3:"_b_"}, punktar:[{p:[6,1.5], t:"_a_", dy:13},{p:[5,2.5], t:"_a_", dx:-11},{p:[2.4,2.5], t:"grasflöt"}], max:[260,160]},
         {teg:"jofnur", linur:[{s:"_F_ = _l_ · _b_ − _a_ · _a_"}]}]},
    leidir:{heiti:"Fleiri formúlur", x:"Veldu bókstaf sem minnir á það sem hann táknar.", numer:false, lidir:[
      {t:"Tvöfalt meira", daemi:"Ari leggur fyrir tvöfalt meira en Eva.", x:"_A_ er það sem Ari leggur fyrir og _E_ er það sem Eva leggur fyrir. Ef Eva leggur fyrir 350 kr. leggur Ari fyrir 2 · 350 = 700 kr.", svar:"_A_ = 2 · _E_"},
      {t:"Fjórum árum yngri", daemi:"Bára er 4 árum yngri en Kári.", x:"_B_ er aldur Báru og _K_ er aldur Kára. Ef Kári er 13 ára er Bára 13 − 4 = 9 ára.", svar:"_B_ = _K_ − 4"},
      {t:"Leiga á hjóli", daemi:"Það kostar 1 500 kr. á dag að leigja hjól. Hjálmur kostar 500 kr. í eitt skipti.", x:"_V_ er verðið og _n_ er fjöldi daga. Verðið fyrir 3 daga er 1 500 · 3 + 500 = 5 000 kr.", svar:"_V_ = 1 500 · _n_ + 500"}
    ]},
    villur:[
      {t:"Stærðunum víxlað", samhengi:"Ari leggur fyrir tvöfalt meira en Eva.", rangt:["_E_ = 2 · _A_"], rett:["_A_ = 2 · _E_"],
       x:"Ari leggur meira fyrir en Eva. Þess vegna er það sem Eva leggur fyrir margfaldað með 2."}
    ]
  },
  vog: {
    titill:"Jöfnur á vog",
    inngangur:"Í jöfnu er alltaf jafn mikið báðum megin við jöfnumerkið, eins og á vog í jafnvægi. _x_ táknar ákveðna tölu.",
    aefa:[{heiti:"Aðferð: Jöfnur á vog", slod:"jofnur-a-vog.html"},{heiti:"Aðferð: Hvaða tölu táknar x?", slod:"hvada-tolu-taknar-x.html"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Hvaða tölu táknar _x_? 5_x_ = 36 + 2_x_", lidir:[
      {t:"Skoðaðu báðar hliðarnar", x:"Vinstra megin eru fimm _x_. Hægra megin eru 36 g og tvö _x_. Öll _x_-in eru jafn þung.",
       m:{teg:"vog", v:["x","x","x","x","x"], h:["36 g","x","x"], texti:"5_x_ = 36 + 2_x_"}},
      {t:"Taktu jafn mikið burt hvorum megin", x:"Taktu tvö _x_ burt hvorum megin. Þá er áfram jafn mikið báðum megin.",
       m:{teg:"vog", v:["x","x","x","x","x"], h:["36 g","x","x"], burt:{v:[3,4], h:[1,2]}, texti:"3_x_ = 36"}},
      {t:"Finndu eitt x", x:"Þrjú _x_ vega 36 g. Deildu með 3 til að finna hvað eitt _x_ vegur.",
       m:{teg:"jofnur", linur:[{s:"3_x_ = 36"},{s:"_x_ = 36 : 3"},{s:"_x_ = [12]"}]}},
      {t:"Prófaðu svarið", x:"Settu 12 í staðinn fyrir _x_. Það á að vera jafn mikið báðum megin.",
       m:{teg:"tafla", haus:["Vinstra megin","Hægra megin"], radir:[["5 · 12 = 60","36 + 2 · 12 = 60"]]}}
    ]},
    auka:{titill:"Að margfalda með x", x:"Ef tala er skrifuð fyrir framan _x_ án reiknimerkis sýnir hún hve mörg _x_-in eru. Það má skrifa fjögur _x_ á þrjá vegu.",
      m:{teg:"tafla", haus:["Samlagning","Margföldun","Án reiknimerkis"], radir:[["_x_ + _x_ + _x_ + _x_","4 · _x_","4_x_"]]}},
    leidir:{daemi:"Hvaða tölu táknar _x_? 4_x_ + 5 = _x_ + 26", nytt:true, x:"Svarið er alltaf 7.", lidir:[
      {t:"Taka fyrst x burt", x:"Taktu eitt _x_ burt hvorum megin og síðan 5.", m:{teg:"jofnur", linur:[{s:"4_x_ + 5 = _x_ + 26"},{s:"3_x_ + 5 = 26"},{s:"3_x_ = 21"},{s:"_x_ = [7]"}]}, svar:"_x_ = 7"},
      {t:"Taka fyrst töluna burt", x:"Taktu 5 burt hvorum megin og síðan eitt _x_.", m:{teg:"jofnur", linur:[{s:"4_x_ + 5 = _x_ + 26"},{s:"4_x_ = _x_ + 21"},{s:"3_x_ = 21"},{s:"_x_ = [7]"}]}, svar:"_x_ = 7"},
      {t:"Prófa sig áfram", x:"Settu tölur í staðinn fyrir _x_ þangað til báðar hliðarnar verða jafnar.", m:{teg:"tafla", haus:["_x_","4_x_ + 5","_x_ + 26"], radir:[["5","25","31"],["6","29","32"],["7","33","33"]], hl:2}, svar:"_x_ = 7"}
    ], nidur:"Það skiptir ekki máli hvort þú tekur _x_ eða tölu burt fyrst. Það verður alltaf að taka jafn mikið burt hvorum megin."},
    villur:[
      {t:"Aðeins tekið burt öðrum megin", samhengi:"5_x_ = 36 + 2_x_", rangt:["5_x_ = 36"], rett:["3_x_ = 36"],
       x:"Ef þú tekur tvö _x_ burt hægra megin verður þú líka að taka tvö _x_ burt vinstra megin."},
      {t:"4x lesið sem tveggja stafa tala", samhengi:"4_x_ ef _x_ = 5", rangt:["45"], rett:["4 · 5 = 20"],
       x:"4_x_ merkir 4 · _x_."}
    ]
  },
  ordadaemi: {
    titill:"Orðadæmi með x",
    inngangur:"Töluna sem við ætlum að finna getum við kallað _x_. Þá er hægt að skrifa orðadæmið sem jöfnu.",
    aefa:[{heiti:"Aðferð: Jöfnur á vog", slod:"jofnur-a-vog.html?efni=ordadaemi"},{heiti:"Æfingapróf: Mynstur og algebra", slod:"mynstur-og-algebra.html"}],
    skref:{daemi:"Nína kaupir 4 epli og brauð sem kostar 380 kr. Samtals borgar hún 740 kr. Hvað kostar eitt epli?", lidir:[
      {t:"Hvað á að finna?", x:"Við ætlum að finna hvað eitt epli kostar. Við köllum það _x_.",
       m:{teg:"strimill", n:5, litad:4, lit:"gul", innan:["_x_","_x_","_x_","_x_","380"], sviga:[{fra:0, til:5, t:"740 kr."}], breidd:380}},
      {t:"Búðu til dæmi með x", x:"Fjögur epli kosta 4 · _x_. Bættu við því sem brauðið kostar. Það eru samtals 740 kr.",
       m:{teg:"jofnur", linur:[{s:"4 · _x_ + 380 = 740"}]}},
      {t:"Reiknaðu dæmið", x:"Taktu 380 burt hvorum megin. Deildu svo með 4.",
       m:{teg:"jofnur", linur:[{s:"4 · _x_ = 360"},{s:"_x_ = 360 : 4"},{s:"_x_ = [90]"}]}},
      {t:"Svaraðu spurningunni", x:"Eitt epli kostar 90 kr. Prófaðu svarið með því að reikna dæmið.",
       m:{teg:"jofnur", jafnt:true, linur:[{s:"4 · 90 + 380"},{s:"360 + 380"},{s:"[740]"}]}}
    ]},
    auka:{titill:"Frá orðum til x", x:"Þú átt _x_ krónur. Svona má skrifa hve mikið aðrir eiga.",
      m:{teg:"tafla", haus:["Hve mikið?","Með _x_"], radir:[["50 kr. meira en þú","_x_ + 50"],["50 kr. minna en þú","_x_ − 50"],["tvöfalt meira en þú","2 · _x_"],["þrisvar sinnum meira en þú","3 · _x_"]]}},
    leidir:{daemi:"Ísak og Una eiga samtals 45 bækur. Una á tvöfalt fleiri bækur en Ísak. Hve margar bækur á Ísak?", nytt:true, lidir:[
      {t:"Gera skissu", x:"Ísak á einn hluta og Una á tvo jafn stóra hluta. Samtals eru það þrír hlutar.", m:{teg:"strimill", n:3, litad:1, lit:"gul", innan:["_x_","_x_","_x_"], sviga:[{fra:0, til:3, t:"45 bækur"},{fra:0, til:1, t:"Ísak", nidri:true},{fra:1, til:3, t:"Una", nidri:true}], breidd:300}, svar:"45 : 3 = 15"},
      {t:"Búa til dæmi með x", x:"Ísak á _x_ bækur og Una á 2_x_ bækur.", m:{teg:"jofnur", linur:[{s:"_x_ + 2_x_ = 45"},{s:"3_x_ = 45"},{s:"_x_ = 45 : 3 = [15]"}]}, svar:"15 bækur"},
      {t:"Prófa sig áfram", x:"Veldu tölu fyrir Ísak, tvöfaldaðu hana fyrir Unu og leggðu saman.", m:{teg:"tafla", haus:["Ísak","Una","Samtals"], radir:[["10","20","30"],["14","28","42"],["15","30","45"]], hl:2}, svar:"15 bækur"}
    ], nidur:"Allar leiðirnar gefa 15 bækur."},
    villur:[
      {t:"x er ekki alltaf svarið", samhengi:"Hve margar bækur á Una?", rangt:["_x_ = 15 og Una á 15 bækur."], rett:["Una á 2 · 15 = 30 bækur."],
       x:"Lestu spurninguna aftur þegar þú hefur fundið _x_."}
    ]
  }
};
