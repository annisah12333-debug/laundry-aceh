"use client";

import { useMemo, useState, type FormEvent } from "react";

interface MitraLaundry {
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

type StatusPesanan =
  | "Menunggu Penjemputan"
  | "Sedang Dicuci"
  | "Sedang Disetrika"
  | "Diantar Kurir"
  | "Selesai";

type MetodeLayanan = "Antar-Jemput Kurir" | "Antar Sendiri";

interface Pesanan {
  kode: string;
  mitra: MitraLaundry;
  namaPelanggan: string;
  noHp: string;
  alamat: string;
  beratKg: number;
  metode: MetodeLayanan;
  totalEstimasi: number;
  status: StatusPesanan;
}

const WILAYAH_ACEH = [
  "Semua Wilayah",
  "Banda Aceh",
  "Aceh Besar",
  "Lhokseumawe",
  "Langsa",
  "Aceh Barat (Meulaboh)",
] as const;

const MITRA_LAUNDRY_ACEH: MitraLaundry[] = [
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

const URUTAN_STATUS: StatusPesanan[] = [
  "Menunggu Penjemputan",
  "Sedang Dicuci",
  "Sedang Disetrika",
  "Diantar Kurir",
  "Selesai",
];

export default function LaundryAcehPage() {
  const [wilayahDipilih, setWilayahDipilih] = useState<string>("Semua Wilayah");
  const [kataKunci, setKataKunci] = useState<string>("");
  const [mitraTerpilih, setMitraTerpilih] = useState<MitraLaundry | null>(
    MITRA_LAUNDRY_ACEH[0] ?? null
  );
 
    const [namaPelanggan, setNamaPelanggan] = useState<string>("");
    const [noHp, setNoHp] = useState<string>("");
    const [alamat, setAlamat] = useState<string>("");
    const [beratKg, setBeratKg] = useState<number>(3);
    const [metode, setMetode] = useState<MetodeLayanan>("Antar-Jemput Kurir");

   const [daftarPesanan, setDaftarPesanan] = useState<Pesanan[]>([]);
   const [pesanInfo, setPesanInfo] = useState<{
      tipe: "sukses" | "error";
      teks: string;
   } | null>(null);

   const mitraTersaring = useMemo<MitraLaundry[]>(() => {
      const q = kataKunci.trim().toLowerCase();
     return MITRA_LAUNDRY_ACEH.filter((item) => {
      const cocokWilayah =
          wilayahDipilih === "Semua Wilayah" || item.wilayah === wilayahDipilih;
      const cocokKata =
        !q ||
        item.namaToko.toLowerCase().includes(q) ||
        item.kecamatan.toLowerCase().includes(q) ||
        item.wilayah.toLowerCase().includes(q) ||
        item.deskripsi.toLowerCase().includes(q);
      return cocokWilayah && cocokKata;
    });
  }, [wilayahDipilih, kataKunci]);

  const formatRupiah = (angka: number): string => {
    const nilai = Number.isFinite(angka) ? angka : 0;
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(nilai);
  };

  const beratAman = Math.max(1, Number.isFinite(beratKg) ? beratKg : 1);
  const ongkir = metode === "Antar-Jemput Kurir" ? 5000 : 0;
  const hargaCucian = mitraTerpilih ? mitraTerpilih.hargaPerKg * beratAman : 0;
  const totalEstimasi = mitraTerpilih ? hargaCucian + ongkir : 0;

  function handleBuatPesanan(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!mitraTerpilih) return;

    if (!namaPelanggan.trim() || !noHp.trim() || !alamat.trim()) {
      setPesanInfo({
        tipe: "error",
        teks: "Lengkapi nama, nomor HP/WA, dan alamat terlebih dahulu.",
      });
      return;
    }

    const kodeBaru = `ACH-${Math.floor(1000 + Math.random() * 9000)}`;
    const pesananBaru: Pesanan = {
      kode: kodeBaru,
      mitra: mitraTerpilih,
      namaPelanggan: namaPelanggan.trim(),
      noHp: noHp.trim(),
      alamat: alamat.trim(),
      beratKg: beratAman,
      metode,
      totalEstimasi,
      status: "Menunggu Penjemputan",
    };

    setDaftarPesanan((prev) => [pesananBaru, ...prev]);
    setNamaPelanggan("");
    setNoHp("");
    setAlamat("");
    setPesanInfo({
      tipe: "sukses",
      teks: `Pesanan ${kodeBaru} berhasil dibuat ke ${mitraTerpilih.namaToko} (${mitraTerpilih.wilayah}).`,
    });
  }

  function handleUpdateStatus(kode: string) {
    setDaftarPesanan((prev) =>
      prev.map((p) => {
        if (p.kode !== kode) return p;
        const idx = URUTAN_STATUS.indexOf(p.status);
        const nextStatus =
          idx < URUTAN_STATUS.length - 1 ? URUTAN_STATUS[idx + 1] : "Selesai";
        return { ...p, status: nextStatus };
      })
    );
  }

  return (
    <main className="min-h-screen bg-pink-50/30 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-pink-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-pink-600 to-rose-500 text-lg font-bold text-white shadow-sm">
              🧺
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight text-slate-900 sm:text-lg">
                CucianBeres Aceh
              </h1>
              <p className="text-xs text-slate-500">
                Kelompok 1 Ocean • Marketplace Laundry Se-Aceh
              </p>
            </div>
          </div>

          <a
            href="#pelacakan"
            className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-3.5 py-1.5 text-xs font-semibold text-pink-800 transition hover:bg-pink-100"
          >
            <span>Pesanan Aktif</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-600 px-1 text-[11px] text-white">
              {daftarPesanan.length}
            </span>
          </a>
        </div>
      </header>

      <section className="bg-gradient-to-r from-pink-700 via-pink-600 to-rose-500 text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-pink-50">
            Cepat • Bersih • Wangi • Terpercaya
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
            Pilih Mitra Laundry Terdekat di Aceh
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-pink-50/90 sm:text-base">
            Bandingkan harga per kilo, estimasi selesai, dan layanan antar-jemput
            dari berbagai mitra terbaik di seluruh wilayah Aceh.
          </p>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-white p-2 shadow-lg sm:flex-row">
            <select
              aria-label="Pilih Wilayah Aceh"
              value={wilayahDipilih}
              onChange={(e) => setWilayahDipilih(e.target.value)}
              className="rounded-xl bg-pink-50/70 px-4 py-3 text-sm font-medium text-slate-800 outline-none focus:ring-2 focus:ring-pink-500 sm:w-60"
            >
              {WILAYAH_ACEH.map((wilayah) => (
                <option key={wilayah} value={wilayah}>
                  {wilayah}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Cari nama laundry atau kecamatan (misal: Syiah Kuala, Darussalam)..."
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              className="flex-1 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {WILAYAH_ACEH.map((wilayah) => {
            const aktif = wilayahDipilih === wilayah;
            return (
              <button
                key={wilayah}
                type="button"
                onClick={() => setWilayahDipilih(wilayah)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
                  aktif
                    ? "bg-pink-600 text-white shadow-sm"
                    : "border border-pink-100 bg-white text-slate-600 hover:border-pink-300 hover:text-pink-700"
                }`}
              >
                {wilayah}
              </button>
            );
          })}
        </div>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <h2 className="text-lg font-bold text-slate-900">
              Mitra Laundry Tersedia{" "}
              <span className="text-sm font-normal text-slate-500">
                ({mitraTersaring.length})
              </span>
            </h2>

            {mitraTersaring.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-pink-200 bg-white p-10 text-center">
                <p className="text-sm font-medium text-slate-600">
                  Belum ada mitra yang cocok dengan filter tersebut.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setWilayahDipilih("Semua Wilayah");
                    setKataKunci("");
                  }}
                  className="mt-3 text-xs font-semibold text-pink-700 hover:underline"
                >
                  Tampilkan Semua Wilayah
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {mitraTersaring.map((mitra) => {
                  const terpilih = mitraTerpilih?.id === mitra.id;
                  return (
                    <article
                      key={mitra.id}
                      onClick={() => setMitraTerpilih(mitra)}
                      className={`group flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md ${
                        terpilih
                          ? "border-pink-600 shadow-sm ring-2 ring-pink-500/20"
                          : "border-pink-100"
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="rounded-md bg-pink-50 px-2.5 py-1 text-[11px] font-semibold text-pink-700">
                            {mitra.wilayah}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
                            ★ {mitra.rating.toFixed(1)}
                          </span>
                        </div>

                        <h3 className="mt-3 flex items-center justify-between text-base font-bold text-slate-900">
                          {mitra.namaToko}
                          {terpilih && (
                            <span className="rounded-full bg-pink-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                              Dipilih
                            </span>
                          )}
                        </h3>
                        <p className="text-xs text-slate-500">
                          Kec. {mitra.kecamatan}
                        </p>

                        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
                          {mitra.deskripsi}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
                            ⏱ {mitra.estimasiJam}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                              mitra.antarJemput
                                ? "bg-rose-50 text-rose-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                             {mitra.antarJemput
                               ? "🛵 Bisa Antar-Jemput"
                               : "📍 Drop-off"}
                          </span>
                         </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-pink-50 pt-3">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-slate-400">
                            Harga per kg
                          </p>
                          <p className="text-base font-extrabold text-pink-700">
                            {formatRupiah(mitra.hargaPerKg)}
                            <span className="text-xs font-normal text-slate-500">
                              /kg
                            </span>
                          </p>
                        </div>
                        <span
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                            terpilih
                              ? "bg-pink-600 text-white"
                              : "bg-slate-100 text-slate-700 group-hover:bg-pink-50 group-hover:text-pink-700"
                          }`}
                        >
                          {terpilih ? "Sedang Dipilih" : "Pilih Mitra"}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          <div className="h-fit space-y-4 rounded-2xl border border-pink-100 bg-white p-5 shadow-sm lg:sticky lg:top-20">
            <h2 className="text-base font-bold text-slate-900">
              Form Pesan Laundry
            </h2>

            {mitraTerpilih ? (
              <form onSubmit={handleBuatPesanan} className="space-y-3.5 text-sm">
                <div className="rounded-xl border border-pink-200 bg-pink-50/70 p-3">
                  <p className="text-[11px] font-medium text-pink-700">
                    Mitra Dipilih
                  </p>
                  <p className="font-bold text-pink-950">
                    {mitraTerpilih.namaToko}
                  </p>
                  <p className="text-xs text-pink-800/80">
                    {mitraTerpilih.wilayah} •{" "}
                    {formatRupiah(mitraTerpilih.hargaPerKg)}/kg
                  </p>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Nama Pelanggan
                  </label>
                  <input
                    type="text"
                    value={namaPelanggan}
                    onChange={(e) => setNamaPelanggan(e.target.value)}
                    placeholder="Contoh: Annisa"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Nomor HP / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={noHp}
                    onChange={(e) => setNoHp(e.target.value)}
                    placeholder="Contoh: 0812xxxxxxxx"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Alamat Penjemputan / Lokasi
                  </label>
                  <textarea
                    rows={2}
                    value={alamat}
                    onChange={(e) => setAlamat(e.target.value)}
                    placeholder="Nama jalan, lorong, atau patokan rumah..."
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Berat (Kg)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={beratKg}
                      onChange={(e) => setBeratKg(Number(e.target.value))}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Metode Layanan
                    </label>
                    <select
                      value={metode}
                      onChange={(e) => setMetode(e.target.value as MetodeLayanan)}
                      className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20"
                    >
                      <option value="Antar-Jemput Kurir">
                        Kurir (+Rp 5.000)
                      </option>
                      <option value="Antar Sendiri">Antar Sendiri</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5 rounded-xl bg-pink-50/60 p-3 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Cucian ({beratAman} kg)</span>
                    <span>{formatRupiah(hargaCucian)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Biaya Kurir</span>
                    <span>{ongkir === 0 ? "Gratis" : formatRupiah(ongkir)}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-pink-200/70 pt-2 text-sm font-bold text-slate-900">
                    <span>Total Estimasi</span>
                    <span className="text-pink-700">
                      {formatRupiah(totalEstimasi)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-pink-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-pink-700 active:scale-[0.99]"
                >
                  Buat Pesanan Sekarang
                </button>

                {pesanInfo && (
                  <p
                    className={`rounded-xl p-3 text-xs font-medium ${
                      pesanInfo.tipe === "sukses"
                        ? "bg-pink-50 text-pink-800"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {pesanInfo.teks}
                  </p>
                )}
              </form>
            ) : (
              <p className="text-xs text-slate-500">
                Pilih salah satu mitra laundry di sebelah kiri.
              </p>
            )}
          </div>
        </section>

        <section
          id="pelacakan"
          className="space-y-4 rounded-2xl border border-pink-100 bg-white p-6 shadow-sm"
        >
          <h2 className="text-lg font-bold text-slate-900">
            Pelacakan Pesanan Aktif ({daftarPesanan.length})
          </h2>

          {daftarPesanan.length === 0 ? (
            <div className="rounded-xl border border-dashed border-pink-200 bg-pink-50/40 py-10 text-center">
              <p className="text-sm font-medium text-slate-600">
                Belum ada pesanan aktif.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Buat pesanan dari form di atas untuk melihat simulasi progres
                cucian secara langsung.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {daftarPesanan.map((p) => {
                const idxAktif = URUTAN_STATUS.indexOf(p.status);
                return (
                  <div
                    key={p.kode}
                    className="space-y-4 rounded-2xl border border-pink-100 p-5"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-base font-extrabold text-slate-900">
                            {p.kode}
                          </span>
                          <span
                            className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                              p.status === "Selesai"
                                ? "bg-pink-100 text-pink-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {p.status}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-slate-700">
                          {p.mitra.namaToko} ({p.mitra.wilayah}) • {p.beratKg}{" "}
                          kg • {p.metode}
                        </p>
                        <p className="text-xs text-slate-500">
                          {p.namaPelanggan} ({p.noHp}) — {p.alamat}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-base font-extrabold text-pink-700">
                          {formatRupiah(p.totalEstimasi)}
                        </span>
                        {p.status !== "Selesai" && (
                          <button
                            type="button"
                            onClick={() => handleUpdateStatus(p.kode)}
                            className="rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                          >
                            Simulasi Mitra: Update Status →
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 sm:grid-cols-5">
                      {URUTAN_STATUS.map((tahap, idx) => {
                        const selesai = idx <= idxAktif;
                        return (
                          <div key={tahap} className="space-y-1.5">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                selesai ? "bg-pink-600" : "bg-slate-200"
                              }`}
                            />
                            <p
                              className={`text-[11px] font-medium leading-tight ${
                                selesai ? "text-pink-800" : "text-slate-400"
                              }`}
                            >
                              {tahap}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}