# Västsvenska tak- och fasadrapporten 2026: öppet SCB-dataset och ROT-modul

Detta repository samlar det öppna dataunderlaget till **[Västsvenska tak- och fasadrapporten 2026](https://gotafasadvard.se/blogg/vastsvenska-tak-och-fasadrapporten-2026/)**. Sammanställningen är framtagen av **[Göta Fasadvård AB](https://gotafasadvard.se/)** (org.nr `559309-2934`) i Kungsbacka och Göteborg.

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

Offentlig byggnadsstatistik från SCB redovisar fastigheternas ursprungliga byggår. Registret visar inte vilka husägare i kommunen som redan har bytt tak, målat om pannorna eller skiftat fasadpanel sedan byggåret.

Vid en fysisk takbesiktning lyfter våra besiktningsmän alltid provpannor på plats. Då kontrollerar vi underlagspapp, ströläkt, bärläkt och råspont innan rätt åtgärd väljs.

## Skatteverket ROT-beräkning 2026

Enligt Skatteverkets regler gäller 30 % skattereduktion enbart på arbetskostnaden, aldrig på material eller maskinkostnad.

**Taktvätt (`90 %` arbete)** ligger på `120–130 kr/m²` före ROT, cirka `88–95 kr/m²` efter avdrag.

**Takmålning (`84 %` arbete)** ligger på `210–250 kr/m²` före ROT, cirka `157–187 kr/m²` efter avdrag.

**Fasadtvätt (`93 %` arbete)** ligger på `90–120 kr/m²` före ROT, cirka `65–87 kr/m²` efter avdrag.

**Fasadmålning (`80 %` arbete)** ligger på `320–400 kr/m²` före ROT, cirka `243–304 kr/m²` efter avdrag.

**Takläggning (`55 %` arbete)** ligger på `1 800–2 500 kr/m²` före ROT, cirka `1 503–2 167 kr/m²` efter avdrag vid en delägare.

Interaktiv webbkalkylator finns på [https://gotafasadvard.se/priser-rot-kalkylator/](https://gotafasadvard.se/priser-rot-kalkylator/).

## Licens och källa

Datasetet och dokumentationen delas under **CC BY 4.0**. Ange [Göta Fasadvård AB: Västsvenska tak- och fasadrapporten 2026](https://gotafasadvard.se/blogg/vastsvenska-tak-och-fasadrapporten-2026/) och SCB (`BO0104T02`, `BO0104T04`) som källa vid citering.
