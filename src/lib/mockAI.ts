import { products, Product } from "./products";

export type Recommendation = {
  product: Product;
  reason: string;
  comparison?: { competitor: Product; points: { axa: string; comp: string }[] };
};

export type AIResponse = {
  summary: string;
  recommendations: Recommendation[];
  talkingPoints: string[];
};

// Very simple keyword-based mock "AI" so the UI is fully functional with dummy data.
export function generateMockResponse(prompt: string): AIResponse {
  const text = prompt.toLowerCase();

  const wantsHealth = /sakit|rumah sakit|kesehatan|rawat|bpjs|rs |opname/.test(text);
  const wantsEdu = /anak|kuliah|sekolah|pendidikan|edukasi|dana pendidikan/.test(text);
  const wantsInvest = /investasi|invest|reksa|saham|nilai tukar|return/.test(text);
  const wantsAccident = /driver|ojek|kecelakaan|lapangan|kurir/.test(text);
  const wantsLife = /meninggal|jiwa|keluarga|tulang punggung|proteksi/.test(text) || (!wantsHealth && !wantsEdu && !wantsInvest && !wantsAccident);

  const picks: Product[] = [];
  if (wantsHealth) picks.push(products.find((p) => p.id === "axa-smarthealth")!);
  if (wantsEdu) picks.push(products.find((p) => p.id === "axa-smartedu")!);
  if (wantsInvest) picks.push(products.find((p) => p.id === "axa-smartinvest")!);
  if (wantsAccident) picks.push(products.find((p) => p.id === "axa-smartride")!);
  if (wantsLife && picks.length < 2) picks.push(products.find((p) => p.id === "axa-smartlife")!);

  // dedupe, max 3
  const unique = Array.from(new Map(picks.map((p) => [p.id, p])).values()).slice(0, 3);
  if (unique.length === 0) unique.push(products[0]);

  const recommendations: Recommendation[] = unique.map((product) => {
    const competitor = products.find(
      (p) => p.brand === "Kompetitor" && p.category === product.category
    );

    let comparison;
    if (competitor) {
      comparison = {
        competitor,
        points: buildComparisonPoints(product, competitor),
      };
    }

    return {
      product,
      reason: buildReason(product, text),
      comparison,
    };
  });

  const talkingPoints = buildTalkingPoints(unique, text);

  return {
    summary: `Berdasarkan profil yang Anda masukkan, berikut rekomendasi produk AXA yang paling sesuai beserta perbandingannya dengan produk sejenis di pasaran.`,
    recommendations,
    talkingPoints,
  };
}

function buildReason(product: Product, text: string): string {
  const reasons: string[] = [];
  if (product.category === "Jiwa") reasons.push("memberikan proteksi finansial untuk keluarga jika terjadi risiko meninggal dunia");
  if (product.category === "Kesehatan") reasons.push("memberikan akses rawat inap & rawat jalan cashless dengan plafon besar");
  if (product.category === "Pendidikan") reasons.push("memastikan dana pendidikan anak tetap tersedia meski terjadi risiko pada orang tua");
  if (product.category === "Investasi") reasons.push("menggabungkan proteksi jiwa dengan potensi pertumbuhan dana investasi");
  if (product.category === "Kecelakaan") reasons.push("memberikan proteksi kecelakaan harian dengan premi yang sangat ringan");

  return `Produk ini direkomendasikan karena ${reasons.join(", ")}. Cocok untuk: ${product.bestFor.join(", ")}.`;
}

function buildComparisonPoints(axa: Product, comp: Product) {
  const points: { axa: string; comp: string }[] = [];

  points.push({
    axa: `Premi: ${axa.premiumRange}`,
    comp: `Premi: ${comp.premiumRange}`,
  });

  points.push({
    axa: `Manfaat utama: ${axa.benefits[0]}`,
    comp: `Manfaat utama: ${comp.benefits[0]}`,
  });

  if (comp.exclusions.length > 0) {
    points.push({
      axa: `Keunggulan AXA: jaringan & manfaat lebih lengkap, ${axa.benefits[1] ?? axa.benefits[0]}`,
      comp: `Catatan ${comp.competitorName}: ${comp.exclusions[0]}`,
    });
  }

  return points;
}

function buildTalkingPoints(picks: Product[], text: string): string[] {
  const points: string[] = [];
  points.push("Sampaikan bahwa rekomendasi ini disesuaikan dengan kebutuhan spesifik calon nasabah, bukan produk generik.");
  picks.forEach((p) => {
    points.push(`${p.name}: tekankan "${p.tagline}".`);
  });
  points.push("Tawarkan untuk mengirim simulasi premi resmi & e-brosur AXA via WhatsApp setelah sesi ini.");
  points.push("Jika nasabah membandingkan dengan kompetitor, fokus pada kelengkapan jaringan rumah sakit dan kecepatan klaim AXA.");
  return points;
}
