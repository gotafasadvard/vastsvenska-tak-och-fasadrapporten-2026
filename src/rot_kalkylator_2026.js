/**
 * Skatteverket ROT-avdrag 2026 beräkningsmodul för tak- och fasadunderhåll.
 * Utgiven som öppen källkod av Göta Fasadvård AB (org.nr 559309-2934, https://gotafasadvard.se/).
 *
 * Regelverk: 30 % skattereduktion beräknas enbart på arbetskostnaden upp till 50 000 kr per delägare och år.
 * Avrundning: 10-kronorsavrundning (r10) matchar produktionskalkylatorn gota_render_rot_calculator() 1:1.
 */
export const ROT_SERVICES_2026 = {
  taktvatt: { label: "Taktvätt & mossborttagning", minSqm: 120, maxSqm: 130, laborShare: 0.90, materialShare: 0.10 },
  takmalning: { label: "Takmålning i två strykningar", minSqm: 210, maxSqm: 250, laborShare: 0.84, materialShare: 0.16 },
  fasadtvatt: { label: "Skonsam fasadtvätt", minSqm: 90, maxSqm: 120, laborShare: 0.93, materialShare: 0.07 },
  fasadmalning: { label: "Utvändig fasadmålning", minSqm: 320, maxSqm: 400, laborShare: 0.80, materialShare: 0.20 },
  taklaggning: { label: "Takomläggning", minSqm: 1800, maxSqm: 2500, laborShare: 0.55, materialShare: 0.45 },
};

const r10 = (n) => Math.round(n / 10) * 10;

export function beraknaRotPris2026(serviceKey, ytaKvm = 150, antalDelagare = 1) {
  const cfg = ROT_SERVICES_2026[serviceKey];
  if (!cfg) throw new Error(`Okänd tjänst: ${serviceKey}`);
  const rawSqm = Number(ytaKvm);
  const sqm = Number.isFinite(rawSqm) ? Math.max(0, rawSqm) : 0;
  const rawDel = Number(antalDelagare);
  const delagare = Number.isFinite(rawDel) ? Math.max(1, Math.min(2, Math.floor(rawDel))) : 1;
  const maxRotTak = delagare * 50000;

  const foreMin = Math.round(cfg.minSqm * sqm);
  const foreMax = Math.round(cfg.maxSqm * sqm);
  const matMin = r10(foreMin * cfg.materialShare);
  const matMax = r10(foreMax * cfg.materialShare);
  const arbeteMin = foreMin - matMin;
  const arbeteMax = foreMax - matMax;
  const rotMin = Math.min(maxRotTak, r10(arbeteMin * 0.30));
  const rotMax = Math.min(maxRotTak, r10(arbeteMax * 0.30));

  return {
    tjanst: cfg.label,
    ytaKvm: sqm,
    antalDelagare: delagare,
    arbetsandelProcent: Math.round(cfg.laborShare * 100),
    prisForeRotKr: [foreMin, foreMax],
    arbetskostnadKr: [arbeteMin, arbeteMax],
    rotAvdragKr: [rotMin, rotMax],
    prisEfterRotKr: [foreMin - rotMin, foreMax - rotMax],
  };
}
