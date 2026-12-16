# Claude: kaip dirbti su term.lt (FireENGINE „Protingi namai“)

Pirmiausia perskaityk `README.md` (standartas). Čia – techninės pastabos, kad nereikėtų jų atrasti iš naujo.

## Pagrindinė taisyklė
- Naudoti esamus temos elementus ir ikonas (žr. README 0 skyrių). Naujus kurti tik pagal tų pačių elementų taisykles. Neaišku – paklausti prieš darant.
- Spp (saulės siurblys): >0 – dirba (taip rodo ir platforma), 101 – dirba pilnu (kai daviklis T20 neveikia).

## Prisijungimas
- Visi subdomenai – tas pats prisijungimas. Naudotojas jungiasi **pats, ranka** vidinėje naršyklėje.
  Jei prisijungimas įvedamas per kortelę, Claude programa toje svetainėje blokuoja scenarijus (iki programos perkrovimo).
- Slaptažodžio niekada neprašyti pokalbyje.

## Neliesti be aiškaus prašymo
- `/configurator/` – valdiklio programavimas: tik žiūrėti.
- Kontroleriai, j.therm nustatymai, ryšio nustatymai, procedūros – tik jei naudotojas aiškiai prašo.
- Trynimas (schemos, grafikai, elementai, DB įrašai) – tik gavus aiškų sutikimą.
- Prieš rizikingą išsaugojimą parodyti peržiūrą.

## Elementai (puslapyje `admin.php?e=0&mid=20:admin-schemes-constructor`)
- `CMS.request('smart-home.getElementData|saveElement|saveElementCoord|createElement|deleteElement', {...}, cb)`.
- `saveElement`: `{id,type,title,ctrl_param,tpl,context_tpl,dim,style,class,graph_id,data:{procedure,…argumentai}}`. Be `data` procedūra dingsta. `temp` tipui `data` dar `minTemp,mid1Temp,mid2Temp,maxTemp,alarmTempG,alarmTempL` – perrašyti tuos pačius.
- Visi schemos elementai: `admin.php?e=0&mid=20:admin-schemes-constructor&scheme=N&export=1` (JSON).
- `createElement {scheme_id,type,class,x,y}` → `id`.
- MooTools puslapyje gadina `JSON.stringify` – naudoti `iframe.contentWindow.JSON` arba sujungti tekstą ranka.

## Schemos (`admin.php?e=0&mid=20:admin-schemes&page=0&nid=N`)
- Forma: `scheme_name, scheme_background, scheme_timeout, hidden, pos, bg_color, bg_width, bg_height, scheme_css, data, edit=Išsaugoti`. Siunčiant per `FormData` – `delete('scheme_backgroundupload')`.
- Prieš keičiant `scheme_css` – kopija į `localStorage['bk_css_<id>_<data>']` ir patikrinti, kad nuo jos nepasikeitė.
- Nauja: `&act=create` su `create=Išsaugoti`. Trynimas: `…&page=0&nid=&delete=ID` (taip pat grafikams).
- `scheme_css` riba 256 KB.

## Grafikai (`admin.php?e=0&mid=20:admin-graphs&page=0&nid=N`)
- Laukai kiekvienam parametrui: `X_enabled, X_color, X_type2, X_height, X_multiplier, X_pos, X_descr`. Saugoti `save=Išsaugoti`.
- Pavadinimai ant linijų – iš Parametrų pavadinimų (`admin-param&page=0&nid=1`, laukai `X_name`, `X_notes`, `save`).

## Duomenys
- DB peržiūra: `admin.php?e=0&mid=20:admin-db-view&page=N`, 200 eilučių puslapyje. Pirmas stulpelis – data.
- Valdiklio suvestinė: `admin.php?e=0&mid=20:admin-jtherm&id=1&mode=summary`. Lentelės eilutės „KODAS | aprašas | reikšmė“.
- DAC vertės 0–10; DAC2 ir DAC3 invertuoti (dalis į talpą = (10−DAC2)×10 %).
- Valdiklio būsenos: Coo 0 Nekūrenama, 1 Užkuriama, 2 Dega, 3 Ilsisi, 4 Pakurstoma.

## Fonas
- SVG piešiamas Python'u, verčiamas į PNG 2720×1760 naršyklėje ir įkeliamas per schemos formą; schemos CSS padidinti `?v=N`.

## Kur kas laikoma
- Tema: `gx-tema/` (šioje saugykloje), viešas Jono puslapis „gx tema v3 – temos aplankas Jonui“ (claude.ai artefaktas).
- Langų stilius: `term-standartas/langai.css`.
- PWA pasiūlymas Jonui: `term-pwa/`.
- Klientų sąrašas – **ne GitHub** (viešas), o privati claude.ai programėlė „term.lt klientai“.
