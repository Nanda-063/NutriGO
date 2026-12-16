import React, { useState } from 'react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import {
  ACTOR_FEATURE_GROUPS,
  ActorFeatureGroup,
  CONSUMER_PROBLEMS,
  ECOSYSTEM_ACTORS,
  JTBD_LIST,
  JobToBeDone,
  PARTNER_PROBLEMS,
  REVENUE_STREAMS,
  SEVEN_CORE_PROBLEMS,
  TEAM_INFO,
  VALUE_PROPOSITION,
} from '../data/nutrigoData';

interface Tugas1PageProps {
  onNavigateToPrototype: () => void;
  onNavigateToTugas2: () => void;
}

type JtbdFilter = 'Semua' | JobToBeDone['actor'];

export const Tugas1Page: React.FC<Tugas1PageProps> = ({
  onNavigateToPrototype,
  onNavigateToTugas2,
}) => {
  const [selectedActorTab, setSelectedActorTab] =
    useState<ActorFeatureGroup['id']>('konsumen');
  const [jtbdFilter, setJtbdFilter] = useState<JtbdFilter>('Semua');

  const activeFeatureGroup =
    ACTOR_FEATURE_GROUPS.find((g) => g.id === selectedActorTab) ??
    ACTOR_FEATURE_GROUPS[0];

  const filteredJtbd =
    jtbdFilter === 'Semua'
      ? JTBD_LIST
      : JTBD_LIST.filter((item) => item.actor === jtbdFilter);

  return (
    <div className="space-y-16 pb-16">
      {/* 1. Hero & Value Proposition */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-medium tracking-wide text-emerald-700">
                Tugas 1 · Konsep Bisnis &amp; Jobs To Be Done · {TEAM_INFO.course}
              </p>
              <h1
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Makan sehat terukur untuk orang sibuk, tanpa repot menghitung manual.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {TEAM_INFO.subtitle}
              </p>
            </div>

            <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-5 sm:p-6 space-y-2">
              <p className="text-xs font-semibold text-emerald-800">
                Value Proposition NutriGo
              </p>
              <blockquote className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                “{VALUE_PROPOSITION}”
              </blockquote>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onNavigateToPrototype}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Coba Simulasi Prototipe</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNavigateToTugas2}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Lihat Pembuktian Tugas 2</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="text-sm font-semibold text-slate-900">
                Ringkasan Arsitektur Platform
              </h2>
              <div className="divide-y divide-slate-200">
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-slate-600">Segmen Utama</span>
                  <span className="text-sm font-semibold text-slate-900 text-right">
                    Mahasiswa &amp; Pekerja Muda (18–30 th)
                  </span>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-slate-600">Ekosistem Platform</span>
                  <span className="text-sm font-semibold text-slate-900 tabular-nums text-right">
                    5 Pihak Terintegrasi
                  </span>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-slate-600">Model Pendapatan</span>
                  <span className="text-sm font-semibold text-slate-900 tabular-nums text-right">
                    5 Sumber Pendapatan
                  </span>
                </div>
                <div className="py-3 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-slate-600">Jobs To Be Done</span>
                  <span className="text-sm font-semibold text-slate-900 tabular-nums text-right">
                    8 Kebutuhan Tervalidasi
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-1.5 text-xs text-slate-600">
              <p className="font-semibold text-slate-800">Tim Penyusun</p>
              {TEAM_INFO.members.map((m) => (
                <p key={m.nim} className="tabular-nums">
                  {m.name} · <span className="font-mono text-slate-500">{m.nim}</span>
                </p>
              ))}
              <p className="text-slate-500 pt-1">{TEAM_INFO.institution}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Analisis Permasalahan (2 Kolom + 7 Ringkasan Masalah Utama) */}
      <section className="space-y-8">
        <div className="space-y-2">
          <p className="text-xs font-medium text-emerald-700">01. Analisis Permasalahan</p>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Celah dua sisi antara konsumen sibuk dan penyedia makanan sehat lokal
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
            Kesadaran akan pola makan sehat meningkat, namun belum diimbangi kemudahan
            operasional di sisi dapur UMKM maupun transparansi data gizi bagi pembeli.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Sisi Konsumen</h3>
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                4 kendala inti
              </span>
            </div>
            <ul className="space-y-3">
              {CONSUMER_PROBLEMS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="font-mono text-xs font-semibold text-emerald-700 pt-0.5 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Sisi Penyedia Makanan Sehat (UMKM/Katering)
              </h3>
              <span className="text-xs font-medium text-slate-500 tabular-nums">
                4 kendala inti
              </span>
            </div>
            <ul className="space-y-3">
              {PARTNER_PROBLEMS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="font-mono text-xs font-semibold text-amber-700 pt-0.5 tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-bold text-slate-900">
              7 Ringkasan Masalah Utama
            </h3>
            <span className="text-xs text-slate-500">
              Konsumen (1–5) · Penyedia Makanan Sehat (6–7)
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {SEVEN_CORE_PROBLEMS.map((problem) => (
              <div
                key={problem.id}
                className="py-3.5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums shrink-0">
                    {String(problem.id).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {problem.title}
                  </span>
                </div>
                <div className="md:col-span-2 text-xs font-medium text-emerald-700">
                  {problem.actor}
                </div>
                <div className="md:col-span-5 text-sm text-slate-600">
                  {problem.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Ekosistem 5 Pihak Terlibat */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-emerald-700">02. Ekosistem Platform</p>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Lima pihak yang terhubung dalam satu siklus layanan NutriGo
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ECOSYSTEM_ACTORS.map((actor, index) => (
            <div
              key={actor.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <p className="font-mono text-xs text-slate-400 tabular-nums">
                  0{index + 1} · {actor.role}
                </p>
                <h3 className="text-base font-bold text-slate-900">{actor.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {actor.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Fitur Utama per Aktor (Tab Interaktif) */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-emerald-700">03. Fitur Utama per Aktor</p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Kapabilitas spesifik untuk setiap peran pengguna
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter fitur berdasarkan aktor"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start"
          >
            {ACTOR_FEATURE_GROUPS.map((group) => {
              const isActive = group.id === selectedActorTab;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedActorTab(group.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-emerald-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Fitur untuk {activeFeatureGroup.label}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {activeFeatureGroup.tagline}
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
              {activeFeatureGroup.features.length} fitur utama
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeFeatureGroup.features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-lg bg-slate-50/80 border border-slate-100"
              >
                <span className="mt-0.5 w-5 h-5 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <p className="text-sm text-slate-700 leading-relaxed">{feat}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Model Bisnis (5 Sumber Pendapatan) */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-emerald-700">04. Model Bisnis</p>
          <h2
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Lima sumber pendapatan yang menopang keberlanjutan platform
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {REVENUE_STREAMS.map((stream, index) => (
            <div
              key={stream.id}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
            >
              <div className="space-y-1">
                <p className="text-xs font-medium text-emerald-700 tabular-nums">
                  0{index + 1} · {stream.type}
                </p>
                <h3 className="text-base font-bold text-slate-900">{stream.name}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {stream.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. 8 Jobs To Be Done (JTBD 1 – JTBD 8) dengan Filter Aktor */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-emerald-700">
              05. Jobs To Be Done (JTBD 1 – JTBD 8)
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Kebutuhan inti pengguna dalam format situasi, tindakan, dan hasil
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter JTBD berdasarkan aktor"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start"
          >
            {(['Semua', 'Konsumen', 'Mitra Dapur Sehat', 'Ahli Gizi'] as JtbdFilter[]).map(
              (actorOption) => {
                const isActive = jtbdFilter === actorOption;
                const displayLabel =
                  actorOption === 'Mitra Dapur Sehat' ? 'Mitra' : actorOption;
                return (
                  <button
                    key={actorOption}
                    type="button"
                    onClick={() => setJtbdFilter(actorOption)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-emerald-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {displayLabel}
                  </button>
                );
              }
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredJtbd.map((item) => (
            <div
              key={item.code}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-medium text-slate-500">
                    <span className="font-mono font-semibold text-emerald-700">
                      {item.code}
                    </span>{' '}
                    · {item.actor}
                  </p>
                  <h3 className="text-base font-bold text-slate-900">{item.need}</h3>
                </div>
              </div>

              <div className="space-y-2 text-sm leading-relaxed text-slate-700">
                <p>
                  <span className="font-semibold text-slate-900">Ketika</span>{' '}
                  {item.situation.charAt(0).toLowerCase() + item.situation.slice(1)},
                </p>
                <p>
                  <span className="font-semibold text-slate-900">saya ingin</span>{' '}
                  {item.action.charAt(0).toLowerCase() + item.action.slice(1)},
                </p>
                <p>
                  <span className="font-semibold text-emerald-800">sehingga</span>{' '}
                  {item.outcome.charAt(0).toLowerCase() + item.outcome.slice(1)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
