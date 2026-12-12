"use client";

import React, { useMemo, useState } from "react";
import {
  MITRA_LAUNDRY_ACEH,
  MitraLaundry,
  WILAYAH_ACEH,
} from "../data/mitraAceh";

type StatusPesanan =
  | "Menunggu Penjemputan"
  | "Sedang Dicuci"
  | "Sedang Disetrika"
  | "Diantar Kurir"
  | "Selesai";

interface Pesanan {
  kode: string;
  mitra: MitraLaundry;
  namaPelanggan: string;
  noHp: string;
  alamat: string;
  beratKg: number;
  metode: "Antar-Jemput Kurir" | "Antar Sendiri";
  totalEstimasi: number;
  status: StatusPesanan;
}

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
    MITRA_LAUNDRY_ACEH[0]
  );

  // Form pemesanan
  const [namaPelanggan, setNamaPelanggan] = useState<string>("");
  const [noHp, setNoHp] = useState<string>("");
  const [alamat, setAlamat] = useState<string>("");
  const [beratKg, setBeratKg] = useState<number>(3);
  const [metode, setMetode] = useState<"Antar-Jemput Kurir" | "Antar Sendiri">(
    "Antar-Jemput Kurir"
  );

  // Daftar pesanan aktif (simulasi)
  const [daftarPesanan, setDaftarPesanan] = useState<Pesanan[]>([]);
  const [pesanSukses, setPesanSukses] = useState<string>("");

  const mitraTersaring = useMemo(() => {
    return MITRA_LAUNDRY_ACEH.filter((item) => {
      const cocokWilayah =
        wilayahDipilih === "Semua Wilayah" || item.wilayah === wilayahDipilih;
      const q = kataKunci.trim().toLowerCase();
      const cocokKata =
        !q ||
        item.namaToko.toLowerCase().includes(q) ||
        item.kecamatan.toLowerCase().includes(q) ||
        item.wilayah.toLowerCase().includes(q);
      return cocokWilayah && cocokKata;
    });
  }, [wilayahDipilih, kataKunci]);

  const ongkir = metode === "Antar-Jemput Kurir" ? 5000 : 0;
  const totalEstimasi = mitraTerpilih
    ? mitraTerpilih.hargaPerKg * Math.max(1, beratKg) + ongkir
    : 0;

  function handleBuatPesanan(e: React.FormEvent) {
    e.preventDefault();
    if (!mitraTerpilih) return;
    if (!namaPelanggan.trim() || !noHp.trim() || !alamat.trim()) {
      setPesanSukses("Lengkapi nama, nomor HP/WA, dan alamat terlebih dahulu.");
      return;
    }

    const kodeBaru = `ACH-${Math.floor(1000 + Math.random() * 9000)}`;
    const pesananBaru: Pesanan = {
      kode: kodeBaru,
      mitra: mitraTerpilih,
      namaPelanggan: namaPelanggan.trim(),
      noHp: noHp.trim(),
      alamat: alamat.trim(),
      beratKg: Math.max(1, beratKg),
      metode,
      totalEstimasi,
      status: "Menunggu Penjemputan",
    };

    setDaftarPesanan((prev) => [pesananBaru, ...prev]);
    setNamaPelanggan("");
    setNoHp("");
    setAlamat("");
    setPesanSukses(
      `Pesanan ${kodeBaru} berhasil dibuat ke ${mitraTerpilih.namaToko} (${mitraTerpilih.wilayah}).`
    );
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
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Marketplace Laundry Se-Aceh
            </p>
            <h1 className="text-xl font-bold">
              CucianBereres Aceh — Pilih Mitra Terdekatmu
            </h1>
          </div>
          <div className="text-xs text-slate-600 bg-slate-100 px-3 py-2 rounded-lg">
            Siap deploy ke GitHub & Vercel
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">
        {/* Filter Wilayah & Pencarian */}
        <section className="bg-white p-4 rounded-xl border shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-3">
            <select
              aria-label="Pilih Wilayah Aceh"
              value={wilayahDipilih}
              onChange={(e) => setWilayahDipilih(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm bg-white md:w-64"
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
              className="border rounded-lg px-3 py-2 text-sm flex-1"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {WILAYAH_ACEH.map((wilayah) => {
              const aktif = wilayahDipilih === wilayah;
              return (
                <button
                  key={wilayah}
                  type="button"
                  onClick={() => setWilayahDipilih(wilayah)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition ${
                    aktif
                      ? "bg-emerald-700 text-white border-emerald-700"
                      : "bg-white text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {wilayah}
                </button>
              );
            })}
          </div>
        </section>

        {/* Grid Katalog Mitra + Form Pemesanan */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Katalog Mitra (2 kolom) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-base font-bold">
              Mitra Laundry Tersedia ({mitraTersaring.length})
            </h2>

            {mitraTersaring.length === 0 ? (
              <div className="bg-white p-6 rounded-xl border text-sm text-slate-600">
                Belum ada mitra yang cocok dengan filter tersebut. Coba pilih
                &quot;Semua Wilayah&quot;.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mitraTersaring.map((mitra) => {
                  const terpilih = mitraTerpilih?.id === mitra.id;
                  return (
                    <div
                      key={mitra.id}
                      onClick={() => setMitraTerpilih(mitra)}
                      className={`cursor-pointer bg-white p-4 rounded-xl border transition space-y-2 ${
                        terpilih
                          ? "border-emerald-600 ring-2 ring-emerald-200"
                          : "hover:border-slate-400"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold text-sm">
                            {mitra.namaToko}
                          </h3>
                          <p className="text-xs text-slate-500">
                            {mitra.wilayah} • Kec. {mitra.kecamatan}
                          </p>
                        </div>
                        <span className="text-xs font-semibold bg-amber-50 text-amber-800 px-2 py-1 rounded-md">
                          ★ {mitra.rating}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2">
                        {mitra.deskripsi}
                      </p>

                      <div className="pt-2 border-t flex items-center justify-between text-xs">
                        <span className="font-bold text-emerald-700">
                          Rp {mitra.hargaPerKg.toLocaleString("id-ID")}/kg
                        </span>
                        <span className="text-slate-600">
                          {mitra.estimasiJam} •{" "}
                          {mitra.antarJemput ? "Bisa Antar-Jemput" : "Drop-off"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Form Pemesanan (1 kolom) */}
          <div className="bg-white p-5 rounded-xl border shadow-sm h-fit space-y-4">
            <h2 className="text-base font-bold">Form Pesan Laundry</h2>

            {mitraTerpilih ? (
              <form onSubmit={handleBuatPesanan} className="space-y-3 text-sm">
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                  <p className="text-xs text-emerald-800">Mitra Dipilih:</p>
                  <p className="font-bold text-emerald-950">
                    {mitraTerpilih.namaToko} ({mitraTerpilih.wilayah})
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">
                    Nama Pelanggan
                  </label>
                  <input
                    type="text"
                    value={namaPelanggan}
                    onChange={(e) => setNamaPelanggan(e.target.value)}
                    placeholder="Contoh: Annisa"
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">
                    Nomor HP / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={noHp}
                    onChange={(e) => setNoHp(e.target.value)}
                    placeholder="Contoh: 0812xxxxxxxx"
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">
                    Alamat Penjemputan / Lokasi di Aceh
                  </label>
                  <textarea
                    rows={2}
                    value={alamat}
                    onChange={(e) => setAlamat(e.target.value)}
                    placeholder="Nama jalan, lorong, atau patokan rumah..."
                    className="w-full border rounded-lg px-3 py-2 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Perkiraan Berat (Kg)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={beratKg}
                      onChange={(e) => setBeratKg(Number(e.target.value))}
                      className="w-full border rounded-lg px-3 py-2 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Metode Layanan
                    </label>
                    <select
                      value={metode}
                      onChange={(e) =>
                        setMetode(
                          e.target.value as "Antar-Jemput Kurir" | "Antar Sendiri"
                        )
                      }
                      className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                    >
                      <option value="Antar-Jemput Kurir">
                        Antar-Jemput (+Rp 5.000)
                      </option>
                      <option value="Antar Sendiri">Antar Sendiri (Gratis)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 border-t flex items-center justify-between text-sm">
                  <span className="text-slate-600">Estimasi Biaya:</span>
                  <span className="font-bold text-base text-slate-900">
                    Rp {totalEstimasi.toLocaleString("id-ID")}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-semibold py-2.5 rounded-lg transition"
                >
                  Buat Pesanan Sekarang
                </button>

                {pesanSukses && (
                  <p className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-lg">
                    {pesanSukses}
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

        {/* Pelacakan Status Pesanan Ala Grab / Shopee */}
        <section className="bg-white p-5 rounded-xl border shadow-sm space-y-4">
          <h2 className="text-base font-bold">
            Pelacakan Pesanan Aktif ({daftarPesanan.length})
          </h2>

          {daftarPesanan.length === 0 ? (
            <p className="text-xs text-slate-500">
              Belum ada pesanan masuk. Coba buat pesanan dari form di atas
              untuk melihat alur status cucian.
            </p>
          ) : (
            <div className="space-y-3">
              {daftarPesanan.map((p) => (
                <div
                  key={p.kode}
                  className="border rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                >
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm">{p.kode}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                        {p.status}
                      </span>
                    </div>
                    <p className="text-slate-700 font-medium">
                      {p.mitra.namaToko} ({p.mitra.wilayah}) • {p.beratKg} kg •{" "}
                      {p.metode}
                    </p>
                    <p className="text-slate-500">
                      Pelanggan: {p.namaPelanggan} ({p.noHp}) — {p.alamat}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">
                      Rp {p.totalEstimasi.toLocaleString("id-ID")}
                    </span>
                    {p.status !== "Selesai" && (
                      <button
                        type="button"
                        onClick={() => handleUpdateStatus(p.kode)}
                        className="text-xs bg-slate-900 hover:bg-slate-800 text-white px-3 py-2 rounded-lg"
                      >
                        Simulasi Update Status
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}