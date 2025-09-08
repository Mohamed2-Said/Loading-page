"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import {
  CheckCircle2,
  Star,
  Rocket,
  Play,
  MessageCircle,
  Shield,
  Zap,
  BarChart4,
  Menu,
  ChevronDown,
  ShoppingCart,
} from "lucide-react";

// ====== Small utilities ======
function classNames(...arr: (string | false | null | undefined)[]) {
  return arr.filter(Boolean).join(" ");
}

// ====== Counter (no extra deps) ======
function Counter({
  to,
  duration = 1.8,
  suffix = "",
}: {
  to: number;
  duration?: number;
  suffix?: string;
}) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const animate = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      setVal(Math.floor(to * (0.5 - 0.5 * Math.cos(Math.PI * p)))); // easeInOut
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return (
    <span>
      {val.toLocaleString()} {suffix}
    </span>
  );
}

// ====== FAQ Item ======
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white/80 backdrop-blur rounded-2xl shadow p-6">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-right"
      >
        <span className="text-lg font-semibold">{q}</span>
        <ChevronDown
          className={classNames("transition-transform", open && "rotate-180")}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        className="overflow-hidden text-gray-600 mt-3"
      >
        <div className="pt-2 leading-7">{a}</div>
      </motion.div>
    </div>
  );
}

// ====== Floating background shapes ======
function FloatingShape({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, scale: 0.6, x: 0, y: 0 }}
      animate={{
        opacity: 0.5,
        scale: [0.9, 1.1, 0.9],
        x: [0, 30, -25, 0],
        y: [0, -20, 25, 0],
      }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      className={classNames(
        "absolute blur-3xl rounded-full mix-blend-screen",
        className
      )}
    />
  );
}

// ====== Section wrapper with reveal ======
function Section({
  id,
  className,
  children,
}: React.PropsWithChildren<{ id?: string; className?: string }>) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.15, once: true });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans text-gray-800 bg-gradient-to-b from-gray-50 via-white to-gray-100 min-h-screen">
      {/* ===== Navbar ===== */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/70 backdrop-blur border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-2 font-extrabold text-xl text-purple-700"
          >
            <Rocket className="w-6 h-6" /> باقتي الذكية
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-purple-700">
              المميزات
            </a>
            <a href="#stats" className="hover:text-purple-700">
              نتائجنا
            </a>
            <a href="#pricing" className="hover:text-purple-700">
              الأسعار
            </a>
            <a href="#faq" className="hover:text-purple-700">
              الأسئلة
            </a>
            <a href="#contact" className="hover:text-purple-700">
              تواصل
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#pricing"
              className="hidden md:inline-block px-4 py-2 rounded-full bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 transition"
            >
              ابدأ الآن
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-black/5"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-black/5 bg-white">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3 text-sm">
              <a href="#features" onClick={() => setMenuOpen(false)}>
                المميزات
              </a>
              <a href="#stats" onClick={() => setMenuOpen(false)}>
                نتائجنا
              </a>
              <a href="#pricing" onClick={() => setMenuOpen(false)}>
                الأسعار
              </a>
              <a href="#faq" onClick={() => setMenuOpen(false)}>
                الأسئلة
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                تواصل
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ===== Hero ===== */}
      <header id="top" className="relative overflow-hidden pt-32 pb-24">
        {/* Animated BG blobs */}
        <FloatingShape className="w-80 h-80 bg-purple-400/50 top-[-40px] left-[-40px]" />
        <FloatingShape className="w-80 h-80 bg-pink-400/50 bottom-[-60px] right-[-20px]" />
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight"
          >
            ضاعف مبيعاتك مع حلول تسويقية{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              ذكية وسريعة
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
          >
            نبني صفحات هبوط مُقنعة ومهيّأة للتحويل والسيو، مع تجربة مستخدم سلسة
            تركز على قرار الشراء.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <a
              href="#pricing"
              className="px-6 py-3 rounded-full bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 transition"
            >
              ابدأ الآن
            </a>
            <a
              href="#video"
              className="px-6 py-3 rounded-full bg-white text-purple-700 font-semibold shadow border border-purple-200 hover:bg-purple-50 transition flex items-center gap-2"
            >
              <Play className="w-5 h-5" /> شاهد كيف نعمل
            </a>
          </motion.div>

          {/* Trust bar */}
          <div className="mt-12 opacity-80">
            <p className="text-sm text-gray-500 mb-4">
              موثوق بنا لدى شركات ومتاجر في المنطقة
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 place-items-center text-gray-400">
              {["ALFA", "MENA SHOP", "NOOR", "BAZAR", "PIXEL"].map((logo) => (
                <div
                  key={logo}
                  className="text-xs md:text-sm font-semibold tracking-widest"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ===== Stats ===== */}
      <Section id="stats" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center bg-white/70 backdrop-blur rounded-3xl p-8 shadow">
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-purple-700">
                <Counter to={1200} />+
              </p>
              <p className="text-sm text-gray-600 mt-1">مشروع مكتمل</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-purple-700">
                <Counter to={3} suffix="x" />
              </p>
              <p className="text-sm text-gray-600 mt-1">متوسط زيادة التحويل</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-purple-700">
                <Counter to={98} suffix="%" />
              </p>
              <p className="text-sm text-gray-600 mt-1">رضا العملاء</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-extrabold text-purple-700">
                <Counter to={7} />
              </p>
              <p className="text-sm text-gray-600 mt-1">سنوات خبرة</p>
            </div>
          </div>
        </div>
      </Section>

      {/* ===== Features ===== */}
      <Section
        id="features"
        className="py-20 bg-gradient-to-b from-white to-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            لماذا تختارنا؟
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            نركز على البيع أولًا، ثم الجماليات. كل عنصر له هدف واضح يقود للزر
            النهائي.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Zap className="w-10 h-10 text-purple-600" />,
                title: "سرعة الإطلاق",
                desc: "نجهز صفحتك خلال وقت قياسي دون التضحية بالجودة.",
              },
              {
                icon: <BarChart4 className="w-10 h-10 text-purple-600" />,
                title: "تحسين التحويل",
                desc: "اختبارات A/B وعناوين مقنعة ومخطط CTA واضح.",
              },
              {
                icon: <Shield className="w-10 h-10 text-purple-600" />,
                title: "SEO + أداء",
                desc: "صفحات خفيفة، متوافقة مع Core Web Vitals ومحركات البحث.",
              },
            ].map((f, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl p-8 shadow-lg text-right"
              >
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-bold text-xl mb-2">{f.title}</h3>
                <p className="text-gray-600 leading-7">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== Video / Mockup ===== */}
      <Section id="video" className="py-20">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
              شاهد كيف نبني صفحة مقنعة
            </h3>
            <p className="text-gray-600 leading-7 mb-6">
              نستخدم سردًا بصريًا بسيطًا: عنوان قوي، قيمة واضحة، إثبات اجتماعي،
              ثم دعوة فعلية مباشرة. هذا ما يجعل الزائر يضغط على زر الشراء.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 text-purple-600" /> نسخ تسويقي
                مبني على بحث الجمهور
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 text-purple-600" /> هيكل UX موجه
                للـ CTA
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-1 text-purple-600" /> متابعة
                وتحليلات واضحة لنتائجك
              </li>
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-black/5">
              <div className="aspect-video bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white">
                <Play className="w-14 h-14 opacity-90" />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ===== Testimonials (scroll-snap) ===== */}
      <Section id="testimonials" className="py-20 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-extrabold text-center mb-10">
            ماذا يقول عملاؤنا؟
          </h3>
          <div className="overflow-x-auto no-scrollbar snap-x snap-mandatory flex gap-6 pb-4">
            {[
              "ضاعفت مبيعاتي 3 مرات خلال شهر واحد – أحمد",
              "تجربة رائعة واستهداف دقيق – سارة",
              "خدمة سريعة ونتائج واضحة من أول أسبوع – خالد",
              "نسخ قوية وCTA واضح خلّى التحويل أعلى – منى",
            ].map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="min-w-[300px] md:min-w-[420px] bg-white p-6 rounded-2xl shadow snap-center"
              >
                <div className="flex items-center gap-2 mb-2">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-7">{t}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== Pricing ===== */}
      <Section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-12">
            اختر الخطة المناسبة لك
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "الأساسية",
                price: 299,
                features: ["هيكل صفحة أساسي", "CTA واحد", "تسليم خلال 3 أيام"],
                cta: "اطلب الخطة الأساسية",
              },
              {
                title: "المميزة",
                price: 499,
                highlight: true,
                features: [
                  "أقسام إضافية + شهادات",
                  "تحسين سيو أساسي",
                  "اختبار A/B أولي",
                ],
                cta: "ابدأ بالخطة المميزة",
              },
              {
                title: "الاحترافية",
                price: 899,
                features: [
                  "كتابة Copy كاملة",
                  "تحليلات وقياس متقدم",
                  "تعديلات غير محدودة لمدة 14 يوم",
                ],
                cta: "انطلق بالاحترافية",
              },
            ].map((plan, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className={classNames(
                  "rounded-3xl p-8 text-right shadow-xl bg-white border",
                  plan.highlight ? "border-purple-600" : "border-transparent"
                )}
              >
                <p className="text-sm font-semibold text-purple-700 mb-2">
                  {plan.highlight ? "الأكثر طلبًا" : ""}
                </p>
                <h4 className="text-2xl font-bold mb-4">{plan.title}</h4>
                <p className="text-5xl font-extrabold text-purple-700 mb-6">
                  {plan.price}
                  <span className="text-lg text-gray-600"> ر.س / شهر</span>
                </p>
                <ul className="space-y-2 mb-8 text-gray-700">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-1 text-purple-600" /> {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 transition"
                >
                  <ShoppingCart className="w-5 h-5" /> {plan.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== FAQ ===== */}
      <Section id="faq" className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-extrabold text-center mb-10">
            الأسئلة الشائعة
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <FAQItem
              q="هل يمكن الإلغاء في أي وقت؟"
              a="نعم، يمكنك الإلغاء أو الترقية بسهولة عبر لوحة التحكم، بدون التزامات طويلة."
            />
            <FAQItem
              q="هل الصفحة متوافقة مع سلة؟"
              a="نلتزم بقيود منصة سلة ونبني مكونات خفيفة وسريعة التحميل ومتوافقة مع السيو."
            />
            <FAQItem
              q="كم يستغرق التسليم؟"
              a="عادة خلال 3–5 أيام للباقة الأساسية، وأسبوع للباقة الاحترافية حسب المحتوى."
            />
            <FAQItem
              q="هل تقدمون كتابة محتوى؟"
              a="نعم، نوفر Copywriting مقنع مع بحث عن قيم العرض والاعتراضات الشائعة."
            />
          </div>
        </div>
      </Section>

      {/* ===== Contact / CTA ===== */}
      <Section id="contact" className="py-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-extrabold mb-4">
            جاهز نطلق صفحتك؟
          </h3>
          <p className="text-gray-600 mb-8">
            ارسل لنا اسم مشروعك وأهدافك وسنرد عليك خلال ساعات بخطة مختصرة وسعر
            واضح.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("تم الإرسال — سنتواصل معك قريبًا ✨");
            }}
            className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow grid gap-4 text-right"
          >
            <input
              required
              placeholder="اسمك"
              className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
            <input
              required
              type="email"
              placeholder="بريدك"
              className="border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
            <textarea
              required
              placeholder="نبذة عن مشروعك وأهداف الصفحة"
              className="border rounded-xl px-4 py-3 h-28 resize-y focus:outline-none focus:ring-2 focus:ring-purple-200"
            />
            <button className="px-6 py-3 rounded-xl bg-purple-600 text-white font-semibold shadow hover:bg-purple-700 transition">
              أرسل الطلب
            </button>
          </form>
          <a
            href="https://wa.me/201000000000"
            target="_blank"
            className="mt-6 inline-flex items-center gap-2 text-purple-700 font-semibold hover:underline"
          >
            <MessageCircle className="w-5 h-5" /> أو تواصل واتساب الآن
          </a>
        </div>
      </Section>

      {/* ===== Footer ===== */}
      <footer className="py-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} باقتي الذكية — كل الحقوق محفوظة
      </footer>
    </div>
  );
}
