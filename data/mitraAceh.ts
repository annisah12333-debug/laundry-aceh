export interface MitraLaundry {
  id: string;
  namaToko: string;
  wilayah: string;
  kecamatan: string;
  rating: number;
  hargaPerKg: number;
  estimasiJam: string;
  antarJemput: boolean;
  deskripsi: string;
}

export const WILAYAH_ACEH = [
  "Semua Wilayah",
  "Banda Aceh",
  "Aceh Besar",
  "Lhokseumawe",
  "Langsa",
  "Aceh Barat (Meulaboh)",
  "Pidie (Sigli)",
] as const;

export const MITRA_LAUNDRY_ACEH: MitraLaundry[] = [
  {
    id: "aceh-01",
    namaToko: "Kilat Bersih Laundry",
    wilayah: "Banda Aceh",
    kecamatan: "Syiah Kuala",
    rating: 4.9,
    hargaPerKg: 7000,
    estimasiJam: "24 Jam",
    antarJemput: true,
    deskripsi:
      "Cuci lipat, cuci setrika wangi tahan lama, dan antar-jemput area kampus & pemukiman.",
  },
  {
    id: "aceh-02",
    namaToko: "Seulawah Fresh Wash",
    wilayah: "Aceh Besar",
    kecamatan: "Darussalam",
    rating: 4.8,
    hargaPerKg: 6500,
    estimasiJam: "36 Jam",
    antarJemput: true,
    deskripsi:
      "Spesialis pakaian harian, seragam, dan bed cover dengan pengering higienis.",
  },
  {
    id: "aceh-03",
    namaToko: "Malikussaleh Express Laundry",
    wilayah: "Lhokseumawe",
    kecamatan: "Banda Sakti",
    rating: 4.7,
    hargaPerKg: 7500,
    estimasiJam: "12 Jam (Express)",
    antarJemput: true,
    deskripsi:
      "Layanan kilat untuk kebutuhan mendesak, perjalanan dinas, dan mahasiswa.",
  },
  {
    id: "aceh-04",
    namaToko: "Langsa Kinclong Laundry",
    wilayah: "Langsa",
    kecamatan: "Langsa Kota",
    rating: 4.8,
    hargaPerKg: 7000,
    estimasiJam: "24 Jam",
    antarJemput: false,
    deskripsi:
      "Bisa antar langsung ke outlet atau pilih layanan kurir mitra area pusat kota.",
  },
  {
    id: "aceh-05",
    namaToko: "Teuku Umar Clean & Care",
    wilayah: "Aceh Barat (Meulaboh)",
    kecamatan: "Johan Pahlawan",
    rating: 4.6,
    hargaPerKg: 8000,
    estimasiJam: "24 Jam",
    antarJemput: true,
    deskripsi:
      "Melayani cuci kiloan, cuci sepatu, dan perawatan pakaian berbahan khusus.",
  },
];