import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, LayoutGrid, Table2 } from 'lucide-react';
import {
  INTERVIEW_QUESTIONS,
  INTERVIEW_RESPONDENTS,
  INTERVIEW_RULES,
  PROBLEM_MEASUREMENT_ASPECTS,
  TEAM_INFO,
  THREE_PROOF_QUESTIONS,
  VALIDATION_CRITERIA,
} from '../data/nutrigoData';

interface Tugas2PageProps {
  onNavigateToPrototype: () => void;
}

export const Tugas2Page: React.FC<Tugas2PageProps> = ({
  onNavigateToPrototype,
}) => {
  const [respondentView, setRespondentView] = useState<'cards' | 'table'>('cards');

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Klasifikasi Business App & 3 Pertanyaan Pembuktian */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium text-emerald-700">
              Tugas 2 · Pembuktian Ide Bisnis &amp; Validasi Pasar · {TEAM_INFO.course}
            </p>
            <h1
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              NutriGo terbukti sebagai Revenue-Owning Product, bukan sekadar Digital Enabler.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Berbeda dari aplikasi kasir atau alat bantu operasional milik restoran
              (<span className="font-semibold text-slate-800">Digital Enabler</span>),
              NutriGo memegang langsung hubungan dengan pelanggan, mengatur alur transaksi,
              dan menciptakan nilai utama lewat kurasi menu terverifikasi serta langganan
              mingguan.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 bg-slate-50 border border-slate-200 rounded-xl p-5">
            <div className="space-y-1">
              <p className="text-xs text-slate-500">Kategori Model</p>
              <p className="text-base font-bold text-emerald-700">
                Revenue-Owning
              </p>
              <p className="text-xs text-slate-600">
                Produk aplikasi menjadi pusat transaksi bisnis.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-slate-500">Status Validasi</p>
              <p className="text-base font-bold text-slate-900 tabular-nums">
                4 / 4 Kriteria Lulus
              </p>
              <p className="text-xs text-slate-600">
                Diukur dari perilaku nyata 5 responden.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          <h2 className="text-lg font-bold text-slate-900">
            Pembuktian dengan Tiga Pertanyaan Inti
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {THREE_PROOF_QUESTIONS.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3"
              >
                <p className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  Pertanyaan 0{idx + 1}
                </p>
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {item.question}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Pengukuran Masalah (4 Aspek Hipotesis) */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-emerald-700">
            01. Pengukuran Masalah (4 Aspek Hipotesis)
          </p>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Mengukur apakah masalah sulitnya makan sehat cukup mendesak untuk dibayar
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROBLEM_MEASUREMENT_ASPECTS.map((item, idx) => (
            <div
              key={item.aspect}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
                <h3 className="text-lg font-bold text-slate-900">{item.aspect}</h3>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  Aspek 0{idx + 1}
                </span>
              </div>
              <div className="space-y-3 text-sm leading-relaxed">
                <div>
                  <p className="text-xs font-semibold text-slate-500 mb-1">
                    Hipotesis Pengukuran
                  </p>
                  <p className="text-slate-700">{item.hypothesis}</p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-semibold text-emerald-700 mb-1">
                    Yang Dibuktikan di Wawancara
                  </p>
                  <p className="text-slate-700">{item.toProve}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Analisis Painkiller vs Vitamin */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-emerald-700">
            02. Analisis Painkiller vs Vitamin
          </p>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Painkiller bagi pengguna yang sudah memiliki tujuan kesehatan spesifik
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-emerald-900">
                Posisi Painkiller (Segmen Prioritas)
              </h3>
              <span className="text-xs font-semibold text-emerald-700">
                Target Utama NutriGo
              </span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Bagi mahasiswa dan pekerja muda yang sudah memiliki tujuan jelas
              (program diet, menjaga berat badan, menambah massa otot, atau memiliki
              pantangan medis) namun terkendala waktu dan ketidakjelasan informasi gizi,
              kegagalan menjaga pola makan langsung menghambat target mereka.
            </p>
            <p className="text-xs font-medium text-emerald-800">
              Terbukti dari pengeluaran nyata Rp150.000–Rp300.000/minggu &amp; 2/5
              responden pernah membayar layanan makanan sehat.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Posisi Vitamin (Segmen Non-Prioritas Awal)
              </h3>
              <span className="text-xs font-medium text-slate-500">
                Belum Mendesak
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Bagi masyarakat umum yang belum peduli pada pola makan teratur atau belum
              punya target kesehatan tertentu, makanan sehat dipandang sekadar
              tambahan yang bagus dimiliki tetapi tidak mendesak untuk dibeli rutin.
            </p>
            <p className="text-xs text-slate-500">
              Karena itu NutriGo memfokuskan akuisisi awal pada segmen sadar tujuan
              kesehatan agar retensi dan kesediaan membayar lebih kuat.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Metode & 6 Pertanyaan Wawancara */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-emerald-700">
            03. Metode &amp; Struktur Wawancara
          </p>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Validasi berbasis pengalaman nyata, bukan pertanyaan pengandaian
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            Target wawancara terdiri dari 5 responden utama berusia 18–30 tahun
            (mahasiswa &amp; pekerja muda) beserta 1 karyawan pembanding (usia 44 tahun)
            untuk menguji konsistensi pola masalah.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              4 Aturan Wawancara Lapangan
            </h3>
            <ul className="space-y-3">
              {INTERVIEW_RULES.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="font-mono text-xs font-semibold text-emerald-700 pt-0.5 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              6 Pertanyaan Inti Wawancara
            </h3>
            <div className="divide-y divide-slate-100">
              {INTERVIEW_QUESTIONS.map((q) => (
                <div
                  key={q.no}
                  className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                      Q{q.no}
                    </span>
                    <p className="text-sm font-medium text-slate-800">{q.question}</p>
                  </div>
                  <span className="text-xs text-slate-500 shrink-0 sm:text-right">
                    {q.focus}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Hasil Wawancara 5 Responden (Toggle Kartu & Tabel) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-emerald-700">
              04. Hasil Wawancara 5 Responden
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Temuan perilaku makan, waktu terpakai, dan anggaran mingguan
            </h2>
          </div>

          <div
            role="group"
            aria-label="Ubah tampilan hasil wawancara"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start"
          >
            <button
              type="button"
              onClick={() => setRespondentView('cards')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                respondentView === 'cards'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Tampilan Kartu</span>
            </button>
            <button
              type="button"
              onClick={() => setRespondentView('table')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                respondentView === 'table'
                  ? 'bg-white text-emerald-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>Tampilan Tabel</span>
            </button>
          </div>
        </div>

        {respondentView === 'cards' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INTERVIEW_RESPONDENTS.map((r) => (
              <div
                key={r.code}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{r.code}</h3>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {r.age} tahun · {r.status}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      R0{r.no}
                    </span>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Masalah yang Dialami
                      </p>
                      <p className="text-slate-700 leading-relaxed mt-0.5">
                        {r.problem}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Upaya Saat Ini
                      </p>
                      <p className="text-slate-700 leading-relaxed mt-0.5">
                        {r.effort}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Kesediaan Membayar
                      </p>
                      <p className="text-slate-700 leading-relaxed mt-0.5">
                        {r.willingness}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="text-slate-500">Biaya / Minggu</p>
                    <p className="font-mono font-semibold text-emerald-800 tabular-nums mt-0.5">
                      {r.weeklySpendLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500">Waktu / Hari</p>
                    <p className="font-mono font-semibold text-slate-800 tabular-nums mt-0.5">
                      {r.dailyTime}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4">Responden</th>
                    <th className="py-3.5 px-4">Masalah yang Dialami</th>
                    <th className="py-3.5 px-4">Cara Mengatasi</th>
                    <th className="py-3.5 px-4 text-right">Biaya/Minggu</th>
                    <th className="py-3.5 px-4 text-right">Waktu/Hari</th>
                    <th className="py-3.5 px-4">Kesediaan Membayar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {INTERVIEW_RESPONDENTS.map((r) => (
                    <tr key={r.code} className="hover:bg-slate-50/70 align-top">
                      <td className="py-4 px-4 whitespace-nowrap">
                        <p className="font-bold text-slate-900">{r.code}</p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {r.age} th · {r.status}
                        </p>
                      </td>
                      <td className="py-4 px-4 min-w-[220px] leading-relaxed">
                        {r.problem}
                      </td>
                      <td className="py-4 px-4 min-w-[180px] leading-relaxed">
                        {r.effort}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs font-semibold text-emerald-800 text-right whitespace-nowrap tabular-nums">
                        {r.weeklySpendLabel}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-slate-800 text-right whitespace-nowrap tabular-nums">
                        {r.dailyTime}
                      </td>
                      <td className="py-4 px-4 min-w-[220px] leading-relaxed">
                        {r.willingness}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* 6. Dashboard Pencapaian Kriteria Validasi */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-emerald-700">
              05. Dashboard Pencapaian Kriteria Validasi
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Seluruh indikator ambang batas berhasil terpenuhi
            </h2>
          </div>
          <p className="text-sm font-semibold text-emerald-700 tabular-nums">
            Kesimpulan: Tervalidasi sebagai Painkiller (4/4 LULUS)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {VALIDATION_CRITERIA.map((item) => {
            const pct = Math.round((item.achievedValue / item.totalSample) * 100);
            const thresholdPct = Math.round(
              (item.thresholdValue / item.totalSample) * 100
            );
            return (
              <div
                key={item.indicator}
                className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.indicator}
                    </h3>
                    <p className="text-xs text-slate-500 tabular-nums">
                      {item.thresholdLabel}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{item.status}</span>
                    </span>
                    <p className="font-mono text-base font-bold text-slate-900 tabular-nums">
                      {item.achievedValue}/{item.totalSample}
                    </p>
                  </div>
                </div>

                {/* Progress bar with threshold marker */}
                <div className="relative h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                  <div
                    title={`Ambang batas minimal ${item.thresholdValue}/${item.totalSample}`}
                    className="absolute top-0 bottom-0 w-0.5 bg-amber-500"
                    style={{ left: `${thresholdPct}%` }}
                  />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{item.note}</p>
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
          <p className="text-sm text-slate-600">
            Fitur prioritas hasil validasi: profil target kesehatan, filter &amp;
            rekomendasi menu, label gizi terverifikasi, dan langganan mingguan
            transparan.
          </p>
          <button
            type="button"
            onClick={onNavigateToPrototype}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Uji di Simulasi Prototipe</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
