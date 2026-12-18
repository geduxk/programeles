# gx tema („Modernus (gx)“)

Visada naujausias temos failas: **[elements.css](elements.css)**

Tiesioginė nuoroda failui parsisiųsti (Jonui):
https://raw.githubusercontent.com/geduxk/programeles/main/gx-tema/elements.css

Serveryje failas keliauja į `files/elements/gx/elements.css` (jonis). Pirma eilutė `/* @tema: Modernus (gx) */` – pagal ją konstruktorius rodo temos pavadinimą.

## Kaip naudojame

1. Naują elementą pirma išbandome vieno kliento schemos CSS (laikinai).
2. Kai pasakau „šitą darom elementu“ – jis perkeliamas į šį failą ir įrašomas žemiau į pakeitimų sąrašą.
3. Jonas parsisiunčia failą iš nuorodos aukščiau ir įkelia į serverį. Įkėlus, laikinas CSS iš klientų schemų išimamas.

## Jono atsakymai (2026-12-15)

- Temos CSS kraunamas **prieš** schemos `scheme_css`, todėl schema gali temą pataisyti. Taisyklės schemoje turi prasidėti `#sc-main .el-gx-…`, kitaip temos taisyklės stipresnės.
- Prie `elements.css?v=` automatiškai pridedamas failo pakeitimo laikas, todėl įkėlus naują failą naršyklės jį pasiima iškart.
- `scheme_css` riba dabar 256 KB.
- Paslėpta schema atsidaro konstruktoriuje ir per `?scheme=ID`.
- `el-temp` grynos spalvos: įrašyti MID1 arba MID2 (kitaip spalva tarpinė).
- Daviklio užrašas telefone pataisytas 11-27.

## Pakeitimai

### v3.4 (2026-12-16) – siųsti Jonui
- `el-gx-dev` – telefono įrenginio kortelė (text, temp, output): ikona apskritime, pavadinimas, būsena žodžiais, didelė temperatūra, papildoma eilutė. Ikonos kaip `el-gx-heat` / `el-gx-dhw` / `el-gx-fire`: papildoma klasė `el-gx-dv-fire` (ugnelė), `-boil` (kitas katilas – ta pati temos ugnelė), `-hp` (namukas – šilumos siurblys), `-dhw` (lašelis – boileris), `-sun` (saulė), `-light` (lemputė), `-pump` (siurblys). Aktyvus – oranžinis pulsuojantis apskritimas (saulė, lemputė – geltona).
  - Šablonas: `<b class=n>Pavadinimas</b><i class=qM[floor({O00}/2)-2*floor({O00}/4)] data-y=Šildo data-n=Stovi></i><b class=v>{T00}°<i class=t-M[min(99,{T00})]></i></b><small>Papildoma eilutė</small>`
  - Keli būsenos žodžiai: `<i class=s-M[skaičius] data-s0=… data-s1=… … data-s4=…>` (1–4 – aktyvi).
  - Dalis, rodoma tik kai sąlyga 1: `<span class=r-M[sąlyga]>…</span>`.
  - Įspėjimo trikampis ant ikonos: `<i class=a-M[sąlyga]></i>`.
- `el-gx-note el-gx-warn` – įspėjimas su linijiniu trikampiu vietoj taško.
- `el-gx-fan` sukasi ir pagal šabloną: `<i class=qM[…]></i>` (pvz. kai aktyvus bet kuris iš kelių išėjimų).
- `el-gx-floor el-gx-nopipe` – grindų šildymas be gyvatėlių: kai nešildo – nesimato, kai šildo – šiltas atspalvis ir kylantys burbuliukai.
- `el-gx-ph` – telefono dydžiai (356 pločio) orams `el-gx-weather`, kontūrams `el-gx-loop`, antraštei `el-gx-h`.
- Naudojama: gx.term.lt (telefono schema, ventiliatorius, saulės įspėjimas), kol kas per schemos CSS „laikinai v3.4“.

### v3.3.1 (2026-12-15) – įkelta į jonis (Jonas)
- Šablonuose `t-M[{T00}]` → `t-M[min(99,{T00})]`: nuo 100° spalva virsdavo mėlyna arba žalia. Savo schemose daviklių, kurie gali viršyti 100° (dūmai), šablone rašyti `t-M[min(99,{Txx})]`.

### v3.3 (2026-12-15)
- `el-gx-status` – būsena žodžiais (text). Žodžiai yra CSS faile, šablone užtenka vienos eilutės:
  - židinys / katilas: `<small>Židinys</small><i class=coo-{Coo}></i>` → Nekūrenama, Užkuriama, Dega, Ilsisi, Pakurstoma;
  - bet kuris išėjimas: `<small>Siurblys</small><i class=qM[floor({O00}/2)-2*floor({O00}/4)]></i>` → Stovi / Dirba;
  - savi žodžiai: `<i class=q… data-y="Šildomos" data-n="Stovi"></i>`.
- `el-gx-fan` – lauko bloko ventiliatorius (pump, output): pilkas stovi, įjungus žalias ir sukasi.
- `el-gx-lvl` – plona juosta (color-gauge); papildomos klasės `el-gx-tilt` (pakreipta, ant saulės kolektoriaus), `el-gx-up` / `el-gx-dn` (dvipusė: iš tinklo / į tinklą).
- `el-gx-zone` – kambario plotas nusidažo pagal skirtumą nuo užduotos (mėlyna – šalta, žalia – kaip užduota, geltona – per šilta): `<i style=--d:M[{T00}-{Fl1_Fz}]></i>`.
- `el-gx-towel` – pridėtos kylančios šilumos „žiežirbos“, kaip radiatoriams.
- Naudojama: vitkir.term.lt (`el-gx-status`, kol kas per schemos CSS). `el-gx-fan`, `el-gx-lvl`, `el-gx-zone` – dar neišbandyti tikroje schemoje.

### v3.2 (2026-12-07) – įkelta su v3.3
- `el-gx-laddomat` – ladomatas (žalvarinis blokas su siurbliu).
- `el-gx-valve2` – 2 eigų vožtuvas (output, valve-2way).
- `el-gx-label` – įrenginio pavadinimas (maža plokštelė).
- `el-gx-tank` – talpos lygis (color-gauge, permatomas ant talpos piešinio).
- `el-gx-seg` – sujungtų mygtukų grupė (režimai, +5° 0° −3°); įjungtas mygtukas šablone `<b class=on>` nusidažo.
- `el-gx-tile` – rodiklio plytelė su juostele (`<small>Pavadinimas</small><b>reikšmė</b><i class=t-..>`).
- `el-gx-col` – stulpelio kortelė (eilutės: pavadinimas kairėje, reikšmė dešinėje).
- `el-gx-note` – pranešimas: aktyvus geltonas mirksintis (`<span class=a>`), neaktyvus pilkas (`<span class=n>`), pagal `<i class=q1>`.
- Kampų klasės grupėms (antra klasė): `el-gx-r-l`, `-r`, `-t`, `-b`, `-tl`, `-tr`, `-bl`, `-br`, `-0`.
- `el-gx-towel` – kopėtėlinis gyvatukas (output): pilkas, įjungus nusidažo oranžiškai su švytėjimu.
- `el-gx-note` neaktyvus rodo `<span class=n>` tekstą (pilka plokštelė), aktyvus – `<span class=a>`.
- Naudojama: liepu.term.lt, vitkir.term.lt (kol kas per schemos CSS).

### v3.1 (2026-12-05) – įkelta serveryje
- `@tpl` numatytieji šablonai (užpildomi tempiant elementą iš bibliotekos).
- Temperatūrų spalvų skalė (mėlyna < 16°, žalia 16–29,9°, oranžinė 30–44,9°, raudona ≥ 45°).
- Bibliotekos peržiūra konstruktoriuje (`#sc-repository`).
