/**
 * Lapisan data pengajuan kos. Untuk MVP disimpan di localStorage;
 * saat backend tersedia, cukup ganti isi fungsi-fungsi ini.
 */
import { baca, simpan } from './storage.js';
import { PENGAJUAN_DEMO } from '../data/pengajuan-demo.js';

const KUNCI = 'pengajuan';

/** Urutan tahap pada stepper: indeks tahap yang sedang aktif per status. */
export const INDEKS_TAHAP = { verifikasi: 1, disetujui: 3, 'bukti-terkirim': 4, tayang: 5 };

export function semuaPengajuan() {
  const tersimpan = baca(KUNCI);
  if (tersimpan) return tersimpan;
  simpan(KUNCI, PENGAJUAN_DEMO);
  return [...PENGAJUAN_DEMO];
}

export function cariPengajuan(kode, email) {
  const sama = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
  return semuaPengajuan().find((p) => sama(p.kode, kode) && sama(p.email, email)) ?? null;
}

export function buatPengajuan(data) {
  const daftar = semuaPengajuan();
  const terakhir = Math.max(0, ...daftar.map((p) => Number(p.kode.slice(3)) || 0));
  const baru = { ...data, kode: `KM-${String(terakhir + 1).padStart(4, '0')}`, status: 'verifikasi', dibuat: new Date().toISOString() };
  simpan(KUNCI, [...daftar, baru]);
  return baru;
}

export function perbaruiPengajuan(kode, perubahan) {
  const daftar = semuaPengajuan().map((p) => (p.kode === kode ? { ...p, ...perubahan } : p));
  simpan(KUNCI, daftar);
  return daftar.find((p) => p.kode === kode);
}
