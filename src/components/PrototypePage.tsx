import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  AllergenType,
  DietCategory,
  HealthGoal,
  MENU_CATALOG,
  MenuItem,
  formatRupiah,
} from '../data/nutrigoData';
import { MenuIllustration } from './MenuIllustration';

interface CartItem {
  menu: MenuItem;
  quantity: number;
}

type OrderPlan = 'single' | 'weekly-5' | 'weekly-7';
type DeliverySlot = 'Makan Siang (11.30–12.30)' | 'Makan Malam (18.00–19.00)';
type FulfillmentMode = 'delivery' | 'pickup';
type PaymentMethod = 'E-Wallet / QRIS' | 'Transfer Virtual Account';

interface SimulatedOrder {
  id: string;
  createdAt: string;
  plan: OrderPlan;
  slot: DeliverySlot;
  fulfillment: FulfillmentMode;
  paymentMethod: PaymentMethod;
  address: string;
  note: string;
  items: { name: string; quantity: number; calories: number; protein: number; carbs: number; fat: number; price: number }[];
  totalCaloriesPerDelivery: number;
  totalPrice: number;
  stepIndex: number;
}

interface PrototypePageProps {
  onCartCountChange?: (count: number) => void;
  cartDrawerTrigger?: number;
}

const DIET_CATEGORIES: DietCategory[] = [
  'Semua',
  'Tinggi Protein',
  'Rendah Karbo',
  'Vegetarian',
  'Bebas Gluten',
];

const ALLERGEN_OPTIONS: AllergenType[] = [
  'Kacang',
  'Seafood',
  'Susu/Laktosa',
  'Gluten',
];

const HEALTH_GOALS: { goal: HealthGoal; hint: string }[] = [
  { goal: 'Turunkan Berat Badan', hint: 'Prioritas defisit kalori & serat tinggi' },
  { goal: 'Jaga Berat Badan', hint: 'Makronutrien seimbang & konsisten' },
  { goal: 'Tambah Massa Otot', hint: 'Prioritas tinggi protein ≥ 30g/porsi' },
];

const ORDER_STEPS = [
  'Pesanan Diterima Dapur Mitra',
  'Sedang Disiapkan & Ditimbang Gizi',
  'Dalam Pengantaran Kurir NutriGo',
  'Tiba di Tujuan & Tercatat di Jurnal',
];

const STORAGE_KEY_PROFILE = 'nutrigo_sim_profile_v1';
const STORAGE_KEY_CART = 'nutrigo_sim_cart_v1';
const STORAGE_KEY_ORDER = 'nutrigo_sim_last_order_v1';

export const PrototypePage: React.FC<PrototypePageProps> = ({
  onCartCountChange,
  cartDrawerTrigger,
}) => {
  // 1. Health Profile State
  const [goal, setGoal] = useState<HealthGoal>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (saved) return JSON.parse(saved).goal ?? 'Turunkan Berat Badan';
    } catch {
      // ignore
    }
    return 'Turunkan Berat Badan';
  });

  const [dailyCalories, setDailyCalories] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (saved) return JSON.parse(saved).dailyCalories ?? 1800;
    } catch {
      // ignore
    }
    return 1800;
  });

  const [allergies, setAllergies] = useState<AllergenType[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (saved) return JSON.parse(saved).allergies ?? [];
    } catch {
      // ignore
    }
    return [];
  });

  // 2. Catalog Filter State
  const [selectedDiet, setSelectedDiet] = useState<DietCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideAllergenic, setHideAllergenic] = useState(false);
  const [detailMenu, setDetailMenu] = useState<MenuItem | null>(null);

  // 3. Cart & Subscription State
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CART);
      if (saved) {
        const parsed: { id: string; quantity: number }[] = JSON.parse(saved);
        return parsed
          .map((entry) => {
            const menu = MENU_CATALOG.find((m) => m.id === entry.id);
            return menu ? { menu, quantity: entry.quantity } : null;
          })
          .filter((x): x is CartItem => x !== null);
      }
    } catch {
      // ignore
    }
    return [];
  });

  const [orderPlan, setOrderPlan] = useState<OrderPlan>('weekly-5');
  const [deliverySlot, setDeliverySlot] = useState<DeliverySlot>(
    'Makan Siang (11.30–12.30)'
  );
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('delivery');
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('E-Wallet / QRIS');
  const [address, setAddress] = useState('Jl. Terusan Dieng No. 57, Klojen, Kota Malang');
  const [note, setNote] = useState('Kurangi saus berlebih, kirim tepat jam istirahat.');

  const [lastOrder, setLastOrder] = useState<SimulatedOrder | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ORDER);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  // Persist profile
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_PROFILE,
        JSON.stringify({ goal, dailyCalories, allergies })
      );
    } catch {
      // ignore
    }
  }, [goal, dailyCalories, allergies]);

  // Persist cart & notify header count
  useEffect(() => {
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    onCartCountChange?.(totalCount);
    try {
      localStorage.setItem(
        STORAGE_KEY_CART,
        JSON.stringify(cart.map((c) => ({ id: c.menu.id, quantity: c.quantity })))
      );
    } catch {
      // ignore
    }
  }, [cart, onCartCountChange]);

  // Persist last order
  useEffect(() => {
    try {
      if (lastOrder) {
        localStorage.setItem(STORAGE_KEY_ORDER, JSON.stringify(lastOrder));
      } else {
        localStorage.removeItem(STORAGE_KEY_ORDER);
      }
    } catch {
      // ignore
    }
  }, [lastOrder]);

  // Scroll to cart section when triggered from header button
  useEffect(() => {
    if (cartDrawerTrigger && cartDrawerTrigger > 0) {
      const el = document.getElementById('keranjang-nutrigo');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [cartDrawerTrigger]);

  // Ideal single meal calorie budget (~25% - 33% of daily target)
  const idealMealMin = Math.round(dailyCalories * 0.18);
  const idealMealMax = Math.round(dailyCalories * 0.34);

  const toggleAllergen = (allergen: AllergenType) => {
    setAllergies((prev) =>
      prev.includes(allergen)
        ? prev.filter((a) => a !== allergen)
        : [...prev, allergen]
    );
  };

  const applyAuliaPreset = () => {
    setGoal('Jaga Berat Badan');
    setDailyCalories(1850);
    setAllergies(['Seafood']);
    setFeedbackBanner(
      'Profil Aulia Rosferyn (Mahasiswa Kos Malang · 1.850 kkal/hari · Pantangan Seafood) diterapkan.'
    );
  };

  const evaluateMenuMatch = (menu: MenuItem) => {
    const matchedAllergens = menu.allergens.filter((a) => allergies.includes(a));
    const hasAllergen = matchedAllergens.length > 0;
    const fitsCalories =
      menu.calories >= idealMealMin && menu.calories <= idealMealMax;
    const fitsGoal = menu.recommendedFor.includes(goal);
    const isRecommended = !hasAllergen && fitsCalories && fitsGoal;

    return {
      hasAllergen,
      matchedAllergens,
      fitsCalories,
      fitsGoal,
      isRecommended,
    };
  };

  const filteredMenus = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_CATALOG.filter((menu) => {
      const dietOk =
        selectedDiet === 'Semua' || menu.categories.includes(selectedDiet);
      const searchOk =
        q === '' ||
        menu.name.toLowerCase().includes(q) ||
        menu.kitchen.toLowerCase().includes(q) ||
        menu.description.toLowerCase().includes(q);
      const hasAllergen = menu.allergens.some((a) => allergies.includes(a));
      const allergenOk = !hideAllergenic || !hasAllergen;
      return dietOk && searchOk && allergenOk;
    }).sort((a, b) => {
      const matchA = evaluateMenuMatch(a);
      const matchB = evaluateMenuMatch(b);
      if (matchA.hasAllergen !== matchB.hasAllergen) {
        return matchA.hasAllergen ? 1 : -1;
      }
      if (matchA.isRecommended !== matchB.isRecommended) {
        return matchA.isRecommended ? -1 : 1;
      }
      return b.rating - a.rating;
    });
  }, [selectedDiet, searchQuery, hideAllergenic, allergies, goal, dailyCalories]);

  const addToCart = (menu: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.menu.id === menu.id);
      if (existing) {
        return prev.map((item) =>
          item.menu.id === menu.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { menu, quantity: 1 }];
    });
    setFeedbackBanner(`${menu.name} ditambahkan ke keranjang.`);
  };

  const updateCartQuantity = (menuId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.menu.id === menuId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (menuId: string) => {
    setCart((prev) => prev.filter((item) => item.menu.id !== menuId));
  };

  // Pricing & Calorie Calculations
  const planDays = orderPlan === 'single' ? 1 : orderPlan === 'weekly-5' ? 5 : 7;
  const discountRate =
    orderPlan === 'weekly-7' ? 0.12 : orderPlan === 'weekly-5' ? 0.08 : 0;

  const perDeliveryTotals = useMemo(() => {
    return cart.reduce(
      (acc, item) => {
        acc.calories += item.menu.calories * item.quantity;
        acc.protein += item.menu.protein * item.quantity;
        acc.carbs += item.menu.carbs * item.quantity;
        acc.fat += item.menu.fat * item.quantity;
        acc.subtotal += item.menu.price * item.quantity;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0, subtotal: 0 }
    );
  }, [cart]);

  const grossMenuTotal = perDeliveryTotals.subtotal * planDays;
  const discountAmount = Math.round(grossMenuTotal * discountRate);
  const deliveryFeePerDay =
    fulfillment === 'pickup' || orderPlan === 'weekly-7' ? 0 : 6000;
  const totalDeliveryFee = deliveryFeePerDay * planDays;
  const serviceFee = cart.length > 0 ? 2000 : 0;
  const grandTotal =
    grossMenuTotal - discountAmount + totalDeliveryFee + serviceFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const newOrder: SimulatedOrder = {
      id: `NG-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      plan: orderPlan,
      slot: deliverySlot,
      fulfillment,
      paymentMethod,
      address: fulfillment === 'delivery' ? address : 'Ambil langsung di dapur mitra',
      note,
      items: cart.map((c) => ({
        name: c.menu.name,
        quantity: c.quantity,
        calories: c.menu.calories,
        protein: c.menu.protein,
        carbs: c.menu.carbs,
        fat: c.menu.fat,
        price: c.menu.price,
      })),
      totalCaloriesPerDelivery: perDeliveryTotals.calories,
      totalPrice: grandTotal,
      stepIndex: 0,
    };

    setLastOrder(newOrder);
    setCart([]);
    setFeedbackBanner(
      `Pesanan simulasi ${newOrder.id} berhasil dibuat! Pantau status & jurnal gizi di bawah.`
    );
  };

  const advanceOrderStatus = () => {
    if (!lastOrder) return;
    setLastOrder({
      ...lastOrder,
      stepIndex: Math.min(lastOrder.stepIndex + 1, ORDER_STEPS.length - 1),
    });
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Intro Prototype Header */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-emerald-700">
            Simulasi Prototipe Aplikasi NutriGo · Alur Konsumen Interaktif
          </p>
          <h1
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Atur target kesehatan, temukan menu terverifikasi, dan pesan paket mingguan.
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Simulasi ini mendemonstrasikan solusi prioritas dari Tugas 1 &amp; 2:
            profil target kalori, deteksi pantangan alergen otomatis, label gizi
            terverifikasi ahli gizi, dan langganan mingguan berharga transparan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={applyAuliaPreset}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Gunakan Profil Mahasiswa Sibuk
          </button>
          <button
            type="button"
            onClick={() => {
              setGoal('Turunkan Berat Badan');
              setDailyCalories(1800);
              setAllergies([]);
              setSelectedDiet('Semua');
              setSearchQuery('');
              setHideAllergenic(false);
              setFeedbackBanner('Profil dan filter dikembalikan ke setelan awal.');
            }}
            className="px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      </section>

      {feedbackBanner && (
        <div
          role="status"
          className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 flex items-center justify-between gap-4 text-sm text-emerald-900"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{feedbackBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedbackBanner(null)}
            aria-label="Tutup notifikasi"
            className="text-emerald-700 hover:text-emerald-900 p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 1. Profil Target Kesehatan */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              1. Profil Target Kesehatan &amp; Pantangan
            </h2>
            <p className="text-sm text-slate-600">
              Rekomendasi menu di katalog otomatis menyesuaikan profil yang Anda pilih.
            </p>
          </div>
          <p className="text-xs font-mono text-emerald-700 tabular-nums">
            Rentang ideal per porsi: {idealMealMin}–{idealMealMax} kkal
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Tujuan Kesehatan */}
          <div className="lg:col-span-5 space-y-3">
            <label className="block text-xs font-semibold text-slate-700">
              Tujuan Kesehatan Utama
            </label>
            <div className="space-y-2">
              {HEALTH_GOALS.map((item) => {
                const active = goal === item.goal;
                return (
                  <button
                    key={item.goal}
                    type="button"
                    onClick={() => setGoal(item.goal)}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      active
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{item.goal}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.hint}</p>
                    </div>
                    {active && (
                      <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Kalori Harian */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-baseline justify-between">
              <label
                htmlFor="calorie-range"
                className="text-xs font-semibold text-slate-700"
              >
                Target Kalori Harian
              </label>
              <span className="font-mono text-lg font-bold text-emerald-700 tabular-nums">
                {dailyCalories.toLocaleString('id-ID')} kkal
              </span>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <input
                id="calorie-range"
                type="range"
                min={1500}
                max={2500}
                step={50}
                value={dailyCalories}
                onChange={(e) => setDailyCalories(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
              <div className="flex justify-between text-xs font-mono text-slate-500 tabular-nums">
                <span>1.500 kkal</span>
                <span>2.000 kkal</span>
                <span>2.500 kkal</span>
              </div>
              <div className="pt-2 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                Estimasi jatah makan utama (siang/malam):{' '}
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {idealMealMin}–{idealMealMax} kkal
                </span>{' '}
                per porsi.
              </div>
            </div>
          </div>

          {/* Pantangan / Alergi */}
          <div className="lg:col-span-3 space-y-3">
            <label className="block text-xs font-semibold text-slate-700">
              Pantangan &amp; Alergi Bahan
            </label>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {ALLERGEN_OPTIONS.map((allergen) => {
                const selected = allergies.includes(allergen);
                return (
                  <button
                    key={allergen}
                    type="button"
                    onClick={() => toggleAllergen(allergen)}
                    className={`px-3.5 py-2.5 rounded-xl border text-left text-sm font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      selected
                        ? 'bg-amber-50 border-amber-400 text-amber-950'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span>Hindari {allergen}</span>
                    {selected ? (
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                    ) : (
                      <span className="w-4 h-4 rounded border border-slate-300 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Split: Catalog Left + Cart & Subscription Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* 2. Katalog Menu Sehat & Rekomendasi Otomatis */}
        <section className="xl:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  2. Katalog Menu Sehat Terverifikasi
                </h2>
                <p className="text-sm text-slate-600 tabular-nums">
                  Menampilkan {filteredMenus.length} dari {MENU_CATALOG.length} menu
                  lokal
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari menu atau dapur mitra..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:bg-white"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div
                role="group"
                aria-label="Filter kategori diet"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg"
              >
                {DIET_CATEGORIES.map((category) => {
                  const active = selectedDiet === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedDiet(category)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-emerald-800 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {allergies.length > 0 && (
                <button
                  type="button"
                  onClick={() => setHideAllergenic((v) => !v)}
                  className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    hideAllergenic
                      ? 'bg-amber-50 border-amber-300 text-amber-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {hideAllergenic
                    ? 'Tampilkan Semua Menu'
                    : 'Sembunyikan Menu Beralergen'}
                </button>
              )}
            </div>
          </div>

          {filteredMenus.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
              <p className="text-base font-bold text-slate-900">
                Tidak ada menu yang cocok dengan filter saat ini
              </p>
              <p className="text-sm text-slate-600">
                Coba ubah kata kunci pencarian atau pilih kategori diet “Semua”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDiet('Semua');
                  setSearchQuery('');
                  setHideAllergenic(false);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                Tampilkan Semua Menu
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredMenus.map((menu) => {
                const match = evaluateMenuMatch(menu);
                const inCartQty =
                  cart.find((c) => c.menu.id === menu.id)?.quantity ?? 0;

                return (
                  <article
                    key={menu.id}
                    className={`bg-white border rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 ${
                      match.hasAllergen
                        ? 'border-amber-300'
                        : match.isRecommended
                        ? 'border-emerald-400'
                        : 'border-slate-200'
                    }`}
                  >
                    <div>
                      <MenuIllustration
                        variant={menu.illustrationVariant}
                        name={menu.name}
                      />

                      <div className="p-5 space-y-3">
                        {/* Unboxed metadata line */}
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                            <span>Terverifikasi Ahli Gizi</span>
                          </span>
                          <span className="text-slate-500 tabular-nums">
                            {menu.rating} ({menu.reviewCount})
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-slate-900 leading-snug">
                            {menu.name}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {menu.kitchen} · {menu.categories.join(' / ')}
                          </p>
                        </div>

                        {/* Automatic Target Fit or Allergen Warning */}
                        {match.hasAllergen ? (
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              Mengandung Alergen: {match.matchedAllergens.join(', ')}
                            </span>
                          </div>
                        ) : match.isRecommended ? (
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span>Sesuai Target Kalori &amp; Tujuan Anda</span>
                          </div>
                        ) : (
                          <div className="text-xs text-slate-500">
                            {match.fitsCalories
                              ? 'Kalori sesuai jatah porsi Anda'
                              : `${menu.calories} kkal · porsi ${
                                  menu.calories < idealMealMin ? 'ringan' : 'padat energi'
                                }`}
                          </div>
                        )}

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {menu.description}
                        </p>

                        {/* Nutrition Table Strip */}
                        <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-center">
                          <div>
                            <p className="text-[11px] text-slate-500">Kalori</p>
                            <p className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                              {menu.calories}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-slate-500">Protein</p>
                            <p className="font-mono text-xs font-bold text-emerald-700 tabular-nums">
                              {menu.protein}g
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-slate-500">Karbo</p>
                            <p className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                              {menu.carbs}g
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-slate-500">Lemak</p>
                            <p className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                              {menu.fat}g
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-5 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-slate-500">Harga per porsi</p>
                        <p className="font-mono text-base font-bold text-slate-900 tabular-nums">
                          {formatRupiah(menu.price)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setDetailMenu(menu)}
                          className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
                          title="Lihat detail gizi & bahan"
                          aria-label={`Detail gizi ${menu.name}`}
                        >
                          <Info className="w-4 h-4" />
                        </button>

                        {inCartQty > 0 ? (
                          <div className="inline-flex items-center gap-2 bg-emerald-700 text-white rounded-lg px-2 py-1.5">
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(menu.id, -1)}
                              className="p-0.5 hover:bg-emerald-800 rounded cursor-pointer"
                              aria-label="Kurangi jumlah"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono text-xs font-bold tabular-nums min-w-[16px] text-center">
                              {inCartQty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateCartQuantity(menu.id, 1)}
                              className="p-0.5 hover:bg-emerald-800 rounded cursor-pointer"
                              aria-label="Tambah jumlah"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(menu)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Tambah</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. Keranjang & Paket Langganan Mingguan */}
        <aside
          id="keranjang-nutrigo"
          className="xl:col-span-4 space-y-6 xl:sticky xl:top-24"
        >
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-emerald-700" />
                <h2 className="text-lg font-bold text-slate-900">
                  3. Keranjang &amp; Langganan
                </h2>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                {cart.reduce((s, i) => s + i.quantity, 0)} item
              </span>
            </div>

            {cart.length === 0 ? (
              <div className="py-6 text-center space-y-3 border border-dashed border-slate-200 rounded-xl bg-slate-50/70 px-4">
                <p className="text-sm font-semibold text-slate-800">
                  Keranjang Anda masih kosong
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Pilih menu sehat di sebelah kiri untuk mencoba simulasi beli satuan
                  atau paket langganan mingguan.
                </p>
                <button
                  type="button"
                  onClick={() => addToCart(MENU_CATALOG[0])}
                  className="px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Pilih Menu Rekomendasi Pertama
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-5">
                {/* Itemized Cart List */}
                <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto pr-1">
                  {cart.map(({ menu, quantity }) => (
                    <div
                      key={menu.id}
                      className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {menu.name}
                        </p>
                        <p className="text-xs font-mono text-slate-500 tabular-nums">
                          {menu.calories} kkal · {formatRupiah(menu.price)}/porsi
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(menu.id, -1)}
                          className="w-6 h-6 rounded border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="Kurangi"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs font-bold tabular-nums w-5 text-center">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(menu.id, 1)}
                          className="w-6 h-6 rounded border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="Tambah"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(menu.id)}
                          className="w-6 h-6 rounded text-slate-400 hover:text-rose-600 flex items-center justify-center cursor-pointer"
                          aria-label="Hapus item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Plan Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Mode Pemesanan
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      {
                        id: 'single' as OrderPlan,
                        title: 'Beli Satuan (1 Hari)',
                        sub: 'Cocok untuk coba rasa & porsi',
                      },
                      {
                        id: 'weekly-5' as OrderPlan,
                        title: 'Langganan 5 Hari Kerja (Sen–Jum)',
                        sub: 'Hemat 8% · Jadwal otomatis',
                      },
                      {
                        id: 'weekly-7' as OrderPlan,
                        title: 'Langganan 7 Hari Penuh (Sen–Min)',
                        sub: 'Hemat 12% + Bebas Ongkir',
                      },
                    ].map((plan) => {
                      const active = orderPlan === plan.id;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          onClick={() => setOrderPlan(plan.id)}
                          className={`px-3.5 py-2.5 rounded-xl border text-left transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                            active
                              ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                              : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
                          }`}
                        >
                          <div>
                            <p className="text-xs font-bold">{plan.title}</p>
                            <p className="text-[11px] text-slate-500">{plan.sub}</p>
                          </div>
                          {active && (
                            <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Delivery Slot & Fulfillment */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Jadwal Sesi Makan
                    </label>
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
                      {(
                        [
                          'Makan Siang (11.30–12.30)',
                          'Makan Malam (18.00–19.00)',
                        ] as DeliverySlot[]
                      ).map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setDeliverySlot(slot)}
                          className={`px-2 py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                            deliverySlot === slot
                              ? 'bg-white text-emerald-800 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {slot.startsWith('Makan Siang')
                            ? 'Siang · 11.30'
                            : 'Malam · 18.00'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Metode Pengiriman
                    </label>
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setFulfillment('delivery')}
                        className={`px-2 py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                          fulfillment === 'delivery'
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Antar Kurir
                      </button>
                      <button
                        type="button"
                        onClick={() => setFulfillment('pickup')}
                        className={`px-2 py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                          fulfillment === 'pickup'
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Ambil Sendiri
                      </button>
                    </div>
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="delivery-address"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Alamat Pengantaran
                    </label>
                    <input
                      id="delivery-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:bg-white"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="order-note"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Catatan Khusus Dapur
                  </label>
                  <input
                    id="order-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Contoh: tanpa bawang goreng, pisah sambal..."
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-600 focus:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Pembayaran Digital
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
                    {(
                      ['E-Wallet / QRIS', 'Transfer Virtual Account'] as PaymentMethod[]
                    ).map((pm) => (
                      <button
                        key={pm}
                        type="button"
                        onClick={() => setPaymentMethod(pm)}
                        className={`px-2 py-1.5 text-[11px] font-semibold rounded-md transition-colors cursor-pointer ${
                          paymentMethod === pm
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {pm === 'E-Wallet / QRIS' ? 'QRIS / E-Wallet' : 'Virtual Account'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Transparent Nutrition & Price Summary */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                  <div className="flex items-baseline justify-between border-b border-slate-200 pb-2.5">
                    <span className="font-semibold text-slate-700">
                      Total Gizi per Pengantaran
                    </span>
                    <span className="font-mono font-bold text-emerald-800 tabular-nums">
                      {perDeliveryTotals.calories} kkal ({Math.round((perDeliveryTotals.calories / dailyCalories) * 100)}% target)
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600 font-mono tabular-nums">
                    <span>Protein {perDeliveryTotals.protein}g</span>
                    <span>Karbo {perDeliveryTotals.carbs}g</span>
                    <span>Lemak {perDeliveryTotals.fat}g</span>
                  </div>

                  <div className="pt-2 border-t border-slate-200 space-y-1.5">
                    <div className="flex justify-between text-slate-600">
                      <span>
                        Menu ({formatRupiah(perDeliveryTotals.subtotal)} × {planDays} hari)
                      </span>
                      <span className="font-mono tabular-nums">
                        {formatRupiah(grossMenuTotal)}
                      </span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-700 font-medium">
                        <span>Hemat Paket Langganan</span>
                        <span className="font-mono tabular-nums">
                          -{formatRupiah(discountAmount)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-600">
                      <span>Ongkos Kirim ({planDays}× jadwal)</span>
                      <span className="font-mono tabular-nums">
                        {totalDeliveryFee === 0
                          ? 'Gratis'
                          : formatRupiah(totalDeliveryFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Biaya Layanan Platform</span>
                      <span className="font-mono tabular-nums">
                        {formatRupiah(serviceFee)}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline pt-2 border-t border-slate-200 text-sm font-bold text-slate-900">
                      <span>Total Pembayaran</span>
                      <span className="font-mono text-base text-emerald-700 tabular-nums">
                        {formatRupiah(grandTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Simulasikan Checkout &amp; Jadwalkan
                </button>
              </form>
            )}
          </div>

          {/* Live Order Tracking & Daily Nutrition Journal */}
          {lastOrder && (
            <div className="bg-white border border-emerald-300 rounded-2xl p-6 space-y-5">
              <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    Simulasi Pesanan Aktif
                  </p>
                  <h3 className="font-mono text-base font-bold text-slate-900 tabular-nums">
                    {lastOrder.id}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {lastOrder.createdAt}
                </span>
              </div>

              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    {lastOrder.plan === 'single'
                      ? 'Pesanan Satuan'
                      : lastOrder.plan === 'weekly-5'
                      ? 'Langganan 5 Hari Kerja'
                      : 'Langganan 7 Hari Penuh'}{' '}
                    · {lastOrder.slot}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{lastOrder.address}</span>
                </div>
              </div>

              {/* Order Status Steps */}
              <div className="space-y-2 pt-1">
                {ORDER_STEPS.map((label, idx) => {
                  const done = idx <= lastOrder.stepIndex;
                  const current = idx === lastOrder.stepIndex;
                  return (
                    <div
                      key={label}
                      className={`flex items-center gap-2.5 text-xs ${
                        done ? 'text-slate-900 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center font-mono text-[10px] shrink-0 ${
                          done
                            ? 'bg-emerald-700 text-white'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className={current ? 'text-emerald-800' : ''}>
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 space-y-1">
                <p className="text-xs font-semibold text-emerald-900">
                  Jurnal Asupan Terhubung
                </p>
                <p className="text-xs text-slate-700 tabular-nums">
                  Pesanan ini menyumbang{' '}
                  <span className="font-mono font-bold">
                    {lastOrder.totalCaloriesPerDelivery} kkal
                  </span>{' '}
                  dari target harian Anda (
                  <span className="font-mono">
                    {dailyCalories.toLocaleString('id-ID')} kkal
                  </span>
                  ). Total bayar:{' '}
                  <span className="font-mono font-bold">
                    {formatRupiah(lastOrder.totalPrice)}
                  </span>
                  .
                </p>
              </div>

              <div className="flex items-center gap-2">
                {lastOrder.stepIndex < ORDER_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={advanceOrderStatus}
                    className="flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Simulasikan Tahap Berikutnya
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setLastOrder(null)}
                    className="flex-1 py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Selesai &amp; Bersihkan Riwayat
                  </button>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Menu Nutrition Detail Modal */}
      {detailMenu && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-menu-title"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDetailMenu(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-100">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    Terverifikasi {detailMenu.nutritionistName} ·{' '}
                    {detailMenu.verifiedDate}
                  </span>
                </p>
                <h3
                  id="modal-menu-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {detailMenu.name}
                </h3>
                <p className="text-xs text-slate-500">{detailMenu.kitchen}</p>
              </div>
              <button
                type="button"
                onClick={() => setDetailMenu(null)}
                aria-label="Tutup detail menu"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              <p className="text-sm text-slate-700 leading-relaxed">
                {detailMenu.description}
              </p>

              <div className="grid grid-cols-5 gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-center">
                <div>
                  <p className="text-[11px] text-slate-500">Kalori</p>
                  <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {detailMenu.calories}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Protein</p>
                  <p className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
                    {detailMenu.protein}g
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Karbo</p>
                  <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {detailMenu.carbs}g
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Lemak</p>
                  <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {detailMenu.fat}g
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Serat</p>
                  <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {detailMenu.fiber}g
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900">
                  Komposisi Bahan &amp; Takaran Porsi
                </h4>
                <ul className="space-y-1.5 text-sm text-slate-700">
                  {detailMenu.ingredients.map((ing) => (
                    <li key={ing} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>
                  Alergen:{' '}
                  <strong className="text-slate-900">
                    {detailMenu.allergens.length > 0
                      ? detailMenu.allergens.join(', ')
                      : 'Tidak mengandung alergen umum'}
                  </strong>
                </span>
                <span className="font-mono font-bold text-slate-900 text-sm tabular-nums">
                  {formatRupiah(detailMenu.price)}
                </span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDetailMenu(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(detailMenu);
                  setDetailMenu(null);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
              >
                Tambah ke Keranjang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
