import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Slide Data ────────────────────────────────────────────────────────────────
const SLIDES_COUNT = 27;

// ─── Orb Background ────────────────────────────────────────────────────────────
function OrbBg({ variant = 0 }: { variant?: number }) {
  const configs = [
    // 0 - blue/purple hero
    <>
      <div className="orb orb-blue orb-pulse" style={{ width: 520, height: 520, top: "-10%", right: "-8%" }} />
      <div className="orb orb-purple orb-pulse" style={{ width: 380, height: 380, bottom: "-5%", left: "-5%", animationDelay: "2s" }} />
      <div className="orb orb-cyan" style={{ width: 200, height: 200, top: "40%", left: "30%", animationDelay: "1s", opacity: 0.2 }} />
    </>,
    // 1 - teal/blue
    <>
      <div className="orb orb-cyan orb-pulse" style={{ width: 460, height: 460, top: "-15%", left: "-10%" }} />
      <div className="orb orb-blue orb-pulse" style={{ width: 300, height: 300, bottom: "-8%", right: "-5%", animationDelay: "3s" }} />
    </>,
    // 2 - purple/pink
    <>
      <div className="orb orb-purple orb-pulse" style={{ width: 500, height: 500, bottom: "-10%", right: "-8%" }} />
      <div className="orb orb-pink" style={{ width: 280, height: 280, top: "-5%", left: "-5%", animationDelay: "2s", opacity: 0.3 }} />
    </>,
    // 3 - mixed
    <>
      <div className="orb orb-blue orb-pulse" style={{ width: 350, height: 350, top: "10%", right: "5%" }} />
      <div className="orb orb-cyan orb-pulse" style={{ width: 280, height: 280, bottom: "5%", left: "10%", animationDelay: "1.5s" }} />
      <div className="orb orb-purple" style={{ width: 200, height: 200, top: "50%", left: "40%", animationDelay: "3s", opacity: 0.2 }} />
    </>,
  ];
  return <>{configs[variant % configs.length]}</>;
}

// ─── Grid Background ────────────────────────────────────────────────────────────
function GridBg() {
  return (
    <div
      className="absolute inset-0 grid-bg opacity-60"
      style={{ maskImage: "radial-gradient(ellipse at center, transparent 20%, black 100%)" }}
    />
  );
}

// ─── Loading Screen ─────────────────────────────────────────────────────────────
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 12 + 3;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          gsap.to(ref.current, {
            opacity: 0,
            scale: 1.04,
            duration: 0.6,
            ease: "power2.in",
            onComplete,
          });
        }, 300);
      }
      setProgress(Math.min(current, 100));
    }, 60);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="loading-screen" ref={ref}>
      <div className="orb orb-blue" style={{ width: 400, height: 400, top: "-15%", right: "-10%", opacity: 0.25 }} />
      <div className="orb orb-purple" style={{ width: 300, height: 300, bottom: "-10%", left: "-10%", opacity: 0.2 }} />

      <div style={{ textAlign: "center", position: "relative", zIndex: 10 }}>
        {/* Logo mark */}
        <div
          className="float-anim"
          style={{
            width: 72,
            height: 72,
            margin: "0 auto 20px",
            background: "linear-gradient(135deg, #0ea5e9, #a78bfa)",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 32px rgba(14,165,233,0.3)",
          }}
        >
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M8 18h20M18 8v20M8 8l20 20M28 8L8 28" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", letterSpacing: "0.25em", color: "#94a3b8", marginBottom: 6, fontWeight: 600, textTransform: "uppercase" }}>
          عرض تقديمي تفاعلي
        </div>

        <div
          style={{
            fontFamily: "'IBM Plex Sans Arabic', sans-serif",
            fontSize: "1.4rem",
            fontWeight: 700,
            color: "#1e293b",
            maxWidth: 320,
            lineHeight: 1.4,
            marginBottom: 4,
          }}
        >
          أثر التدقيق الداخلي
        </div>
        <div style={{ fontSize: "0.85rem", color: "#64748b", marginBottom: 28 }}>
          Entreprise Portuaire d'Oran
        </div>

        <div className="loading-bar-track">
          <div className="loading-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div style={{ fontSize: "0.7rem", color: "#94a3b8", marginTop: 10, fontFamily: "'Inter', sans-serif", letterSpacing: "0.05em" }}>
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
}

// ─── Navigation ─────────────────────────────────────────────────────────────────
function Navigation({ current, total, onGo }: { current: number; total: number; onGo: (i: number) => void }) {
  const dots = Array.from({ length: total });
  const groupSize = 5;
  const start = Math.max(0, Math.min(current - 2, total - groupSize));
  const visible = dots.slice(start, start + groupSize);

  return (
    <nav className="nav-pill" style={{ direction: "ltr", gap: 8 }}>
      <button
        onClick={() => onGo(Math.max(0, current - 1))}
        disabled={current === 0}
        style={{
          width: 26,
          height: 26,
          borderRadius: "50%",
          border: "none",
          background: current === 0 ? "rgba(14,165,233,0.08)" : "rgba(14,165,233,0.15)",
          cursor: current === 0 ? "default" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s",
          flexShrink: 0,
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M6 2L4 5L6 8" stroke={current === 0 ? "#cbd5e1" : "#0ea5e9"} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {visible.map((_, i) => {
        const idx = start + i;
        return (
          <button
            key={idx}
            onClick={() => onGo(idx)}
            className={`nav-dot ${idx === current ? "active" : ""}`}
            title={`الشريحة ${idx + 1}`}
            style={{ background: idx === current ? "#0ea5e9" : "rgba(14,165,233,0.2)" }}
          />
        );
      })}

      <button
        onClick={() => onGo(Math.min(total - 1, current + 1))}
        disabled={current === total - 1}
        style={{
          width: 26,
          height: 26,
          borderRadius: "50%",
          border: "none",
          background: current === total - 1 ? "rgba(14,165,233,0.08)" : "rgba(14,165,233,0.15)",
          cursor: current === total - 1 ? "default" : "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s",
          flexShrink: 0,
        }}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M4 2L6 5L4 8" stroke={current === total - 1 ? "#cbd5e1" : "#0ea5e9"} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "0.7rem", color: "#94a3b8", marginRight: 4 }}>
        {current + 1}/{total}
      </span>
    </nav>
  );
}

// ─── Progress Bar ────────────────────────────────────────────────────────────────
function ProgressBar({ pct }: { pct: number }) {
  return <div className="progress-bar" style={{ width: `${pct}%` }} />;
}

// ─── Scroll Indicator ────────────────────────────────────────────────────────────
function ScrollIndicator() {
  return (
    <div className="scroll-indicator" style={{ direction: "ltr" }}>
      <div
        style={{
          width: 22,
          height: 36,
          border: "2px solid rgba(14,165,233,0.3)",
          borderRadius: 11,
          display: "flex",
          justifyContent: "center",
          paddingTop: 6,
        }}
      >
        <div
          style={{
            width: 3,
            height: 8,
            background: "#0ea5e9",
            borderRadius: 999,
            animation: "float 1.6s ease-in-out infinite",
          }}
        />
      </div>
      <span style={{ fontSize: "0.62rem", letterSpacing: "0.15em", color: "#94a3b8", fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
        SCROLL
      </span>
    </div>
  );
}

// ─── Section Wrapper ─────────────────────────────────────────────────────────────
function Section({
  id,
  bg = "from-slate-50 to-sky-50",
  children,
  orbVariant = 0,
  showGrid = false,
}: {
  id: string;
  bg?: string;
  children: React.ReactNode;
  orbVariant?: number;
  showGrid?: boolean;
}) {
  return (
    <section
      id={id}
      className={`slide-section bg-gradient-to-br ${bg}`}
      style={{ minHeight: "100vh" }}
    >
      {showGrid && <GridBg />}
      <OrbBg variant={orbVariant} />
      {children}
    </section>
  );
}

// ─── Individual Slides ───────────────────────────────────────────────────────────

// Slide 1 — Title
function Slide1() {
  return (
    <Section id="slide-1" bg="from-sky-50 via-white to-violet-50" showGrid>
      <div className="slide-content" style={{ textAlign: "center" }}>
        {/* Badge */}
        <div className="reveal-up" style={{ marginBottom: 24 }}>
          <span className="chip chip-blue">السنة الجامعية 2025 / 2026</span>
        </div>

        {/* Main icon */}
        <div className="reveal-scale float-anim" style={{ marginBottom: 28 }}>
          <div
            style={{
              width: 100,
              height: 100,
              margin: "0 auto",
              background: "linear-gradient(135deg, #0ea5e9, #7c3aed)",
              borderRadius: 28,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 16px 48px rgba(14,165,233,0.3), 0 4px 16px rgba(124,58,237,0.2)",
            }}
          >
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M12 36V24M20 36V18M28 36V12M36 36V20" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="36" cy="12" r="4" fill="white" opacity="0.8" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.6rem, 4vw, 2.8rem)", fontWeight: 800, lineHeight: 1.3, marginBottom: 16, maxWidth: 700, margin: "0 auto 16px" }}>
          أثر التدقيق الداخلي في تحسين الأداء المالي في المؤسسة الاقتصادية
        </h1>

        {/* Subtitle */}
        <div className="reveal-up glass-card" style={{ display: "inline-block", padding: "10px 24px", marginTop: 20, marginBottom: 20 }}>
          <p style={{ color: "#64748b", fontSize: "1rem", fontWeight: 500 }}>
            دراسة حالة — Entreprise Portuaire d'Oran (EPO)
          </p>
        </div>

        {/* Info grid */}
        <div className="reveal-up" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
          {[
            { label: "إعداد الطالب", value: "ماضي محمد الهادي" },
            { label: "المؤسسة", value: "EPO — ميناء وهران" },
            { label: "السنة الجامعية", value: "2025 / 2026" },
          ].map((item) => (
            <div key={item.label} className="glass-card hover-lift" style={{ padding: "16px 24px", textAlign: "center", minWidth: 160 }}>
              <div style={{ fontSize: "0.65rem", letterSpacing: "0.1em", color: "#94a3b8", fontWeight: 600, fontFamily: "'Inter', sans-serif", marginBottom: 4, textTransform: "uppercase" }}>
                {item.label}
              </div>
              <div style={{ fontWeight: 700, color: "#1e293b", fontSize: "0.95rem" }}>{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 2 — Introduction
function Slide2() {
  return (
    <Section id="slide-2" bg="from-white to-sky-50" orbVariant={1}>
      <div className="slide-content">
        <span className="section-badge">02 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-teal">إطار الدراسة</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", fontWeight: 800, marginBottom: 24 }}>
          تقديم
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div className="reveal-up glass-card" style={{ padding: "32px 36px", maxWidth: 760 }}>
          <p style={{ fontSize: "clamp(0.95rem, 2vw, 1.12rem)", lineHeight: 2, color: "#334155", fontWeight: 400 }}>
            في ظل التحولات الاقتصادية المتسارعة وتزايد حدة المنافسة، أصبحت المؤسسات الاقتصادية تواجه تحديات متزايدة تهدد استمراريتها، وباتت قدرتها على البقاء وتحقيق أهدافها مرهونة بكفاءة أدائها المالي.
          </p>
          <div style={{ marginTop: 20, padding: "16px 20px", background: "linear-gradient(135deg, rgba(14,165,233,0.06), rgba(139,92,246,0.06))", borderRadius: 12, borderRight: "3px solid #0ea5e9" }}>
            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "#475569", fontWeight: 500 }}>
              ومن هنا برزت الحاجة إلى <strong style={{ color: "#0284c7" }}>التدقيق الداخلي</strong> كأداة محورية لتعزيز الحوكمة، وحماية أصول المؤسسة، وتقييم نظام الرقابة الداخلية.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 3 — Importance
function Slide3() {
  const points = [
    { icon: "🔍", text: "التدقيق الداخلي آلية أساسية في كشف حالات الغش والتلاعب وتعزيز الشفافية في التقارير المالية." },
    { icon: "🛡️", text: "يمثّل أداة رقابية تضمن الالتزام بالسياسات والأنظمة المعتمدة داخل المؤسسة." },
    { icon: "📊", text: "يساهم في تقييم فعالية نظام الرقابة الداخلية وتقليص المخاطر." },
    { icon: "💡", text: "التوصيات الصادرة عن المدقق الداخلي تخلق قيمة مضافة وتدعم تحقيق الأهداف الاستراتيجية." },
    { icon: "📈", text: "الأداء المالي مؤشر حيوي لقياس كفاءة المؤسسة في بلوغ أهدافها." },
  ];
  return (
    <Section id="slide-3" bg="from-violet-50 via-white to-sky-50" orbVariant={2}>
      <div className="slide-content">
        <span className="section-badge">03 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">أهمية الموضوع</span>
        </div>
        <h2 className="reveal-up gradient-text-purple" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", fontWeight: 800, marginBottom: 24 }}>
          لماذا التدقيق الداخلي؟
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28, background: "linear-gradient(90deg, #7c3aed, #ec4899)" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 780 }}>
          {points.map((p, i) => (
            <div key={i} className="reveal-up glass-card-darker hover-lift" style={{ padding: "18px 22px", display: "flex", alignItems: "flex-start", gap: 16, animationDelay: `${i * 0.1}s` }}>
              <div style={{ fontSize: "1.5rem", flexShrink: 0, marginTop: 2 }}>{p.icon}</div>
              <p style={{ color: "#334155", lineHeight: 1.75, fontSize: "0.95rem" }}>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 4 — Outline
function Slide4() {
  const items = [
    "المقدمة العامة (الإشكالية، الأسئلة الفرعية، الفرضيات)",
    "هيكل الدراسة",
    "ملخص الفصل الأول: الإطار النظري للتدقيق الداخلي",
    "ملخص الفصل الثاني: الأداء المالي في المؤسسات الاقتصادية",
    "منهجية الدراسة الميدانية",
    "تقديم مؤسسة ميناء وهران",
    "أهم النتائج المتوصل إليها",
    "اختبار صحة الفرضيات",
    "الخاتمة",
    "معوقات الدراسة وآفاق البحث المستقبلية",
  ];
  return (
    <Section id="slide-4" bg="from-sky-50 via-white to-cyan-50" orbVariant={3} showGrid>
      <div className="slide-content">
        <span className="section-badge">04 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">خطة العرض</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", fontWeight: 800, marginBottom: 24 }}>
          محاور العرض
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12, maxWidth: 900 }}>
          {items.map((item, i) => (
            <div key={i} className="reveal-up glass-card hover-lift" style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #0ea5e9, #7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "0.7rem",
                  fontWeight: 800,
                  color: "white",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <span style={{ fontSize: "0.88rem", color: "#334155", lineHeight: 1.5 }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 5 — Introduction / Problem
function Slide5() {
  return (
    <Section id="slide-5" bg="from-white via-sky-50 to-violet-50" orbVariant={0}>
      <div className="slide-content">
        <span className="section-badge">05 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">المقدمة</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", fontWeight: 800, marginBottom: 24 }}>
          التمهيد والإشكالية
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ maxWidth: 800, display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="reveal-up glass-card" style={{ padding: "28px 32px" }}>
            <h3 style={{ fontWeight: 700, color: "#0284c7", marginBottom: 12, fontSize: "1rem" }}>التمهيد</h3>
            <p style={{ lineHeight: 2, color: "#475569", fontSize: "0.95rem" }}>
              تُعد المؤسسة نواة النشاط الاقتصادي، ومع تسارع التحولات في بيئة الأعمال والانتقال نحو اقتصاد قائم على المنافسة، أصبحت المؤسسات تواجه تحديات تهدد استمراريتها.
            </p>
          </div>

          <div className="reveal-up glass-card" style={{ padding: "28px 32px", background: "linear-gradient(135deg, rgba(14,165,233,0.08), rgba(139,92,246,0.08))" }}>
            <h3 style={{ fontWeight: 800, color: "#7c3aed", marginBottom: 16, fontSize: "1.05rem" }}>
              ⚡ الإشكالية الرئيسية
            </h3>
            <div style={{ background: "rgba(255,255,255,0.8)", borderRadius: 12, padding: "20px 24px", borderRight: "4px solid #0ea5e9" }}>
              <p style={{ fontSize: "1.05rem", fontWeight: 600, color: "#1e293b", lineHeight: 1.8, fontStyle: "italic" }}>
                «هل يساهم التدقيق الداخلي في تحسين الأداء المالي في المؤسسة الاقتصادية؟»
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 6 — Sub-questions
function Slide6() {
  const questions = [
    "ما المقصود بالتدقيق الداخلي؟",
    "ما المقصود بالأداء المالي؟",
    "ما طبيعة العلاقة بين التدقيق الداخلي والأداء المالي في المؤسسة؟",
    "كيف يؤثر التدقيق الداخلي على الأداء المالي في مؤسسة ميناء وهران؟",
  ];
  return (
    <Section id="slide-6" bg="from-cyan-50 via-white to-sky-50" orbVariant={1}>
      <div className="slide-content">
        <span className="section-badge">06 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-teal">الأسئلة الفرعية</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", fontWeight: 800, marginBottom: 24 }}>
          تساؤلات الدراسة
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 36 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 780 }}>
          {questions.map((q, i) => (
            <div key={i} className="reveal-up glass-card hover-lift" style={{ padding: "22px 28px", display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #0ea5e9, #22d3ee)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 4px 12px rgba(14,165,233,0.25)",
                }}
              >
                <span style={{ fontWeight: 800, color: "white", fontSize: "0.9rem", fontFamily: "'Inter', sans-serif" }}>
                  {String.fromCharCode(0x30 + i + 1)}
                </span>
              </div>
              <p style={{ color: "#334155", lineHeight: 1.7, fontSize: "0.98rem", fontWeight: 500 }}>
                {q}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 7 — Hypotheses
function Slide7() {
  const hyps = [
    "يساهم التدقيق الداخلي في تعزيز فعالية نظام الرقابة الداخلية داخل المؤسسة.",
    "يساهم التدقيق الداخلي في تقليص الأخطاء والتجاوزات المالية.",
    "يساهم التدقيق الداخلي في ترشيد التكاليف وتحسين استخدام الموارد.",
    "يساهم التدقيق الداخلي في تحسين جودة المعلومات المالية واتخاذ القرارات.",
  ];
  return (
    <Section id="slide-7" bg="from-violet-50 via-white to-purple-50" orbVariant={2}>
      <div className="slide-content">
        <span className="section-badge">07 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">فرضيات الدراسة</span>
        </div>
        <h2 className="reveal-up gradient-text-purple" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", fontWeight: 800, marginBottom: 24 }}>
          الفرضيات
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 24, background: "linear-gradient(90deg, #7c3aed, #ec4899)" }} />

        {/* Main hypothesis */}
        <div className="reveal-up glass-card" style={{ padding: "20px 24px", marginBottom: 20, maxWidth: 800, background: "linear-gradient(135deg, rgba(124,58,237,0.06), rgba(236,72,153,0.04))" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#7c3aed", letterSpacing: "0.1em", marginBottom: 8, fontFamily: "'Inter', sans-serif" }}>
            الفرضية الرئيسية
          </div>
          <p style={{ fontWeight: 700, color: "#1e293b", fontSize: "1rem", lineHeight: 1.7 }}>
            يساهم التدقيق الداخلي في تحسين الأداء المالي في المؤسسة الاقتصادية.
          </p>
        </div>

        {/* Sub-hypotheses */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 800 }}>
          {hyps.map((h, i) => (
            <div key={i} className="reveal-up hypothesis-card" style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  color: "white",
                  fontFamily: "'Inter', sans-serif",
                  marginTop: 2,
                }}
              >
                {i + 1}
              </div>
              <p style={{ color: "#475569", lineHeight: 1.7, fontSize: "0.92rem" }}>{h}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 8 — Structure Ch1
function Slide8() {
  return (
    <Section id="slide-8" bg="from-sky-50 via-white to-cyan-50" orbVariant={3} showGrid>
      <div className="slide-content">
        <span className="section-badge">08 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">هيكل الدراسة</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3.5vw, 2.2rem)", fontWeight: 800, marginBottom: 8 }}>
          الفصل الأول
        </h2>
        <p className="reveal-up" style={{ color: "#64748b", fontWeight: 600, marginBottom: 24, fontSize: "1.05rem" }}>
          الإطار النظري للتدقيق الداخلي
        </p>
        <div className="accent-line reveal-up" style={{ marginBottom: 32 }} />

        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", maxWidth: 860 }}>
          {[
            { num: "01", title: "المبحث الأول", sub: "ماهية التدقيق الداخلي", color: "#0ea5e9" },
            { num: "02", title: "المبحث الثاني", sub: "خدمات ومعايير وأدوات التدقيق الداخلي", color: "#7c3aed" },
            { num: "03", title: "المبحث الثالث", sub: "مراحل سير مهنة التدقيق الداخلي", color: "#10b981" },
          ].map((item) => (
            <div key={item.num} className="reveal-up glass-card hover-lift" style={{ flex: "1 1 220px", padding: "28px 24px" }}>
              <div style={{ fontSize: "2.5rem", fontWeight: 900, color: item.color, opacity: 0.15, fontFamily: "'Inter', sans-serif", lineHeight: 1, marginBottom: 8 }}>
                {item.num}
              </div>
              <div style={{ fontWeight: 700, color: "#1e293b", marginBottom: 6 }}>{item.title}</div>
              <div style={{ color: "#64748b", fontSize: "0.9rem", lineHeight: 1.6 }}>{item.sub}</div>
              <div style={{ marginTop: 16, width: 36, height: 3, background: item.color, borderRadius: 999 }} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 9 — Structure Ch2 & Ch3
function Slide9() {
  return (
    <Section id="slide-9" bg="from-white via-violet-50 to-sky-50" orbVariant={0}>
      <div className="slide-content">
        <span className="section-badge">09 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">هيكل الدراسة</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 860 }}>
          {/* Chapter 2 */}
          <div className="reveal-up glass-card" style={{ padding: "28px 32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #0ea5e9, #22d3ee)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "white", fontWeight: 800, fontSize: "0.85rem", fontFamily: "'Inter', sans-serif" }}>02</span>
              </div>
              <div>
                <div style={{ fontWeight: 800, color: "#1e293b", fontSize: "1rem" }}>الفصل الثاني</div>
                <div style={{ color: "#64748b", fontSize: "0.85rem" }}>الأداء المالي في المؤسسات الاقتصادية</div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["الإطار النظري للأداء المالي", "تقييم الأداء المالي", "مساهمة التدقيق الداخلي في تحسين الأداء المالي"].map((s) => (
                <span key={s} className="chip chip-blue">{s}</span>
              ))}
            </div>
          </div>

          {/* Chapter 3 */}
          <div className="reveal-up glass-card" style={{ padding: "28px 32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #7c3aed, #a78bfa)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "white", fontWeight: 800, fontSize: "0.85rem", fontFamily: "'Inter', sans-serif" }}>03</span>
              </div>
              <div>
                <div style={{ fontWeight: 800, color: "#1e293b", fontSize: "1rem" }}>الفصل الثالث</div>
                <div style={{ color: "#64748b", fontSize: "0.85rem" }}>دراسة ميدانية بمؤسسة ميناء وهران</div>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["تقديم عام للمؤسسة", "منهجية الدراسة وعرض نتائج المقابلة", "مناقشة وتحليل النتائج"].map((s) => (
                <span key={s} className="chip chip-purple">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 10 — Ch1 Summary
function Slide10() {
  return (
    <Section id="slide-10" bg="from-sky-50 via-white to-violet-50" orbVariant={1}>
      <div className="slide-content">
        <span className="section-badge">10 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">ملخص الفصل الأول</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          الإطار النظري للتدقيق الداخلي
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16, maxWidth: 880 }}>
          {[
            { icon: "📅", title: "النشأة والتطور", desc: "يعود تطوره إلى الأزمة الاقتصادية لسنة 1929" },
            { icon: "🎯", title: "المفهوم", desc: "نشاط مستقل وموضوعي تنشئه الإدارة لتقييم العمليات داخل المؤسسة" },
            { icon: "✅", title: "الخدمات", desc: "خدمات تأكيدية واستشارية" },
            { icon: "📋", title: "المعايير", desc: "المعايير الدولية الصادرة عن معهد المدققين الداخليين (IIA)" },
            { icon: "🔧", title: "الأدوات", desc: "مصفوفة المخاطر وقوائم الاستقصاء" },
            { icon: "⚙️", title: "المراحل", desc: "التخطيط، التنفيذ، إعداد التقرير ومتابعة التوصيات" },
          ].map((item) => (
            <div key={item.title} className="reveal-up glass-card-darker hover-lift" style={{ padding: "22px 20px" }}>
              <div style={{ fontSize: "1.6rem", marginBottom: 10 }}>{item.icon}</div>
              <div style={{ fontWeight: 700, color: "#0284c7", marginBottom: 6, fontSize: "0.95rem" }}>{item.title}</div>
              <p style={{ color: "#475569", fontSize: "0.88rem", lineHeight: 1.65 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 11 — Ch1 Summary Continued
function Slide11() {
  return (
    <Section id="slide-11" bg="from-white via-sky-50 to-cyan-50" orbVariant={3}>
      <div className="slide-content">
        <span className="section-badge">11 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">ملخص الفصل الأول — تابع</span>
        </div>

        {/* Three phases */}
        <div className="reveal-up glass-card" style={{ padding: "32px", maxWidth: 780, marginBottom: 24 }}>
          <h3 style={{ fontWeight: 800, color: "#1e293b", marginBottom: 20, fontSize: "1.05rem" }}>مراحل عملية التدقيق الثلاث</h3>
          <div style={{ display: "flex", gap: 0, position: "relative" }}>
            {[
              { step: "01", label: "التخطيط", color: "#0ea5e9" },
              { step: "02", label: "التنفيذ", color: "#7c3aed" },
              { step: "03", label: "إعداد التقرير ومتابعة التوصيات", color: "#10b981" },
            ].map((s, i) => (
              <div key={i} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: s.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                    boxShadow: `0 4px 16px ${s.color}40`,
                    fontWeight: 800,
                    color: "white",
                    fontSize: "1rem",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {s.step}
                </div>
                {i < 2 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 28,
                      right: "-20%",
                      width: "40%",
                      height: 2,
                      background: "linear-gradient(90deg, #cbd5e1, #94a3b8)",
                    }}
                  />
                )}
                <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "#334155" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Conclusion */}
        <div className="reveal-up glass-card" style={{ padding: "24px 28px", maxWidth: 780, background: "linear-gradient(135deg, rgba(14,165,233,0.06), rgba(139,92,246,0.06))" }}>
          <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#0284c7", letterSpacing: "0.1em", marginBottom: 10, fontFamily: "'Inter', sans-serif" }}>
            الخلاصة
          </div>
          <p style={{ color: "#334155", lineHeight: 1.85, fontSize: "0.95rem" }}>
            التدقيق الداخلي وظيفة محورية مستقلة، يمارسها مدقق مؤهل وفق منهجية علمية، تُعدّ أداة أساسية لحماية أصول المؤسسة، وتعزيز كفاءة الأداء، ودعم نظام الرقابة الداخلية.
          </p>
        </div>
      </div>
    </Section>
  );
}

// Slide 12 — Ch2 Summary
function Slide12() {
  const indicators = ["مؤشرات السيولة", "مؤشرات المردودية (ROA – ROE)", "مؤشرات النشاط", "مؤشرات المديونية", "المعايير المعتمدة في التقييم"];
  return (
    <Section id="slide-12" bg="from-purple-50 via-white to-violet-50" orbVariant={2}>
      <div className="slide-content">
        <span className="section-badge">12 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">ملخص الفصل الثاني</span>
        </div>
        <h2 className="reveal-up gradient-text-purple" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          الأداء المالي في المؤسسات الاقتصادية
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28, background: "linear-gradient(90deg, #7c3aed, #ec4899)" }} />

        <div style={{ maxWidth: 860, display: "flex", gap: 20, flexWrap: "wrap" }}>
          <div className="reveal-up glass-card" style={{ flex: "1 1 300px", padding: "24px 28px" }}>
            <h3 style={{ fontWeight: 700, color: "#7c3aed", marginBottom: 12, fontSize: "0.95rem" }}>مفهوم الأداء المالي</h3>
            <p style={{ color: "#475569", lineHeight: 1.8, fontSize: "0.9rem" }}>
              ترجمة كمية لمدى نجاح المؤسسة في تحقيق أهدافها من حيث الأهمية والخصائص.
            </p>
          </div>

          <div className="reveal-up glass-card" style={{ flex: "1 1 300px", padding: "24px 28px" }}>
            <h3 style={{ fontWeight: 700, color: "#0284c7", marginBottom: 14, fontSize: "0.95rem" }}>مؤشرات التقييم</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {indicators.map((ind, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: i % 2 === 0 ? "#0ea5e9" : "#a78bfa", flexShrink: 0 }} />
                  <span style={{ color: "#334155", fontSize: "0.88rem" }}>{ind}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 13 — Ch2 Summary Continued
function Slide13() {
  const channels = [
    { icon: "🛡️", text: "تعزيز الرقابة الداخلية", color: "#0ea5e9" },
    { icon: "🔎", text: "الكشف المبكر عن الانحرافات", color: "#7c3aed" },
    { icon: "💰", text: "ترشيد التكاليف", color: "#10b981" },
    { icon: "📊", text: "تحسين جودة المعلومات المالية", color: "#f59e0b" },
  ];
  return (
    <Section id="slide-13" bg="from-violet-50 via-white to-sky-50" orbVariant={0}>
      <div className="slide-content">
        <span className="section-badge">13 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">ملخص الفصل الثاني — تابع</span>
        </div>
        <h2 className="reveal-up" style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)", fontWeight: 800, color: "#1e293b", marginBottom: 24 }}>
          العلاقة التكاملية بين التدقيق الداخلي والأداء المالي
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, maxWidth: 860 }}>
          {channels.map((c, i) => (
            <div key={i} className="reveal-up glass-card hover-lift" style={{ padding: "28px 20px", textAlign: "center" }}>
              <div style={{ fontSize: "2.2rem", marginBottom: 12 }}>{c.icon}</div>
              <div style={{ fontWeight: 700, color: c.color, fontSize: "0.92rem", lineHeight: 1.5 }}>{c.text}</div>
            </div>
          ))}
        </div>

        <div className="reveal-up glass-card" style={{ padding: "24px 28px", maxWidth: 860, marginTop: 20, background: "linear-gradient(135deg, rgba(14,165,233,0.06), rgba(139,92,246,0.06))" }}>
          <p style={{ color: "#334155", lineHeight: 1.85, fontSize: "0.93rem" }}>
            التدقيق الداخلي أداة فعالة في تحسين الأداء المالي، عبر تقديم التوصيات ومساعدة الإدارة في مواجهة المخاطر، وترشيد استخدام الموارد، ودعم الحوكمة.
          </p>
        </div>
      </div>
    </Section>
  );
}

// Slide 14 — Methodology
function Slide14() {
  return (
    <Section id="slide-14" bg="from-sky-50 via-white to-cyan-50" orbVariant={1} showGrid>
      <div className="slide-content">
        <span className="section-badge">14 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-teal">منهجية الدراسة</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          المنهج والإطار الزماني والمكاني
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16, maxWidth: 900 }}>
          {[
            {
              title: "المنهج النظري",
              desc: "المنهج الوصفي التحليلي في الجانب النظري",
              icon: "📚",
              color: "#0ea5e9",
            },
            {
              title: "المنهج التطبيقي",
              desc: "منهج دراسة الحالة في الجانب التطبيقي",
              icon: "🔬",
              color: "#7c3aed",
            },
            {
              title: "الحدود المكانية",
              desc: "المديرية العامة لمؤسسة ميناء وهران — مديرية التدقيق الداخلي",
              icon: "📍",
              color: "#10b981",
            },
            {
              title: "الحدود الزمانية",
              desc: "النظري: ديسمبر 2025 → أفريل 2026\nالتطبيقي: 05 → 09 أفريل 2026",
              icon: "📅",
              color: "#f59e0b",
            },
          ].map((item) => (
            <div key={item.title} className="reveal-up glass-card hover-lift" style={{ padding: "24px 20px" }}>
              <div style={{ fontSize: "1.8rem", marginBottom: 10 }}>{item.icon}</div>
              <div style={{ fontWeight: 700, color: item.color, marginBottom: 8 }}>{item.title}</div>
              <p style={{ color: "#475569", fontSize: "0.88rem", lineHeight: 1.7, whiteSpace: "pre-line" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 15 — Data Collection
function Slide15() {
  return (
    <Section id="slide-15" bg="from-white via-sky-50 to-violet-50" orbVariant={2}>
      <div className="slide-content">
        <span className="section-badge">15 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">أدوات جمع البيانات</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          منهجية جمع البيانات
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, maxWidth: 860 }}>
          {[
            { icon: "💬", title: "المقابلة", desc: "أُجريت مع مديرة مديرية التدقيق الداخلي لمؤسسة ميناء وهران.", color: "#0ea5e9" },
            { icon: "👁️", title: "الملاحظة الميدانية", desc: "تسجيل الظواهر في وقت حدوثها على أرض الواقع.", color: "#7c3aed" },
            { icon: "📄", title: "الوثائق والسجلات", desc: "الوثائق والسجلات الداخلية للمؤسسة.", color: "#10b981" },
          ].map((item) => (
            <div key={item.title} className="reveal-up glass-card hover-lift" style={{ flex: "1 1 220px", padding: "28px 22px" }}>
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>{item.icon}</div>
              <div style={{ fontWeight: 700, color: item.color, marginBottom: 8 }}>{item.title}</div>
              <p style={{ color: "#475569", fontSize: "0.88rem", lineHeight: 1.65 }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal-up glass-card" style={{ padding: "20px 24px", maxWidth: 500, marginTop: 20, display: "flex", gap: 14, alignItems: "center" }}>
          <div style={{ fontSize: "1.6rem" }}>👤</div>
          <div>
            <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", marginBottom: 4, fontFamily: "'Inter', sans-serif" }}>
              عينة الدراسة
            </div>
            <p style={{ fontWeight: 600, color: "#334155", fontSize: "0.92rem" }}>
              مديرة مديرية التدقيق الداخلي بمؤسسة ميناء وهران
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 16 — EPO Introduction
function Slide16() {
  return (
    <Section id="slide-16" bg="from-cyan-50 via-white to-sky-50" orbVariant={3}>
      <div className="slide-content">
        <span className="section-badge">16 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-teal">تعريف بالمؤسسة</span>
        </div>

        {/* Hero EPO */}
        <div className="reveal-scale glass-card" style={{ padding: "28px 32px", maxWidth: 820, marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 16,
                background: "linear-gradient(135deg, #0ea5e9, #0284c7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 24px rgba(14,165,233,0.3)",
                flexShrink: 0,
              }}
            >
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                <path d="M5 22L5 15L15 8L25 15L25 22" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                <rect x="11" y="16" width="8" height="6" rx="1" stroke="white" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: "1.2rem", color: "#0284c7" }}>
                Entreprise Portuaire d'Oran
              </div>
              <div style={{ color: "#64748b", fontSize: "0.85rem" }}>مؤسسة ميناء وهران — EPO</div>
            </div>
          </div>
          <p style={{ color: "#475569", lineHeight: 1.85, fontSize: "0.93rem" }}>
            مؤسسة ذات طابع اقتصادي، تنشط في الشكل القانوني <strong style={{ color: "#0284c7" }}>شركة ذات أسهم (S.P.A)</strong>، تتمتع باستقلالية مالية في تسيير مصالحها، وتشرف عليها وزارة النقل ومجمع <strong>SERPORT</strong>.
          </p>
        </div>

        <div className="reveal-up glass-card" style={{ padding: "20px 28px", maxWidth: 820 }}>
          <div style={{ fontWeight: 700, color: "#0284c7", marginBottom: 8, fontSize: "0.9rem" }}>النشأة</div>
          <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: 1.7 }}>
            أُنشئت بموجب المرسوم الرئاسي رقم <strong>82-289</strong> المؤرخ في <strong>14 أوت 1982</strong>، وأصبحت كيانًا مستقلاً في <strong>نوفمبر 1982</strong>.
          </p>
        </div>
      </div>
    </Section>
  );
}

// Slide 17 — EPO Details
function Slide17() {
  const stats = [
    { label: "رأس المال", value: "4 مليار دج", icon: "💰" },
    { label: "عدد العمال", value: "+2300 عامل", icon: "👥" },
    { label: "الرمز الدولي", value: "DZORN", icon: "🌍" },
  ];
  const activities = [
    "إدارة وتشغيل الميناء التجاري",
    "معالجة الحاويات والبضائع العامة",
    "شحن وتفريغ الحبوب",
    "نقل المسافرين",
  ];
  return (
    <Section id="slide-17" bg="from-sky-50 via-white to-cyan-50" orbVariant={1}>
      <div className="slide-content">
        <span className="section-badge">17 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-teal">EPO — معلومات عامة</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          مؤسسة ميناء وهران بالأرقام
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        {/* Stats */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
          {stats.map((s) => (
            <div key={s.label} className="reveal-up stat-card hover-lift" style={{ flex: "1 1 180px" }}>
              <div style={{ fontSize: "1.8rem", marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "#0284c7" }}>{s.value}</div>
              <div style={{ color: "#94a3b8", fontSize: "0.8rem", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Activities */}
        <div className="reveal-up glass-card" style={{ padding: "24px 28px", maxWidth: 600 }}>
          <h3 style={{ fontWeight: 700, color: "#1e293b", marginBottom: 14, fontSize: "0.95rem" }}>أنشطة المؤسسة</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {activities.map((a) => (
              <div key={a} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#0ea5e9", flexShrink: 0 }} />
                <span style={{ color: "#475569", fontSize: "0.9rem" }}>{a}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, fontSize: "0.8rem", color: "#94a3b8" }}>
            📍 01 شارع 20 أوت – وهران
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 18 — Results Theory
function Slide18() {
  return (
    <Section id="slide-18" bg="from-white via-violet-50 to-purple-50" orbVariant={2}>
      <div className="slide-content">
        <span className="section-badge">18 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">أهم النتائج</span>
        </div>
        <h2 className="reveal-up gradient-text-purple" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          النتائج — الجانب النظري
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28, background: "linear-gradient(90deg, #7c3aed, #ec4899)" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 800 }}>
          <div className="reveal-up glass-card" style={{ padding: "26px 28px" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #7c3aed, #a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: "white", fontSize: "1rem" }}>1</span>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#7c3aed", marginBottom: 6 }}>التدقيق الداخلي — الطبيعة والمرجعية</div>
                <p style={{ color: "#475569", lineHeight: 1.8, fontSize: "0.92rem" }}>
                  وظيفة مستقلة وموضوعية ذات طابع استشاري وتأكيدي، تستند إلى معايير <strong>IIA</strong> وإطار <strong>IPPF</strong> وإطار <strong>COSO 2013</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="reveal-up glass-card" style={{ padding: "26px 28px" }}>
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(135deg, #0ea5e9, #22d3ee)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ color: "white", fontSize: "1rem" }}>2</span>
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#0284c7", marginBottom: 6 }}>العلاقة مع الأداء المالي</div>
                <p style={{ color: "#475569", lineHeight: 1.8, fontSize: "0.92rem" }}>
                  يوجد علاقة <strong>تكاملية وطردية</strong> بين التدقيق الداخلي والأداء المالي، حيث يعزز كل منهما الآخر.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 19 — Results Field
function Slide19() {
  const findings = [
    "انتقلت وظيفة التدقيق الداخلي من خلية تابعة إلى مديرية مستقلة في جويلية 2025.",
    "تضم ثلاثة أقسام: التدقيق، أنظمة التسيير، والامتثال القانوني.",
    "تعتمد المديرية على مصفوفة المخاطر وبرنامج تدقيق سنوي.",
    "يتركز نشاط التدقيق على المديريات ذات رقم الأعمال المرتفع.",
  ];
  return (
    <Section id="slide-19" bg="from-sky-50 via-white to-cyan-50" orbVariant={3}>
      <div className="slide-content">
        <span className="section-badge">19 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-teal">النتائج الميدانية</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          مؤسسة ميناء وهران — الجانب الميداني
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 800 }}>
          {findings.map((f, i) => (
            <div key={i} className="reveal-up glass-card hover-lift" style={{ padding: "18px 22px", display: "flex", gap: 14, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #0ea5e9, #22d3ee)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "0.8rem",
                  fontWeight: 800,
                  color: "white",
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {i + 1}
              </div>
              <p style={{ color: "#334155", lineHeight: 1.7, fontSize: "0.92rem" }}>{f}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 20 — Results Impact
function Slide20() {
  return (
    <Section id="slide-20" bg="from-white via-sky-50 to-violet-50" orbVariant={0}>
      <div className="slide-content">
        <span className="section-badge">20 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">النتائج المتوصل إليها</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          نتائج حالة Time Sheet
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ maxWidth: 860, display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="reveal-up glass-card" style={{ padding: "22px 28px" }}>
            <p style={{ color: "#475569", lineHeight: 1.85 }}>
              تجسّدت فعالية التدقيق ميدانيًا من خلال حالة <strong style={{ color: "#0284c7" }}>مصلحة Time Sheet</strong> بقسم التشوين والتفريغ. كما تعتمد المؤسسة حاليًا على <strong>معيار الجودة</strong>، مع توجه تدريجي نحو المعايير الدولية.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
            {[
              { label: "تقليص الأخطاء", icon: "✅", color: "#10b981" },
              { label: "سد ثغرات الاختلاس", icon: "🔒", color: "#0ea5e9" },
              { label: "تحسين دقة الفوترة", icon: "📋", color: "#7c3aed" },
              { label: "زيادة الإيرادات", icon: "📈", color: "#f59e0b" },
            ].map((r) => (
              <div key={r.label} className="reveal-up glass-card hover-lift" style={{ padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: "1.6rem", marginBottom: 8 }}>{r.icon}</div>
                <div style={{ fontWeight: 700, color: r.color, fontSize: "0.88rem" }}>{r.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 21 — Hypothesis Testing 1
function Slide21() {
  return (
    <Section id="slide-21" bg="from-violet-50 via-white to-purple-50" orbVariant={2}>
      <div className="slide-content">
        <span className="section-badge">21 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">اختبار الفرضيات</span>
        </div>
        <h2 className="reveal-up gradient-text-purple" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          اختبار الفرضية الأولى
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28, background: "linear-gradient(90deg, #7c3aed, #ec4899)" }} />

        <div style={{ maxWidth: 780 }}>
          <div className="reveal-up glass-card" style={{ padding: "28px 32px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div className="check-badge">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: "0.7rem", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", fontFamily: "'Inter', sans-serif" }}>
                  الفرضية الفرعية الأولى — محققة ✔️
                </div>
                <div style={{ fontWeight: 700, color: "#1e293b", fontSize: "1rem", marginTop: 2 }}>
                  يساهم التدقيق في تعزيز الرقابة الداخلية
                </div>
              </div>
            </div>
            <div style={{ background: "rgba(16,185,129,0.06)", borderRadius: 12, padding: "16px 20px", borderRight: "3px solid #10b981" }}>
              <div style={{ fontWeight: 700, color: "#10b981", fontSize: "0.8rem", marginBottom: 8 }}>المبرر</div>
              <p style={{ color: "#475569", lineHeight: 1.75, fontSize: "0.92rem" }}>
                اعتماد مصفوفة المخاطر وبرنامج تدقيق سنوي وخضوع المخرجات للجنة التدقيق، مما يضمن رقابة فعالة ومستمرة.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 22 — Hypothesis Testing 2 & 3
function Slide22() {
  return (
    <Section id="slide-22" bg="from-sky-50 via-white to-cyan-50" orbVariant={1}>
      <div className="slide-content">
        <span className="section-badge">22 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-teal">اختبار الفرضيات</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          الفرضيتان الثانية والثالثة
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 800 }}>
          {[
            {
              num: "الثانية",
              title: "يساهم التدقيق في تقليص الأخطاء والتجاوزات ✔️",
              reason: "حالة Time Sheet دليل ميداني على سد ثغرات الاختلاس وفرض إجراءات وعقوبات.",
              color: "#0ea5e9",
            },
            {
              num: "الثالثة",
              title: "يساهم التدقيق في ترشيد التكاليف وتحسين الموارد ✔️",
              reason: "معالجة مواطن الهدر في التشوين والتفريغ وتحسين كفاءة الموارد البشرية والمادية.",
              color: "#7c3aed",
            },
          ].map((hyp) => (
            <div key={hyp.num} className="reveal-up glass-card" style={{ padding: "24px 28px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div className="check-badge">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div style={{ fontWeight: 700, color: "#1e293b" }}>{hyp.title}</div>
              </div>
              <div style={{ background: `${hyp.color}0a`, borderRadius: 10, padding: "12px 16px", borderRight: `3px solid ${hyp.color}` }}>
                <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: 1.7 }}>{hyp.reason}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 23 — Hypothesis Testing 4 + Main
function Slide23() {
  return (
    <Section id="slide-23" bg="from-white via-violet-50 to-sky-50" orbVariant={0}>
      <div className="slide-content">
        <span className="section-badge">23 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">اختبار الفرضيات</span>
        </div>
        <h2 className="reveal-up gradient-text-purple" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          الفرضية الرابعة والرئيسية
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28, background: "linear-gradient(90deg, #7c3aed, #ec4899)" }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 800 }}>
          <div className="reveal-up glass-card" style={{ padding: "24px 28px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div className="check-badge">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7L5.5 10L11.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div style={{ fontWeight: 700, color: "#1e293b" }}>
                الفرضية الرابعة: يساهم التدقيق في تحسين جودة المعلومات واتخاذ القرارات ✔️
              </div>
            </div>
            <p style={{ color: "#475569", fontSize: "0.9rem", lineHeight: 1.7, paddingRight: 44 }}>
              تقارير دورية موثوقة تُبنى عليها قرارات الإدارة العليا على أسس علمية سليمة.
            </p>
          </div>

          <div className="reveal-up glass-card" style={{ padding: "28px 32px", background: "linear-gradient(135deg, rgba(14,165,233,0.07), rgba(139,92,246,0.07))" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #0ea5e9, #7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  boxShadow: "0 4px 12px rgba(14,165,233,0.3)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2.5 8L6 11.5L13.5 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.05rem", color: "#1e293b" }}>
                الفرضية الرئيسية — محققة ✔️
              </div>
            </div>
            <p style={{ color: "#475569", lineHeight: 1.8, fontSize: "0.93rem", paddingRight: 48 }}>
              يساهم التدقيق الداخلي في تحسين الأداء المالي، بناءً على قبول الفرضيات الأربع وما أكدته الدراسة الميدانية بمؤسسة ميناء وهران.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 24 — Conclusion
function Slide24() {
  const points = [
    "تعزيز الرقابة الداخلية.",
    "تقليل الأخطاء والتجاوزات.",
    "ترشيد التكاليف.",
    "تحسين جودة المعلومات المالية واتخاذ القرارات.",
  ];
  return (
    <Section id="slide-24" bg="from-sky-50 via-white to-violet-50" orbVariant={2} showGrid>
      <div className="slide-content">
        <span className="section-badge">24 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-blue">الخاتمة</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", fontWeight: 800, marginBottom: 24 }}>
          خلاصة الدراسة
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ maxWidth: 800 }}>
          <div className="reveal-up glass-card" style={{ padding: "28px 32px", marginBottom: 20 }}>
            <p style={{ lineHeight: 2, color: "#334155", fontSize: "0.97rem" }}>
              من خلال هذه الدراسة التي تناولت أثر التدقيق الداخلي على تحسين الأداء المالي للمؤسسات الاقتصادية، عبر دراسة حالة مؤسسة ميناء وهران، توصلنا إلى أن التدقيق الداخلي يُمثّل <strong style={{ color: "#0284c7" }}>آلية أساسية</strong> في تحسين الأداء المالي، من خلال دوره المحوري في:
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
            {points.map((p, i) => (
              <div key={i} className="reveal-up glass-card-darker hover-lift" style={{ padding: "18px", display: "flex", gap: 10, alignItems: "flex-start" }}>
                <div className="check-badge" style={{ width: 22, height: 22, marginTop: 2 }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1.5 5L4 7.5L8.5 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span style={{ color: "#334155", fontSize: "0.88rem", lineHeight: 1.5 }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

// Slide 25 — Conclusion 2
function Slide25() {
  const pillars = [
    { label: "الاستقلالية", icon: "⚖️", color: "#0ea5e9" },
    { label: "المقاربة المبنية على المخاطر", icon: "🎯", color: "#7c3aed" },
    { label: "التكامل مع آليات الحوكمة", icon: "🔗", color: "#10b981" },
  ];
  return (
    <Section id="slide-25" bg="from-violet-50 via-white to-purple-50" orbVariant={3}>
      <div className="slide-content">
        <span className="section-badge">25 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">الخاتمة — تابع</span>
        </div>
        <h2 className="reveal-up gradient-text-purple" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          نموذج حديث للتدقيق الداخلي
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28, background: "linear-gradient(90deg, #7c3aed, #ec4899)" }} />

        <div className="reveal-up glass-card" style={{ padding: "28px 32px", maxWidth: 820, marginBottom: 24 }}>
          <p style={{ lineHeight: 2, color: "#334155", fontSize: "0.96rem" }}>
            وقد تأكد ميدانيًا أن مؤسسة ميناء وهران تسير في اتجاه تبني نموذج حديث للتدقيق الداخلي، قائم على ثلاثة ركائز أساسية:
          </p>
        </div>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", maxWidth: 820, marginBottom: 24 }}>
          {pillars.map((p) => (
            <div key={p.label} className="reveal-up glass-card hover-lift float-anim" style={{ flex: "1 1 200px", padding: "28px 20px", textAlign: "center" }}>
              <div style={{ fontSize: "2rem", marginBottom: 12 }}>{p.icon}</div>
              <div style={{ fontWeight: 700, color: p.color, fontSize: "0.92rem" }}>{p.label}</div>
            </div>
          ))}
        </div>

        <div className="reveal-up glass-card" style={{ padding: "20px 28px", maxWidth: 820, background: "linear-gradient(135deg, rgba(14,165,233,0.07), rgba(139,92,246,0.07))", borderRight: "4px solid", borderImage: "linear-gradient(180deg, #0ea5e9, #a78bfa) 1" }}>
          <p style={{ color: "#334155", fontStyle: "italic", lineHeight: 1.8, fontWeight: 500 }}>
            «مما يجعل التدقيق الداخلي شريكًا استراتيجيًا لا غنى عنه في منظومة الحوكمة المؤسسية الحديثة»
          </p>
        </div>
      </div>
    </Section>
  );
}

// Slide 26 — Obstacles
function Slide26() {
  const obstacles = [
    "قلة المعلومات والبيانات الرقمية، نظرًا لحداثة ترقية خلية التدقيق إلى مستوى مديرية.",
    "صعوبة الوصول إلى بعض المعلومات بسبب غياب الرقمنة في مديرية التدقيق الداخلي.",
    "قِصر المدة المخصصة للتربص الميداني.",
  ];
  return (
    <Section id="slide-26" bg="from-white via-sky-50 to-cyan-50" orbVariant={0}>
      <div className="slide-content">
        <span className="section-badge">26 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-teal">معوقات الدراسة</span>
        </div>
        <h2 className="reveal-up gradient-text-blue" style={{ fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 800, marginBottom: 24 }}>
          التحديات والمعوقات
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
          {obstacles.map((o, i) => (
            <div key={i} className="reveal-up glass-card hover-lift" style={{ padding: "22px 26px", display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "1rem",
                }}
              >
                ⚠️
              </div>
              <p style={{ color: "#334155", lineHeight: 1.75, fontSize: "0.93rem" }}>{o}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Slide 27 — Future Perspectives
function Slide27() {
  const perspectives = [
    { icon: "🤖", text: "أثر الذكاء الاصطناعي والتعلّم الآلي في تطوير ممارسات التدقيق الداخلي والكشف عن الاحتيال." },
    { icon: "💻", text: "التدقيق الداخلي في ظل التحول الرقمي للمؤسسات الاقتصادية الجزائرية." },
    { icon: "🌱", text: "دور التدقيق الداخلي في تحسين الأداء غير المالي (ESG)." },
    { icon: "⚓", text: "التدقيق الداخلي وإدارة المخاطر المؤسسية الشاملة (ERM) في قطاع الموانئ الجزائرية." },
    { icon: "🔬", text: "التدقيق الداخلي ومكافحة الفساد المالي والإداري في المؤسسات العمومية الجزائرية." },
    { icon: "📊", text: "دراسة كمية مقارنة باستخدام نماذج إحصائية متقدمة على عينة موسعة من المؤسسات الجزائرية." },
  ];
  return (
    <Section id="slide-27" bg="from-sky-50 via-violet-50 to-purple-50" orbVariant={2} showGrid>
      <div className="slide-content" style={{ textAlign: "center" }}>
        <span className="section-badge">27 / 27</span>
        <div className="reveal-up" style={{ marginBottom: 12 }}>
          <span className="chip chip-purple">آفاق البحث المستقبلية</span>
        </div>
        <h2 className="reveal-up gradient-text-purple" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.4rem)", fontWeight: 800, marginBottom: 24 }}>
          مستقبل البحث في التدقيق الداخلي
        </h2>
        <div className="accent-line reveal-up" style={{ marginBottom: 28, background: "linear-gradient(90deg, #7c3aed, #ec4899)", margin: "0 auto 28px" }} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14, maxWidth: 900, margin: "0 auto", textAlign: "right" }}>
          {perspectives.map((p, i) => (
            <div key={i} className="reveal-up glass-card hover-lift" style={{ padding: "20px 20px", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ fontSize: "1.4rem", flexShrink: 0 }}>{p.icon}</div>
              <p style={{ color: "#334155", lineHeight: 1.65, fontSize: "0.87rem" }}>{p.text}</p>
            </div>
          ))}
        </div>

        {/* Final message */}
        <div className="reveal-up" style={{ marginTop: 32 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 28px",
              background: "linear-gradient(135deg, #0ea5e9, #7c3aed)",
              borderRadius: 999,
              boxShadow: "0 8px 24px rgba(14,165,233,0.3)",
            }}
          >
            <span style={{ color: "white", fontWeight: 700, fontSize: "0.95rem" }}>شكرًا على الاهتمام</span>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll progress & current slide tracker
  useEffect(() => {
    if (!loaded) return;
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollPct(pct);

      // Determine current slide
      const sections = document.querySelectorAll(".slide-section");
      let current = 0;
      sections.forEach((sec, i) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2) current = i;
      });
      setCurrentSlide(current);

      if (scrollTop > 200) setShowScrollHint(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [loaded]);

  // GSAP scroll animations
  useEffect(() => {
    if (!loaded) return;

    // Small delay to ensure DOM is ready
    const t = setTimeout(() => {
      const revealEls = document.querySelectorAll(
        ".reveal-up, .reveal-left, .reveal-right, .reveal-fade, .reveal-scale"
      );

      revealEls.forEach((el) => {
        const type = el.classList.contains("reveal-up")
          ? "up"
          : el.classList.contains("reveal-left")
          ? "left"
          : el.classList.contains("reveal-right")
          ? "right"
          : el.classList.contains("reveal-scale")
          ? "scale"
          : "fade";

        const fromProps: Record<string, unknown> = { opacity: 0, duration: 0.8, ease: "power3.out" };
        if (type === "up") { fromProps.y = 40; fromProps.duration = 0.9; }
        if (type === "left") { fromProps.x = -40; }
        if (type === "right") { fromProps.x = 40; }
        if (type === "scale") { fromProps.scale = 0.92; fromProps.duration = 1; }

        gsap.from(el, {
          ...fromProps,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, 100);

    return () => clearTimeout(t);
  }, [loaded]);

  // Navigate to slide
  const goToSlide = (i: number) => {
    const sections = document.querySelectorAll(".slide-section");
    if (sections[i]) {
      sections[i].scrollIntoView({ behavior: "smooth" });
    }
  };

  const slides = [
    <Slide1 />, <Slide2 />, <Slide3 />, <Slide4 />, <Slide5 />,
    <Slide6 />, <Slide7 />, <Slide8 />, <Slide9 />, <Slide10 />,
    <Slide11 />, <Slide12 />, <Slide13 />, <Slide14 />, <Slide15 />,
    <Slide16 />, <Slide17 />, <Slide18 />, <Slide19 />, <Slide20 />,
    <Slide21 />, <Slide22 />, <Slide23 />, <Slide24 />, <Slide25 />,
    <Slide26 />, <Slide27 />,
  ];

  return (
    <div className="pres-container" ref={containerRef}>
      {/* Loading */}
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {/* Progress bar */}
      {loaded && <ProgressBar pct={scrollPct} />}

      {/* Navigation */}
      {loaded && <Navigation current={currentSlide} total={SLIDES_COUNT} onGo={goToSlide} />}

      {/* Slides */}
      <main>
        {slides.map((slide, i) => (
          <div key={i}>{slide}</div>
        ))}
      </main>

      {/* Scroll Indicator */}
      {loaded && showScrollHint && <ScrollIndicator />}
    </div>
  );
}
