/**
 * Skatteverket ROT-avdrag 2026 beräkningsmodul för tak- och fasadunderhåll.
 * Utgiven som öppen källkod av Göta Fasadvård AB (org.nr 559309-2934, https://gotafasadvard.se/).
 *
 * Regelverk: 30 % skattereduktion beräknas enbart på arbetskostnaden upp till 50 000 kr per delägare och år.
 */
export const ROT_SERVICES_2026 = {
  taktvatt: { label: "Taktvätt & mossborttagning", minSqm: 120, maxSqm: 130, laborShare: 0.90 },
  takmalning: { label: "Takmålning i två strykningar", minSqm: 210, maxSqm: 250, laborShare: 0.84 },
  fasadtvatt: { label: "Skonsam fasadtvätt", minSqm: 90, maxSqm: 120, laborShare: 0.93 },
  fasadmalning: { label: "Utvändig fasadmålning", minSqm: 320, maxSqm: 400, laborShare: 0.80 },
  taklaggning: { label: "Takomläggning", minSqm: 1800, maxSqm: 2500, laborShare: 0.55 },
};

export function beraknaRotPris2026(serviceKey, ytaKvm = 150, antalDelagare = 1) {
  const cfg = ROT_SERVICES_2026[serviceKey];
  if (!cfg) throw new Error(`Okänd tjänst: ${serviceKey}`);
  const maxRotTak = Math.max(1, Math.min(2, antalDelagare)) * 50000;
  const foreMin = Math.round(cfg.minSqm * ytaKvm);
  const foreMax = Math.round(cfg.maxSqm * ytaKvm);
  const rotMin = Math.min(maxRotTak, Math.round(foreMin * cfg.laborShare * 0.30));
  const rotMax = Math.min(maxRotTak, Math.round(foreMax * cfg.laborShare * 0.30));
  return {
    tjanst: cfg.label,
    ytaKvm,
    antalDelagare,
    arbetsandelProcent: Math.round(cfg.laborShare * 100),
    prisForeRotKr: [foreMin, foreMax],
    rotAvdragKr: [rotMin, rotMax],
    prisEfterRotKr: [foreMin - rotMin, foreMax - rotMax],
  };
}
