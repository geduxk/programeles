# term.lt programėlė telefone (PWA) – pasiūlymas Jonui

Tikslas: kad kiekvieną subdomeną (ev.term.lt, vitkir.term.lt, …) klientas galėtų telefone įsidiegti kaip programėlę su term.lt ikona. Atsidaro be naršyklės juostos, iš karto telefono schemoje. Tai daroma vieną kartą serveryje, ir gauna visi subdomenai.

Dabar visi subdomenai neturi manifesto, ikonų ir favicon (`/manifest.webmanifest`, `/favicon.ico`, `/apple-touch-icon.png` grąžina 404), todėl Android „Įdiegti programą“ nesiūlo.

## Ko reikia

1. **Ikonos** – šiame aplanke `icons/` (term.lt su liepsnele, šviesus variantas). Įkelti į serverį:
   - `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` → `files/pwa/`
   - `favicon.svg` → `files/pwa/`
   - `favicon.ico` → svetainės šaknis `/favicon.ico`
   - `apple-touch-icon.png` (180×180) → šaknis `/apple-touch-icon.png`
   - `logo-wide.svg` / `.png` – platus logotipas, jei norėsite svetainės viršuje.
2. **Manifestas `/manifest.webmanifest`, generuojamas pagal subdomeną.** Pavyzdžiai: `manifest.php.example` (dinaminis) ir `manifest.webmanifest.example` (kaip turi atrodyti ev.term.lt). Svarbiausi laukai:
   - `name` – svetainės pavadinimas, `short_name` – subdomenas (rodomas po ikona);
   - `start_url` – schema, kurią administratorius pažymi kaip telefono (žr. 3 p.);
   - `display: standalone`, `scope: /`, ikonos 192 ir 512 + `maskable`.
   - Service worker'io nereikia: Chrome jo nebereikalauja nuo 108 versijos telefone.
3. **Nustatymas „Telefono schema“** schemų nustatymuose (varnelė arba laukas „Kuri schema atsidaro telefone“). Jei nepažymėta – pirma rodoma schema.
   Dar geriau: kai ekranas siauras (pvz. < 600 px) ir adresas be `?scheme=`, automatiškai atidaryti telefono schemą. Tada nereikia atskiros nuorodos.
4. **`<head>` žymos** visuose viešuose puslapiuose – žr. `head.html` (manifest, favicon, apple-touch-icon, theme-color).
5. **Ilgalaikis prisijungimas** („prisiminti mane“, pvz. 90 d. sausainėlis). Įdiegta programėlė, ypač iPhone, turi atskirą atmintį – be to kaskart prašys slaptažodžio.

## Kodėl visas subdomenas, o ne viena schema

Visos schemos yra tuo pačiu keliu `/scheme/`, skiriasi tik `?scheme=N`, o programėlės ribas naršyklė skaičiuoja pagal kelią. Be to, programėlėje klientui reikia ir grafikų, ir kitų schemų per meniu. Todėl: viena programėlė visam subdomenui, pradžia – telefono schema.

## Ateičiai (nebūtina)

- Laukas schemos ar svetainės nustatymuose savai ikonai įkelti (kliento logotipas), kitaip naudojama bendra term.lt.
- Programėlės pavadinimas iš svetainės nustatymų.

## Kaip patikrinti

- **Android Chrome:** atidaryti subdomeną → meniu ⋮ → turi atsirasti „Įdiegti programą“. Kompiuteryje Chrome: F12 → Application → Manifest – rodo klaidas, jei kažko trūksta.
- **iPhone (iOS 26):** Safari → Bendrinti → „Pridėti prie pradžios ekrano“ – atsiras term.lt ikona, atsidarys be naršyklės juostos.

Failai visada naujausi: https://github.com/geduxk/programeles/tree/main/term-pwa
