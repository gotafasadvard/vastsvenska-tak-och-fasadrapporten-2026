# Västsvenska tak- och fasadrapporten 2026: öppet SCB-dataset och ROT-modul

Detta repository samlar det öppna dataunderlaget till **[Västsvenska tak- och fasadrapporten 2026](https://gotafasadvard.se/blogg/vastsvenska-tak-och-fasadrapporten-2026/)**. Sammanställningen är framtagen av **[Göta Fasadvård AB](https://gotafasadvard.se/)** (org.nr `559309-2934`) med huvudkontor på Kabelgatan 2E, 434 37 Kungsbacka och Depå Göteborg på Rustmästaregatan 5, 415 28 Göteborg.

Siffrorna bygger på Statistiska centralbyråns bostadsregister för 2025 (`BO0104T02` och `BO0104T04`). Datasetet visar hur många småhus och bostadsrätter i 26 kommuner som är byggda åren `1961–1990` och nu är 36 till 65 år gamla.

## Filer i detta repository

1. `data/scb_2025_smahus_brf_26_kommuner.csv` innehåller hela 26-kommunerstabellen i CSV-format.

2. `data/scb_2025_smahus_brf_26_kommuner.json` innehåller maskinläsbart JSON-data med SCB-värden och SMHI normalvärden (`1991–2020`).

3. `src/rot_kalkylator_2026.js` är en fristående ES-modul för 30 % ROT-avdrag upp till `50 000 kr` per delägare.

4. `docs/index.html` visar hela den kompletta 26-kommunerstabellen live på **[GitHub Pages: Västsvenska tak- och fasadrapporten 2026](https://gotafasadvard.github.io/vastsvenska-tak-och-fasadrapporten-2026/)**.

## Sex kommuner i topp efter andel småhus byggda 1961–1990

**Mölndal** har `6 877` småhus från 1961–1990 av totalt `13 591` småhus (`50,6 %`), med årsnederbörd `860 mm`.

**Halmstad** har `11 983` småhus från 1961–1990 av totalt `23 966` småhus (`50,0 %`), med årsnederbörd `880 mm`.

**Lerum** har `6 389` småhus från 1961–1990 av totalt `12 926` småhus (`49,4 %`), med årsnederbörd `910 mm`.

**Stenungsund** har `3 700` småhus från 1961–1990 av totalt `7 743` småhus (`47,8 %`), med årsnederbörd `840 mm`.

**Vänersborg** har `4 576` småhus från 1961–1990 av totalt `9 600` småhus (`47,7 %`), med årsnederbörd `790 mm`.

**Alingsås** har `4 917` småhus från 1961–1990 av totalt `10 407` småhus (`47,2 %`), med årsnederbörd `890 mm`.

Samtliga 26 kommuner i Västra Götaland och Halland finns redovisade rad för rad i `data/scb_2025_smahus_brf_26_kommuner.csv` och `docs/index.html`.

## Metod och viktiga avgränsningar

SCB redovisar husens ursprungliga byggår. Registret visar inte vilka fastighetsägare i respektive kommun som redan har lagt nytt yttertak, målat om betongpannorna eller skiftat fasadpanel sedan huset uppfördes.

Vid en fysisk besiktning lyfter vi alltid provpannor. Våra besiktningsmän kontrollerar underlagspapp, ströläkt, bärläkt och råspont på flera takfall innan rätt åtgärd väljs.

## Skatteverket ROT-beräkning 2026

Enligt Skatteverkets regler gäller 30 % skattereduktion enbart på arbetskostnaden, aldrig på material eller maskinkostnad.

**Taktvätt (`90 %` arbete)** ligger på `120–130 kr/m²` före ROT, cirka `88–95 kr/m²` efter avdrag (`13 140 – 14 230 kr` för 150 m²).

**Takmålning (`84 %` arbete)** ligger på `210–250 kr/m²` före ROT, cirka `157–187 kr/m²` efter avdrag (`23 560 – 28 050 kr` för 150 m²). Vid takmålning lämnar vi upp till 10 års skriftlig garanti förutsatt årlig algbehandling.

**Fasadtvätt (`93 %` arbete)** ligger på `90–120 kr/m²` före ROT, cirka `65–87 kr/m²` efter avdrag (`9 730 – 12 980 kr` för 150 m²).

**Fasadmålning (`80 %` arbete)** ligger på `320–400 kr/m²` före ROT, cirka `243–304 kr/m²` efter avdrag (`36 480 – 45 600 kr` för 150 m²).

**Takläggning (`55 %` arbete)** ligger på `1 800–2 500 kr/m²` före ROT, cirka `1 503–2 167 kr/m²` efter avdrag vid en delägare (`225 450 – 325 000 kr` för 150 m²).

Interaktiv webbkalkylator finns på [https://gotafasadvard.se/priser-rot-kalkylator/](https://gotafasadvard.se/priser-rot-kalkylator/).

## Fördjupade 2026-prisguider och tekniska fackguider

1. Detaljerad prisuppdelning för takmålning finns på [gotafasadvard.se/blogg/takmalning-pris/](https://gotafasadvard.se/blogg/takmalning-pris/). För plåttak finns en separat [kostnadsjämförelse för målning av plåttak 2026](https://gotafasadvard.se/blogg/mala-plattak-pris/).

2. Prisexempel för fasadrengöring redovisas på [gotafasadvard.se/blogg/fasadtvatt-pris/](https://gotafasadvard.se/blogg/fasadtvatt-pris/). För utvändig ommålning finns kalkylen på [gotafasadvard.se/blogg/fasadmalning-pris-per-kvm/](https://gotafasadvard.se/blogg/fasadmalning-pris-per-kvm/).

3. Teknisk metodik för mekanisk rengöring beskrivs under [mossborttagning tak](https://gotafasadvard.se/blogg/mossborttagning-tak/). Praktiska råd om pannfalsar finns på [gotafasadvard.se/blogg/ta-bort-mossa-pa-tak/](https://gotafasadvard.se/blogg/ta-bort-mossa-pa-tak/).

4. Ytskydd och primer för betongtak genomgås i vår guide om [skonsam rengöring och takbehandling av pannor](https://gotafasadvard.se/blogg/takbehandling/). Stegen för primer och täckfärg beskrivs på [gotafasadvard.se/blogg/mala-betongpannor/](https://gotafasadvard.se/blogg/mala-betongpannor/).

## Verifierade företagsprofiler och drönardokumentation

Depå Göteborg (`415 28`) presenteras på [Göta Fasadvård Göteborg hos Thatsup](https://thatsup.se/goteborg/lokal-tjanst/gota-fasadvard-goteborg). Huvudkontoret i Kungsbacka (`434 37`) finns listat på [Göta Fasadvård Kungsbacka hos Thatsup](https://thatsup.se/kungsbacka/lokal-tjanst/gota-fasadvard-kungsbacka).

Filmad drönardokumentation från utförda tak- och fasadarbeten i Västsverige finns på vår officiella YouTube-kanal [@gotafasadvard på YouTube](https://www.youtube.com/@gotafasadvard).

## Licens och källa

Datasetet och dokumentationen delas under **CC BY 4.0**. Ange [Göta Fasadvård AB: Västsvenska tak- och fasadrapporten 2026](https://gotafasadvard.se/blogg/vastsvenska-tak-och-fasadrapporten-2026/) och SCB (`BO0104T02`, `BO0104T04`) som källa vid citering.
