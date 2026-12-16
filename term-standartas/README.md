# term.lt subdomenų standartas

Vienas kurpalis visiems mūsų darytiems subdomenams (gx, romas, algimantas, liepu, vitkir, ev ir nauji).
Tikslas: kai randam klaidą ar darom patobulinimą, žinom, **kur** jis gyvena ir kaip jį pritaikyti visiems vienodai.

Šį failą skaito ir žmogus, ir Claude. Claude: prieš dirbdamas su bet kuriuo term.lt subdomenu, perskaityk šį failą ir `CLAUDE.md`.

---

## 0. Pagrindinė taisyklė

- Pirmiausia naudojame tai, kas jau yra temoje: tos pačios ikonos, spalvos, apskritimai, būsenų žodžiai (pvz. šilumos siurblys – namukas, boileris – lašelis, katilas – ugnelė, aktyvus – oranžinis pulsuojantis apskritimas).
- Ko temoje nėra – kuriame pagal tas pačias taisykles kaip esami elementai, kad atrodytų kaip vienos šeimos.
- Jei neaišku, ką naudoti – **pirma klausiame**, tik tada darome.

## 1. Trys stiliaus sluoksniai

| Sluoksnis | Kur | Kas ten | Kas keičia |
|---|---|---|---|
| **Tema** | `gx-tema/elements.css` → Jonas įkelia į `jonis…/files/elements/gx/elements.css` | Visi `el-gx-…` elementai, bendri visiems | Tik per GitHub + Jonas |
| **Schemos CSS** (`scheme_css`) | Kiekvienos schemos nustatymuose | Fonas, langų stilius, šios schemos smulkmenos | Mes, kiekvienoje schemoje |
| **Elemento šablonas** | Elemento laukai (tipas, klasė, šablonas, parametras, procedūra) | Duomenys ir struktūra, ne išvaizda | Mes, konstruktoriuje |

Taisyklės:
- **Elemento išvaizda – tik temoje.** Schemos CSS temos elementų nekopijuoja. Naujas elementas pirma bandomas vienoje schemoje (blokas `/* laikinai: … */`), kai jis tinka – perkeliamas į temą, temos versija pakeliama, Jonas įkelia, laikinas blokas iš schemų **ištrinamas**.
- Temos selektoriai: `:is(#sc-main,#sc-repository) .el-gx-…` arba `#sc-main .el-gx-…`. Bazinių klasių (`el-temp`, `el-button` …) tema neliečia.
- Schemos CSS kraunamas **po** tema, tad gali ją pataisyti, bet taisyklė turi prasidėti `#sc-main .el-gx-…`.
- Tema tik CSS, jokio JS. `?v=` prie temos failo Jonas prideda automatiškai.

## 2. Schemos CSS – blokai su žymėmis

Kiekvienas schemos CSS gabalas turi pradžios ir pabaigos žymę, kad jį būtų galima rasti ir pakeisti visuose subdomenuose vienodai:

```
/* fonas 2x raiškos: rodomas 1360x880 */ … (vienas blokas, be pabaigos)
/* Langai kaip algimanto */ … /* Langai pabaiga */
/* <subdomenas> telefonas: … */ …
/* laikinai: … */ …   ← turi išnykti po temos atnaujinimo
```

- **Langai** (kontūro, kalendoriaus, PID, atminties) – visada kopija iš `langai.css` šiame aplanke. Pakeitus `langai.css`, atnaujinti visose schemose (pakeisti tarp žymių).
- Fono keitimas: `#sc-main>div[style*="<failas>"]{… background-image:url(/files/<failas>.png?v=N)!important}`, `N` didinti po kiekvieno įkėlimo.

## 3. Schemos sandara

**Katilinė (kompiuteris)** – 1360×880, fonas PNG 2720×1760 (2× raiška).
- Viršuje: pavadinimas `el-gx-title`, „Duomenys atnaujinti“, orų kortelė `el-gx-weather` (kairėje).
- Būsena žodžiais `el-gx-status` (Židinys / Talpa / Grindys …) – po orais.
- Davikliai: `el-gx-temp-mini` (mažas su žyme) prie talpų/boilerio, `el-gx-tile` plytelės parametrų eilėms.
- Kontūrai: `el-gx-loop` kortelės stulpeliu dešinėje, procedūra `1.JTHERM.loopCombinedChange`, **`graph_id` = 0** (kitaip atidaro grafiką vietoj lango).
- PID: `el-gx-col` stulpelis (Paduodama / Užduota / Atidarymas / Korekcijos) + `el-gx-seg` mygtukai +5° / 0° / −3° + „Keisti užduotį“ (`pidDefaultTempChange`).
- Paspaudus daviklį – atsidaro Katilinės grafikas (`graph_id` = Katilinė).

**Telefonas** – 380 pločio, aukštis pagal turinį. Visi elementai 356 pločio, x = 12, tarpas 8 px. Schemos CSS – tik fonas ir langai, dydžiai ateina iš temos (`el-gx-ph`).

Eilė visada ta pati (ko nėra – praleidžiama):
1. **Orai** – `el-gx-weather el-gx-ph` (356×168). Jei yra lauko daviklis – jo temperatūra orų kortelėje.
2. **Katilai** – po kortelę `el-gx-dev` kiekvienam: malkinis `el-gx-dv-fire` (būsena `coo-{Coo}`), dujinis / dyzelinis / granulinis `el-gx-dv-boil` (būsena iš išėjimo).
3. **Šilumos siurblys** – `el-gx-dev el-gx-dv-hp` (Šildo / Stovi, paduodama temperatūra).
4. **Boileris** – `el-gx-dev el-gx-dv-dhw` (Šildomas / Nešildomas, viršaus temperatūra, apačia papildomoje eilutėje).
5. **Saulės kolektorius** – `el-gx-dev el-gx-dv-sun` (kolektoriaus temperatūra, siurblio greitis ir boilerio apačia papildomoje eilutėje).
6. **Apšvietimas, kiti įrenginiai** – `el-gx-dv-light`, `el-gx-dv-pump`.
7. **Antraštė** – `el-gx-h el-gx-ph`: „Kambariai“ / „Grindys“ / „Radiatoriai“.
8. **Kontūrai** – `el-gx-loop el-gx-ph` 356×120 kas 126 px.

`el-gx-dev` kortelė (356×68, kas 76 px). Šablonas, kurio nereikalingas dalis galima išmesti:
`<b class=n>Pavadinimas</b><i class=qM[floor({O00}/2)-2*floor({O00}/4)] data-y=Šildo data-n=Stovi></i><b class=v>{T00}°<i class=t-M[min(99,{T00})]></i></b><small>Apačia <b>{T00}°</b></small>`
- Būsena: išėjimui `qM[…{O00}…]`, katilui `coo-{Coo}`, keli išėjimai – `qM[max(…,…)]`. Nėra būsenos – `<i>` nerašyti.
- Temperatūros nėra – `<b class=v>` nerašyti. Spalva pagal standartinę skalę.
- Paspaudus – atidaro to įrenginio grafiką (`graph_id`).

## 4. Šablonų taisyklės

- Daviklio spalva: **`t-M[min(99,{Txx})]`** (ne `t-M[{Txx}]` – nuo 100° spalva lūžta).
- Išėjimo bitas: `floor({Oxx}/2)-2*floor({Oxx}/4)` → `<i class=qM[…]>`.
- Vienas `{if}` grandinė viename elemente; geriau reikšmes paversti klase ir žodžius laikyti CSS (`<i class=coo-{Coo}>`).
- `saveElement` visada su `data` (procedūra ir jos argumentai), kitaip procedūra dingsta.

## 5. Grafikai (kiekvienam subdomenui du)

| Grafikas | Linijos | Juostos apačioje |
|---|---|---|
| **Patalpos** | kambarių davikliai | to paties kambario kontūro išėjimai, **ta pati spalva**, ta pati tvarka |
| **Katilinė** | katilas/židinys, dūmai (×0,3), talpa viršus/apačia, boileris, grindų paduodama, oro sklendė (DAC×10) | siurbliai, pavaros |

- Pavadinimai ant linijų imami iš **Parametrų pavadinimų** – juose rašyti tikrus kambarių/įrenginių vardus kaip kortelėse. Seną pavadinimą įrašyti į pastabą „anksčiau: …“.
- Juostų tvarka – laukas `pos` (1 = apačioje).
- Nenaudojami grafikai ištrinami.

## 6. Naujas klientas (Jonas nukopijuoja gx)

1. Kontroleriai → DB varnelės pagal tai, kas valdiklyje aktyvu.
2. Parametrų pavadinimai → kliento kambariai ir įrenginiai.
3. Ištrinti mūsų schemas, grafikus ir jų elementus.
4. Fonas + Katilinės schema pagal 3 skyrių; telefono schema, jei reikia.
5. `langai.css` į kiekvieną schemą.
6. Du grafikai pagal 5 skyrių.
7. Orai: `geduxk.github.io/oras/?…&lat=…&lon=…` (kliento koordinatės).
8. Įrašyti klientą į klientų sąrašą (privati programėlė, ne GitHub).

## 7. Patikra (paleisti visiems po kiekvieno bendro pakeitimo)

- [ ] schemų CSS nėra `/* laikinai` blokų, kurie jau yra temoje
- [ ] `langai.css` blokas toks pat kaip šiame aplanke
- [ ] nėra `t-M[{T` be `min(99,`
- [ ] kontūrų kortelių `graph_id` = 0
- [ ] grafikų pavadinimai ne `[O10]`, ne „?“
- [ ] valdiklio paskutinis DB įrašas šviežias (ne senesnis nei 1 val.)
- [ ] schema nufotografuota prieš ir po – nesiskiria

## 8. Pakeitimų žurnalas

- 2026-12-16 – pagrindinė taisyklė: naudoti esamus temos elementus, neaišku – klausti. `el-gx-fan` sukasi ir pagal šabloną (keli išėjimai).
- 2026-12-16 – telefono schemos eilė ir `el-gx-dev` kortelė (tema v3.4).
- 2026-12-16 – standartas užrašytas. Tema v3.3.1 serveryje. Laikini temos blokai išimti iš vitkir, ev, liepu; `min(99,…)` pritaikyta vitkir, liepu, romas, algimantas.
