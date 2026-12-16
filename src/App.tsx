/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PrototypePage } from './components/PrototypePage';
import { Tugas1Page } from './components/Tugas1Page';
import { Tugas2Page } from './components/Tugas2Page';
import { TEAM_INFO } from './data/nutrigoData';

type ActiveTab = 'tugas1' | 'tugas2' | 'prototype';

const NAV_TABS: { id: ActiveTab; label: string; shortLabel: string }[] = [
  { id: 'tugas1', label: 'Tugas 1: Konsep & JTBD', shortLabel: 'Tugas 1' },
  { id: 'tugas2', label: 'Tugas 2: Pembuktian & Validasi', shortLabel: 'Tugas 2' },
  { id: 'prototype', label: 'Simulasi Prototipe App', shortLabel: 'Prototipe' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('tugas1');
  const [cartCount, setCartCount] = useState<number>(0);
  const [cartTrigger, setCartTrigger] = useState<number>(0);

  const switchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrimaryAction = () => {
    if (activeTab !== 'prototype') {
      switchTab('prototype');
    } else {
      setCartTrigger((c) => c + 1);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {/* Sticky Header — 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              switchTab('tugas1');
            }}
            className="text-xl font-extrabold tracking-tight text-emerald-700 whitespace-nowrap shrink-0"
          >
            NutriGo
          </a>

          {/* Zone 2: 3 Concise Navigation Tabs */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchTab(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-emerald-700 text-emerald-800'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
            >
              {activeTab === 'prototype'
                ? `Keranjang (${cartCount})`
                : 'Simulasi App'}
            </button>
          </div>
        </div>

        {/* Mobile Tab Switcher */}
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-2">
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => switchTab(tab.id)}
                  className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                    isActive
                      ? 'bg-white text-emerald-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Viewport */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        {activeTab === 'tugas1' && (
          <Tugas1Page
            onNavigateToPrototype={() => switchTab('prototype')}
            onNavigateToTugas2={() => switchTab('tugas2')}
          />
        )}
        {activeTab === 'tugas2' && (
          <Tugas2Page onNavigateToPrototype={() => switchTab('prototype')} />
        )}
        {activeTab === 'prototype' && (
          <PrototypePage
            onCartCountChange={setCartCount}
            cartDrawerTrigger={cartTrigger}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-slate-600">
          <div className="space-y-1">
            <p className="font-bold text-slate-900 text-sm">
              {TEAM_INFO.appName} — {TEAM_INFO.subtitle}
            </p>
            <p>{TEAM_INFO.institution}</p>
            <p className="text-slate-500">
              Mata Kuliah: {TEAM_INFO.course} · Dosen Pengampu: {TEAM_INFO.lecturer}
            </p>
          </div>

          <div className="space-y-1 md:text-right tabular-nums">
            <p className="font-semibold text-slate-800">Tim Penyusun ({TEAM_INFO.year})</p>
            {TEAM_INFO.members.map((member) => (
              <p key={member.nim}>
                {member.name} ({member.nim})
              </p>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
