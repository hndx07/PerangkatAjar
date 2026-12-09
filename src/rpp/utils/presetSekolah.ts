import type { SchoolIdentity } from '../types';
import { DEFAULT_SCHOOL_IDENTITY } from './sampleData';

/** Berkas logo di folder public/. */
export const LOGO_SMK_MUH_BAWANG = '/logo-smk-muhammadiyah-bawang.png';

/**
 * Data bawaan identitas SMK Muhammadiyah Bawang. Hanya bidang yang pasti yang diisi;
 * alamat, kepala sekolah, dan data guru dibiarkan kosong agar diisi sendiri oleh guru.
 */
export const PRESET_SMK_MUH_BAWANG: SchoolIdentity = {
  ...DEFAULT_SCHOOL_IDENTITY,
  jenjang: 'SMK',
  schoolName: 'SMK Muhammadiyah Bawang',
  kabupaten: 'Batang',
  provinsi: 'Jawa Tengah',
  majelisLine1: 'MAJELIS PENDIDIKAN DASAR DAN MENENGAH',
  majelisLine2: 'PIMPINAN DAERAH MUHAMMADIYAH BATANG',
  tempatPenyusunan: 'Bawang',
  jenisIdGuru: 'NBM',
  jenisIdKepalaSekolah: 'NBM',
  logoSekolah: LOGO_SMK_MUH_BAWANG,
  logoSumber: 'preset',
};

/**
 * Terapkan data bawaan ke identitas yang sedang berjalan tanpa menimpa isian guru
 * (nama guru, mapel, kelas, dst.) yang sudah terisi.
 */
export function terapkanPresetSekolah(current: SchoolIdentity): SchoolIdentity {
  const p = PRESET_SMK_MUH_BAWANG;
  return {
    ...current,
    jenjang: p.jenjang,
    schoolName: p.schoolName,
    kabupaten: p.kabupaten,
    provinsi: p.provinsi,
    majelisLine1: p.majelisLine1,
    majelisLine2: p.majelisLine2,
    tempatPenyusunan: current.tempatPenyusunan || p.tempatPenyusunan,
    jenisIdGuru: p.jenisIdGuru,
    jenisIdKepalaSekolah: p.jenisIdKepalaSekolah,
    logoSekolah: p.logoSekolah,
    logoSumber: p.logoSumber,
    logoKode: '',
  };
}
