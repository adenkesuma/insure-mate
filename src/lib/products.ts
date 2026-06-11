export type Product = {
  id: string;
  brand: "AXA" | "Kompetitor";
  competitorName?: string;
  category: "Jiwa" | "Kesehatan" | "Pendidikan" | "Investasi" | "Kecelakaan";
  name: string;
  tagline: string;
  premiumRange: string;
  ageRange: string;
  uangPertanggungan: string;
  benefits: string[];
  exclusions: string[];
  bestFor: string[];
};

export const products: Product[] = [
  {
    id: "axa-smartlife",
    brand: "AXA",
    category: "Jiwa",
    name: "AXA SmartLife Protection",
    tagline: "Asuransi jiwa murni dengan premi terjangkau dan UP besar",
    premiumRange: "Rp 150.000 - Rp 800.000 / bulan",
    ageRange: "18 - 60 tahun",
    uangPertanggungan: "Rp 500 juta - Rp 5 miliar",
    benefits: [
      "Santunan meninggal dunia hingga 100% UP",
      "Manfaat meninggal akibat kecelakaan 2x UP",
      "Premi tetap selama masa kontrak",
      "Bebas pilih masa pertanggungan 5-30 tahun",
    ],
    exclusions: ["Bunuh diri dalam 2 tahun pertama", "Kondisi pre-existing yang tidak dilaporkan"],
    bestFor: ["Kepala keluarga usia produktif", "Cari proteksi murni tanpa investasi", "Budget premi terbatas"],
  },
  {
    id: "axa-smarthealth",
    brand: "AXA",
    category: "Kesehatan",
    name: "AXA SmartHealth Maxi Violet",
    tagline: "Asuransi kesehatan rawat inap & rawat jalan plafon tinggi, cashless",
    premiumRange: "Rp 400.000 - Rp 2.500.000 / bulan",
    ageRange: "1 - 65 tahun (renewable hingga 80)",
    uangPertanggungan: "Plafon tahunan Rp 1,5 miliar",
    benefits: [
      "Rawat inap kamar VIP, cashless di 600+ RS rekanan",
      "Rawat jalan termasuk obat & lab",
      "Santunan melahirkan (opsional rider)",
      "Medical check up tahunan",
      "Jaringan RS internasional (Singapura, Malaysia)",
    ],
    exclusions: ["Penyakit bawaan yang sudah ada sebelum polis aktif (kecuali rider khusus)", "Perawatan kosmetik"],
    bestFor: ["Keluarga muda dengan anak", "Karyawan yang butuh upgrade dari BPJS", "Yang sering berobat ke RS swasta"],
  },
  {
    id: "axa-smartedu",
    brand: "AXA",
    category: "Pendidikan",
    name: "AXA SmartEdu Scholarship",
    tagline: "Dana pendidikan terjamin sampai anak kuliah, plus proteksi orang tua",
    premiumRange: "Rp 500.000 - Rp 3.000.000 / bulan",
    ageRange: "Anak 0-12 tahun, orang tua sebagai tertanggung 18-55 tahun",
    uangPertanggungan: "Sesuai target dana pendidikan (custom)",
    benefits: [
      "Dana cair bertahap setiap jenjang pendidikan (TK-Kuliah)",
      "Bebas premi jika orang tua meninggal/cacat tetap",
      "Pilihan kurs Rupiah atau USD",
      "Potensi hasil investasi (unit link)",
    ],
    exclusions: ["Penarikan dini dikenakan biaya", "Hasil investasi tidak dijamin (tergantung kinerja dana)"],
    bestFor: ["Orang tua dengan anak balita/SD", "Perencanaan dana kuliah jangka panjang"],
  },
  {
    id: "axa-smartinvest",
    brand: "AXA",
    category: "Investasi",
    name: "AXA SmartInvest Plus (Unit Link)",
    tagline: "Proteksi jiwa + investasi dalam satu polis, fleksibel top up",
    premiumRange: "Rp 1.000.000 - Rp 10.000.000 / bulan",
    ageRange: "18 - 65 tahun",
    uangPertanggungan: "Hingga 100x premi bulanan",
    benefits: [
      "Pilihan 8 jenis dana investasi (saham, obligasi, campuran)",
      "Proteksi jiwa & kecelakaan",
      "Fleksibel naik/turun premi & penarikan dana",
      "Laporan nilai investasi online real-time",
    ],
    exclusions: ["Biaya akuisisi tinggi di tahun-tahun awal", "Nilai investasi fluktuatif sesuai pasar"],
    bestFor: ["Nasabah dengan budget premi besar", "Mencari proteksi sekaligus investasi jangka panjang"],
  },
  {
    id: "axa-smartride",
    brand: "AXA",
    category: "Kecelakaan",
    name: "AXA SmartRide Personal Accident",
    tagline: "Proteksi kecelakaan diri harian, premi sangat ringan",
    premiumRange: "Rp 50.000 - Rp 200.000 / bulan",
    ageRange: "17 - 65 tahun",
    uangPertanggungan: "Rp 100 juta - Rp 1 miliar",
    benefits: [
      "Santunan kecelakaan kerja & lalu lintas",
      "Santunan cacat tetap sebagian/total",
      "Penggantian biaya pengobatan akibat kecelakaan",
      "Proses klaim cepat (online)",
    ],
    exclusions: ["Tidak mencakup sakit/penyakit", "Olahraga ekstrem perlu rider tambahan"],
    bestFor: ["Pekerja lapangan / driver online", "Pelengkap proteksi jiwa utama", "Budget sangat terbatas"],
  },
  // Competitor products
  {
    id: "comp-prulink",
    brand: "Kompetitor",
    competitorName: "Prudential",
    category: "Investasi",
    name: "PRUlink Generasi Baru",
    tagline: "Unit link kompetitor dengan jaringan agen luas",
    premiumRange: "Rp 1.000.000 - Rp 10.000.000 / bulan",
    ageRange: "18 - 65 tahun",
    uangPertanggungan: "Hingga 100x premi bulanan",
    benefits: [
      "Pilihan dana investasi bervariasi",
      "Rider penyakit kritis lengkap (PRUCrisis Cover)",
      "Jaringan agen sangat luas di Indonesia",
    ],
    exclusions: ["Biaya admin & akuisisi relatif lebih tinggi di tahun awal", "Komplain proses klaim lebih lama dibanding AXA pada beberapa kasus"],
    bestFor: ["Nasabah yang fokus rider penyakit kritis"],
  },
  {
    id: "comp-allianz-health",
    brand: "Kompetitor",
    competitorName: "Allianz",
    category: "Kesehatan",
    name: "Allianz SmartHealth Maxi Violet (Flexi)",
    tagline: "Asuransi kesehatan plafon tinggi dari Allianz",
    premiumRange: "Rp 450.000 - Rp 2.700.000 / bulan",
    ageRange: "1 - 65 tahun",
    uangPertanggungan: "Plafon tahunan hingga Rp 1,5 miliar",
    benefits: [
      "Cashless di RS rekanan",
      "Rawat jalan & rawat inap",
      "Pilihan plafon fleksibel",
    ],
    exclusions: ["Jaringan RS rekanan sedikit lebih sedikit dibanding AXA di luar kota besar", "Premi naik lebih cepat seiring usia (band lebih sempit)"],
    bestFor: ["Nasabah yang sudah loyal dengan Allianz"],
  },
  {
    id: "comp-manulife-life",
    brand: "Kompetitor",
    competitorName: "Manulife",
    category: "Jiwa",
    name: "Manulife MiTerm Protection",
    tagline: "Asuransi jiwa berjangka dari Manulife",
    premiumRange: "Rp 140.000 - Rp 750.000 / bulan",
    ageRange: "18 - 60 tahun",
    uangPertanggungan: "Rp 500 juta - Rp 5 miliar",
    benefits: [
      "Premi murah untuk usia muda",
      "Proses underwriting digital",
    ],
    exclusions: ["UP maksimum sedikit lebih rendah pada usia di atas 50 tahun", "Manfaat kecelakaan tidak otomatis termasuk (rider terpisah)"],
    bestFor: ["Usia muda yang mencari premi termurah"],
  },
];

export const sampleClientProfiles = [
  "Bapak usia 35 tahun, karyawan swasta, gaji 12 juta/bulan, punya 2 anak (5 dan 8 tahun), belum punya asuransi apapun, ingin proteksi keluarga.",
  "Ibu usia 28 tahun, baru menikah, ingin mulai investasi sambil ada proteksi jiwa, budget 1.5 juta/bulan.",
  "Bapak usia 45 tahun, sudah punya BPJS tapi mau upgrade kamar rawat inap ke VIP, budget kesehatan 1 juta/bulan.",
  "Pasangan muda usia 30 tahun, anak pertama baru lahir, mau siapkan dana kuliah dari sekarang.",
  "Driver ojek online usia 27 tahun, budget sangat terbatas, butuh proteksi kecelakaan kerja.",
];
