import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";

// ─── Transition Library ───────────────────────────────────────────────────────
function buildTransition(idx: number, goingForward: boolean) {
  const d = goingForward ? 1 : -1;
  const sets = [
    // Fade + Scale
    { out: { opacity: 0, scale: 0.94, filter: "blur(8px)" }, inFrom: { opacity: 0, scale: 1.06, filter: "blur(8px)" } },
    // Horizontal Slide
    { out: { opacity: 0, x: -80 * d, filter: "blur(3px)" }, inFrom: { opacity: 0, x: 80 * d, filter: "blur(3px)" } },
    // Vertical Drift
    { out: { opacity: 0, y: -55 * d }, inFrom: { opacity: 0, y: 55 * d } },
    // Zoom Cinematic
    { out: { opacity: 0, scale: 1.1, filter: "blur(14px)" }, inFrom: { opacity: 0, scale: 0.88, filter: "blur(8px)" } },
    // Blur Morph
    { out: { opacity: 0, filter: "blur(22px)", scale: 1.04 }, inFrom: { opacity: 0, filter: "blur(22px)", scale: 0.96 } },
    // Diagonal
    { out: { opacity: 0, x: -60 * d, y: -36 * d }, inFrom: { opacity: 0, x: 60 * d, y: 36 * d } },
  ];
  return sets[idx % sets.length];
}

// ─── Loading Screen ───────────────────────────────────────────────────────────
function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v += Math.random() * 13 + 5;
      if (v >= 100) {
        v = 100;
        clearInterval(id);
        setTimeout(() => {
          gsap.to(ref.current, { opacity: 0, scale: 1.05, duration: 0.5, ease: "power2.in", onComplete: onDone });
        }, 250);
      }
      setPct(Math.min(v, 100));
    }, 55);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <div ref={ref} className="loader">
      <div className="orb" style={{ width:500,height:500,top:"-15%",right:"-10%",background:"radial-gradient(#7dd3fc,#38bdf8)",opacity:0.22 }} />
      <div className="orb" style={{ width:400,height:400,bottom:"-15%",left:"-10%",background:"radial-gradient(#c4b5fd,#a78bfa)",opacity:0.2 }} />
      <div style={{ position:"relative",zIndex:10,textAlign:"center" }}>
        <div className="loader-logo anim-float">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M10 30V20L20 10L30 20V30" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="20" cy="20" r="4" fill="white" opacity="0.7"/>
          </svg>
        </div>
        <div style={{ fontFamily:"'Inter',sans-serif",fontSize:"0.62rem",letterSpacing:"0.3em",color:"#94a3b8",fontWeight:700,textTransform:"uppercase",marginBottom:8 }}>
          Interactive Presentation
        </div>
        <div style={{ fontFamily:"'IBM Plex Sans Arabic',sans-serif",fontSize:"1.5rem",fontWeight:800,color:"#1e293b",lineHeight:1.3 }}>
          أثر التدقيق الداخلي
        </div>
        <div style={{ fontSize:"0.8rem",color:"#64748b",marginTop:4 }}>Entreprise Portuaire d'Oran</div>
        <div className="loader-track" style={{ margin:"20px auto 0" }}>
          <div className="loader-fill" style={{ width:`${pct}%` }} />
        </div>
        <div style={{ fontFamily:"'Inter',sans-serif",fontSize:"0.65rem",color:"#94a3b8",marginTop:8 }}>{Math.round(pct)}%</div>
      </div>
    </div>
  );
}

// ─── Shared Slide Wrapper ─────────────────────────────────────────────────────
function SW({ children, className="", style={} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`slide-inner ${className}`} style={{ width:"100%",maxWidth:1100,margin:"0 auto",padding:"72px 48px 80px",position:"relative",zIndex:10,direction:"rtl",...style }}>
      {children}
    </div>
  );
}

// ─── Decorative floating shapes ───────────────────────────────────────────────
function Orbs({ v=0 }: { v?: number }) {
  const sets = [
    <>
      <div className="orb" style={{ width:580,height:580,top:"-18%",right:"-10%",background:"radial-gradient(#7dd3fc,#38bdf8)",opacity:0.26 }} />
      <div className="orb" style={{ width:420,height:420,bottom:"-14%",left:"-8%",background:"radial-gradient(#c4b5fd,#a78bfa)",opacity:0.2 }} />
      <div className="orb anim-pulse" style={{ width:200,height:200,top:"42%",left:"36%",background:"radial-gradient(#a5f3fc,#22d3ee)",opacity:0.15 }} />
    </>,
    <>
      <div className="orb" style={{ width:480,height:480,top:"-12%",left:"-10%",background:"radial-gradient(#a5f3fc,#22d3ee)",opacity:0.2 }} />
      <div className="orb" style={{ width:320,height:320,bottom:"-8%",right:"-6%",background:"radial-gradient(#7dd3fc,#38bdf8)",opacity:0.16 }} />
    </>,
    <>
      <div className="orb" style={{ width:520,height:520,bottom:"-14%",right:"-10%",background:"radial-gradient(#c4b5fd,#a78bfa)",opacity:0.24 }} />
      <div className="orb" style={{ width:280,height:280,top:"-8%",left:"-5%",background:"radial-gradient(#fbcfe8,#f9a8d4)",opacity:0.2 }} />
    </>,
    <>
      <div className="orb" style={{ width:380,height:380,top:"8%",right:"4%",background:"radial-gradient(#7dd3fc,#38bdf8)",opacity:0.2 }} />
      <div className="orb" style={{ width:280,height:280,bottom:"5%",left:"8%",background:"radial-gradient(#a5f3fc,#22d3ee)",opacity:0.18 }} />
      <div className="orb" style={{ width:180,height:180,top:"48%",left:"38%",background:"radial-gradient(#c4b5fd,#a78bfa)",opacity:0.12 }} />
    </>,
  ];
  return <>{sets[v % sets.length]}</>;
}

function Floaters({ v=0 }: { v?: number }) {
  if (v===0) return <>
    <div className="anim-float" style={{ position:"absolute",top:"8%",left:"6%",width:60,height:60,borderRadius:16,background:"linear-gradient(135deg,#0ea5e9,#7c3aed)",opacity:0.1,transform:"rotate(15deg)" }}/>
    <div className="anim-floatR" style={{ position:"absolute",bottom:"12%",right:"8%",width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,#a78bfa,#f472b6)",opacity:0.13 }}/>
    <div className="anim-spin" style={{ position:"absolute",top:"20%",right:"12%",width:80,height:80,border:"2px dashed rgba(14,165,233,0.15)",borderRadius:"50%" }}/>
  </>;
  if (v===1) return <>
    <div className="anim-morph" style={{ position:"absolute",top:"-5%",left:"-5%",width:280,height:280,background:"linear-gradient(135deg,rgba(14,165,233,0.07),rgba(139,92,246,0.07))" }}/>
    <div className="anim-float" style={{ position:"absolute",bottom:"14%",left:"4%",width:52,height:52,borderRadius:14,background:"linear-gradient(135deg,#14b8a6,#0ea5e9)",opacity:0.12 }}/>
  </>;
  return <>
    <div className="anim-spin" style={{ position:"absolute",bottom:"10%",left:"10%",width:110,height:110,border:"1.5px dashed rgba(139,92,246,0.18)",borderRadius:"50%" }}/>
    <div className="anim-floatR" style={{ position:"absolute",top:"14%",right:"8%",width:68,height:68,background:"linear-gradient(135deg,rgba(244,114,182,0.09),rgba(139,92,246,0.09))",borderRadius:18,transform:"rotate(-20deg)" }}/>
  </>;
}

// ─── Slide Image Helper ────────────────────────────────────────────────────────
function SlideImg({ src, bgColor, side = "left" }: { src: string; bgColor: string; side?: "left" | "right" }) {
  const gradient = side === "left"
    ? `linear-gradient(to right, transparent 10%, ${bgColor} 75%)`
    : `linear-gradient(to left, transparent 10%, ${bgColor} 75%)`;
  return (
    <div style={{ position:"absolute", [side]:0, top:0, bottom:0, width:"42%", zIndex:1, overflow:"hidden" }}>
      <img
        src={src}
        alt=""
        loading="lazy"
        style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
        onError={(e) => { (e.target as HTMLImageElement).parentElement!.style.display = "none"; }}
      />
      <div style={{ position:"absolute", inset:0, background: gradient }}/>
    </div>
  );
}

// ─── Individual Slide Components ──────────────────────────────────────────────

function S01() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".s01i", { y:36,opacity:0,duration:1,stagger:0.12,ease:"power4.out",delay:0.1 });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-hero">
      <div className="grid-lines" style={{ position:"absolute",inset:0,opacity:0.5 }}/>
      <Orbs v={0}/><Floaters v={0}/>
      {/* 🖼 IMAGE_PROMPT: "Corporate internal audit overview, senior executive reviewing financial governance documents in a modern glass-walled office, soft blue ambient light, aerial cinematic perspective, light pastel background, minimal corporate photography, 16:9 widescreen" */}
      <SlideImg src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80" bgColor="#e8f4ff" side="left" />
      <SW style={{ textAlign:"center" }}>
        <div className="s01i" style={{ marginBottom:24 }}><span className="chip chip-blue">السنة الجامعية 2025 / 2026</span></div>
        <div className="s01i anim-float" style={{ marginBottom:32 }}>
          <div style={{ width:96,height:96,margin:"0 auto",background:"linear-gradient(135deg,#0ea5e9,#7c3aed)",borderRadius:28,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 20px 60px rgba(14,165,233,0.32),0 6px 20px rgba(124,58,237,0.2)" }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M10 38V26L24 12L38 26V38" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19 38V30H29V38" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              <circle cx="24" cy="20" r="3" fill="white"/>
            </svg>
          </div>
        </div>
        <h1 className="s01i gt-blue" style={{ fontSize:"clamp(1.8rem,4.5vw,3.2rem)",fontWeight:900,lineHeight:1.25,maxWidth:780,margin:"0 auto 16px" }}>
          أثر التدقيق الداخلي في تحسين الأداء المالي في المؤسسة الاقتصادية
        </h1>
        <div className="s01i glass" style={{ display:"inline-block",padding:"10px 28px",borderRadius:999,marginBottom:32,marginTop:8 }}>
          <span style={{ color:"#64748b",fontWeight:600,fontSize:"0.95rem" }}>دراسة حالة — Entreprise Portuaire d'Oran (EPO)</span>
        </div>
        <div className="s01i" style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
          {[{label:"إعداد الطالب",value:"ماضي محمد الهادي"},{label:"مؤسسة الدراسة",value:"EPO — ميناء وهران"},{label:"السنة الجامعية",value:"2025 / 2026"}].map(c=>(
            <div key={c.label} className="glass lift" style={{ padding:"16px 22px",borderRadius:16,textAlign:"center",minWidth:165 }}>
              <div style={{ fontSize:"0.62rem",fontWeight:700,letterSpacing:"0.1em",color:"#94a3b8",fontFamily:"'Inter',sans-serif",textTransform:"uppercase",marginBottom:5 }}>{c.label}</div>
              <div style={{ fontWeight:700,color:"#1e293b",fontSize:"0.92rem" }}>{c.value}</div>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S02() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".s02l",{ x:-50,opacity:0,duration:0.9,ease:"power4.out",delay:0.1 });
      gsap.from(".s02r",{ x:50,opacity:0,duration:0.9,ease:"power4.out",delay:0.25 });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-pearl">
      <Orbs v={1}/><Floaters v={1}/>
      <div className="dot-grid" style={{ position:"absolute",inset:0,opacity:0.6 }}/>
      <SW>
        <div style={{ display:"flex",gap:60,alignItems:"center",flexWrap:"wrap" }}>
          <div className="s02l" style={{ flex:"1 1 300px" }}>
            <span className="chip chip-teal" style={{ marginBottom:16,display:"inline-flex" }}>إطار الدراسة</span>
            <h2 className="gt-ocean" style={{ fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:900,lineHeight:1.25,marginBottom:20 }}>تقديم</h2>
            <div className="accent accent-teal" style={{ marginBottom:24 }}/>
            <p style={{ color:"#475569",lineHeight:2,fontSize:"0.97rem" }}>في ظل التحولات الاقتصادية المتسارعة وتزايد حدة المنافسة، أصبحت المؤسسات تواجه تحديات متزايدة تهدد استمراريتها.</p>
            <div className="glass" style={{ marginTop:20,padding:"18px 22px",borderRadius:14,borderRight:"3px solid #0ea5e9" }}>
              <p style={{ color:"#334155",lineHeight:1.85,fontSize:"0.93rem",fontWeight:500 }}>ومن هنا برزت الحاجة إلى <strong style={{ color:"#0284c7" }}>التدقيق الداخلي</strong> كأداة محورية لتعزيز الحوكمة وحماية أصول المؤسسة وتقييم نظام الرقابة الداخلية.</p>
            </div>
          </div>
          <div className="s02r" style={{ flex:"1 1 220px",display:"flex",justifyContent:"center",alignItems:"center" }}>
            {/* 🖼 IMAGE_PROMPT: "Audit analyst examining structured financial reports and compliance documents on a clean modern desk, organized binders and open laptop with data charts, natural daylight through office window, light neutral tones, professional documentary photography style" */}
            <div className="anim-float" style={{ width:280,height:340,borderRadius:24,overflow:"hidden",boxShadow:"0 24px 64px rgba(14,165,233,0.22),0 4px 16px rgba(0,0,0,0.1)" }}>
              <img src="https://images.unsplash.com/photo-1568992688065-536aad8a12f6?auto=format&fit=crop&w=600&q=80" alt="" style={{ width:"100%",height:"100%",objectFit:"cover" }} />
            </div>
          </div>
        </div>
      </SW>
    </div>
  );
}

function S03() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s03c",{ y:40,opacity:0,duration:0.75,stagger:0.1,ease:"back.out(1.4)",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  const items = [
    { icon:"🔍",text:"آلية أساسية في كشف حالات الغش والتلاعب وتعزيز الشفافية في التقارير المالية.",color:"#0ea5e9" },
    { icon:"🛡️",text:"أداة رقابية تضمن الالتزام بالسياسات والأنظمة المعتمدة داخل المؤسسة.",color:"#7c3aed" },
    { icon:"📊",text:"يساهم في تقييم فعالية نظام الرقابة الداخلية وتقليص المخاطر.",color:"#14b8a6" },
    { icon:"💡",text:"التوصيات الصادرة عن المدقق الداخلي تخلق قيمة مضافة وتدعم الأهداف الاستراتيجية.",color:"#f59e0b" },
    { icon:"📈",text:"الأداء المالي مؤشر حيوي لقياس كفاءة المؤسسة في بلوغ أهدافها.",color:"#e11d48" },
  ];
  return (
    <div ref={ref} className="slide bg-lavender">
      <Orbs v={2}/><Floaters v={2}/>
      {/* 🖼 IMAGE_PROMPT: "Corporate governance concept, transparent glass padlock resting on bright financial papers, trust and internal control metaphor, soft purple and white tones, clean studio lighting, futuristic minimal product photography, light lavender background" */}
      <SlideImg src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80" bgColor="#f0e8ff" side="left" />
      <SW>
        <span className="chip chip-purple" style={{ marginBottom:16,display:"inline-flex" }}>أهمية الموضوع</span>
        <h2 className="gt-purple" style={{ fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:900,marginBottom:10 }}>لماذا التدقيق الداخلي؟</h2>
        <div className="accent accent-purple" style={{ marginBottom:32 }}/>
        <div style={{ display:"flex",flexDirection:"column",gap:12,maxWidth:780 }}>
          {items.map((it,i)=>(
            <div key={i} className="s03c glass lift" style={{ padding:"16px 22px",borderRadius:14,display:"flex",alignItems:"center",gap:16 }}>
              <div style={{ width:44,height:44,borderRadius:12,background:`${it.color}18`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem",flexShrink:0,border:`1px solid ${it.color}22` }}>{it.icon}</div>
              <p style={{ color:"#334155",lineHeight:1.7,fontSize:"0.93rem" }}>{it.text}</p>
              <div style={{ width:3,height:36,background:it.color,borderRadius:999,flexShrink:0,opacity:0.6 }}/>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S04() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s04i",{ scale:0.88,opacity:0,duration:0.6,stagger:0.08,ease:"back.out(1.6)",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  const items = ["المقدمة العامة","هيكل الدراسة","ملخص الفصل الأول","ملخص الفصل الثاني","منهجية الدراسة الميدانية","تقديم مؤسسة ميناء وهران","أهم النتائج","اختبار صحة الفرضيات","الخاتمة","معوقات الدراسة وآفاق البحث"];
  const cols = ["#0ea5e9","#7c3aed","#14b8a6","#f59e0b","#e11d48","#0ea5e9","#7c3aed","#14b8a6","#f59e0b","#e11d48"];
  return (
    <div ref={ref} className="slide bg-sky">
      <div className="grid-lines" style={{ position:"absolute",inset:0,opacity:0.55 }}/>
      <Orbs v={3}/>
      {/* 🖼 IMAGE_PROMPT: "Structured presentation agenda layout, colorful numbered roadmap cards arranged on a bright modern whiteboard in a sunlit conference room, organized planning concept, top-down flat lay, soft blue and white palette, corporate project planning style" */}
      <SlideImg src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=900&q=80" bgColor="#e8f5ff" side="left" />
      <SW style={{ textAlign:"center" }}>
        <span className="chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>خطة العرض</span>
        <h2 className="gt-blue" style={{ fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:900,marginBottom:10 }}>محاور العرض</h2>
        <div className="accent accent-blue" style={{ margin:"0 auto 32px" }}/>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:12,maxWidth:900,margin:"0 auto",textAlign:"right" }}>
          {items.map((it,i)=>(
            <div key={i} className="s04i glass lift" style={{ padding:"16px 18px",borderRadius:14,display:"flex",alignItems:"center",gap:12 }}>
              <div style={{ width:32,height:32,borderRadius:10,background:cols[i],display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:"0.72rem",fontWeight:800,color:"white",fontFamily:"'Inter',sans-serif" }}>{String(i+1).padStart(2,"0")}</div>
              <span style={{ color:"#334155",fontSize:"0.86rem",lineHeight:1.4,fontWeight:500 }}>{it}</span>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S05() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s05i",{ y:30,opacity:0,duration:0.9,stagger:0.15,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-ice">
      <Orbs v={0}/><div className="dot-grid" style={{ position:"absolute",inset:0,opacity:0.5 }}/>
      {/* 🖼 IMAGE_PROMPT: "Academic researcher studying open financial books with a magnifying glass beside printed charts and research notes, clean study desk, warm diffused light, ivory and steel-blue tones, investigation and problem identification concept, scholarly minimal style" */}
      <SlideImg src="https://images.unsplash.com/photo-1481627834876-b7833e8f5a27?auto=format&fit=crop&w=900&q=80" bgColor="#f5f9fc" side="left" />
      <SW style={{ maxWidth:820 }}>
        <span className="s05i chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>المقدمة</span>
        <h2 className="s05i gt-blue" style={{ fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:900,marginBottom:10 }}>التمهيد والإشكالية</h2>
        <div className="s05i accent accent-blue" style={{ marginBottom:28 }}/>
        <div className="s05i glass" style={{ padding:"28px 32px",borderRadius:18,marginBottom:20 }}>
          <p style={{ color:"#475569",lineHeight:2,fontSize:"0.97rem" }}>تُعد المؤسسة نواة النشاط الاقتصادي. وقد أبرزت الأزمات المالية والفضائح التي شهدها الاقتصاد العالمي مواطن الضعف في أنظمة الرقابة، مما جعل <strong style={{ color:"#0284c7" }}>التدقيق الداخلي</strong> ضرورة لتعزيز الحوكمة.</p>
        </div>
        <div className="s05i" style={{ background:"linear-gradient(135deg,rgba(14,165,233,0.07),rgba(139,92,246,0.07))",borderRadius:18,padding:"28px 32px",borderRight:"5px solid",borderImage:"linear-gradient(180deg,#0ea5e9,#a78bfa) 1" }}>
          <div style={{ fontSize:"0.65rem",fontWeight:700,color:"#7c3aed",letterSpacing:"0.2em",fontFamily:"'Inter',sans-serif",marginBottom:12,textTransform:"uppercase" }}>⚡ الإشكالية الرئيسية</div>
          <p style={{ fontSize:"1.15rem",fontWeight:700,color:"#1e293b",lineHeight:1.7,fontStyle:"italic" }}>«هل يساهم التدقيق الداخلي في تحسين الأداء المالي في المؤسسة الاقتصادية؟»</p>
        </div>
      </SW>
    </div>
  );
}

function S06() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s06q",{ x:50,opacity:0,duration:0.75,stagger:0.14,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  const qs = ["ما المقصود بالتدقيق الداخلي؟","ما المقصود بالأداء المالي؟","ما طبيعة العلاقة بين التدقيق الداخلي والأداء المالي في المؤسسة؟","كيف يؤثر التدقيق الداخلي على الأداء المالي في مؤسسة ميناء وهران؟"];
  return (
    <div ref={ref} className="slide bg-mint">
      <Orbs v={1}/>
      {/* 🖼 IMAGE_PROMPT: "Collaborative brainstorming session in a bright modern conference room, diverse team gathered around a glass table with research question cards and sticky notes, open discussion atmosphere, mint green and white tones, corporate teamwork photography, natural light" */}
      <SlideImg src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80" bgColor="#e8faf0" side="left" />
      <SW>
        <span className="chip chip-teal" style={{ marginBottom:16,display:"inline-flex" }}>الأسئلة الفرعية</span>
        <h2 className="gt-ocean" style={{ fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:900,marginBottom:10 }}>تساؤلات الدراسة</h2>
        <div className="accent accent-teal" style={{ marginBottom:36 }}/>
        <div style={{ display:"flex",flexDirection:"column",gap:18,maxWidth:800 }}>
          {qs.map((q,i)=>(
            <div key={i} className="s06q glass lift" style={{ padding:"22px 28px",borderRadius:16,display:"flex",alignItems:"center",gap:20 }}>
              <div style={{ width:52,height:52,borderRadius:"50%",background:"linear-gradient(135deg,#0ea5e9,#14b8a6)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,boxShadow:"0 6px 16px rgba(14,165,233,0.28)" }}>
                <span style={{ fontWeight:900,color:"white",fontSize:"1.1rem",fontFamily:"'Inter',sans-serif" }}>{i+1}</span>
              </div>
              <p style={{ color:"#1e293b",lineHeight:1.7,fontSize:"1rem",fontWeight:600 }}>{q}</p>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S07() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".s07m",{ scale:0.9,opacity:0,duration:0.8,ease:"back.out(1.4)",delay:0.1 });
      gsap.from(".s07s",{ y:30,opacity:0,duration:0.7,stagger:0.1,ease:"power3.out",delay:0.4 });
    }, ref);
    return () => ctx.revert();
  }, []);
  const subs = ["يساهم التدقيق الداخلي في تعزيز فعالية نظام الرقابة الداخلية داخل المؤسسة.","يساهم التدقيق الداخلي في تقليص الأخطاء والتجاوزات المالية.","يساهم التدقيق الداخلي في ترشيد التكاليف وتحسين استخدام الموارد.","يساهم التدقيق الداخلي في تحسين جودة المعلومات المالية واتخاذ القرارات."];
  return (
    <div ref={ref} className="slide bg-lavender">
      <Orbs v={2}/><Floaters v={2}/>
      {/* 🖼 IMAGE_PROMPT: "Scientific hypothesis diagram, interconnected glowing data nodes and analytical charts floating above a luminous white surface, hypothesis validation concept, soft violet and white tones, futuristic 3D isometric infographic style, minimal corporate tech" */}
      <SlideImg src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80" bgColor="#f0e8ff" side="left" />
      <SW>
        <div style={{ display:"flex",gap:32,flexWrap:"wrap" }}>
          <div style={{ flex:"0 0 auto",maxWidth:340 }}>
            <span className="chip chip-purple" style={{ marginBottom:16,display:"inline-flex" }}>فرضيات الدراسة</span>
            <h2 className="gt-purple" style={{ fontSize:"clamp(1.5rem,3vw,2.4rem)",fontWeight:900,marginBottom:10 }}>الفرضيات</h2>
            <div className="accent accent-purple" style={{ marginBottom:24 }}/>
            <div className="s07m glass" style={{ padding:"24px",borderRadius:16,background:"linear-gradient(135deg,rgba(124,58,237,0.07),rgba(236,72,153,0.05))" }}>
              <div style={{ fontSize:"0.62rem",fontWeight:700,color:"#7c3aed",letterSpacing:"0.1em",fontFamily:"'Inter',sans-serif",marginBottom:10,textTransform:"uppercase" }}>الفرضية الرئيسية</div>
              <p style={{ fontWeight:700,color:"#1e293b",lineHeight:1.7,fontSize:"0.97rem" }}>يساهم التدقيق الداخلي في تحسين الأداء المالي في المؤسسة الاقتصادية.</p>
            </div>
          </div>
          <div style={{ flex:"1 1 280px" }}>
            <div style={{ fontSize:"0.65rem",fontWeight:700,color:"#94a3b8",letterSpacing:"0.15em",fontFamily:"'Inter',sans-serif",marginBottom:16,textTransform:"uppercase" }}>الفرضيات الفرعية</div>
            <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
              {subs.map((s,i)=>(
                <div key={i} className="s07s glass lift" style={{ padding:"16px 20px",borderRadius:14,display:"flex",gap:14,alignItems:"flex-start" }}>
                  <div style={{ width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#a78bfa,#7c3aed)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:"0.8rem",fontWeight:700,color:"white",fontFamily:"'Inter',sans-serif" }}>{i+1}</div>
                  <p style={{ color:"#475569",lineHeight:1.65,fontSize:"0.9rem" }}>{s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SW>
    </div>
  );
}

function S08() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s08p",{ y:60,opacity:0,duration:0.8,stagger:0.15,ease:"back.out(1.6)",delay:0.15 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-sky">
      <div className="grid-lines" style={{ position:"absolute",inset:0,opacity:0.5 }}/>
      <Orbs v={3}/>
      {/* 🖼 IMAGE_PROMPT: "Elegant academic library with neatly stacked financial theory books, open textbook with highlighted IIA standards and COSO framework text, warm desk lamp illuminating white pages, soft cream and sky-blue tones, scholarly knowledge concept, minimal academic photography" */}
      <SlideImg src="https://images.unsplash.com/photo-1481627834876-b7833e8f5a27?auto=format&fit=crop&w=900&q=80" bgColor="#e8f5ff" side="left" />
      <SW style={{ textAlign:"center" }}>
        <span className="chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>هيكل الدراسة</span>
        <h2 className="gt-blue" style={{ fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:900,marginBottom:6 }}>الفصل الأول</h2>
        <p style={{ color:"#64748b",fontWeight:600,marginBottom:10,fontSize:"1.05rem" }}>الإطار النظري للتدقيق الداخلي</p>
        <div className="accent accent-blue" style={{ margin:"0 auto 40px" }}/>
        <div style={{ display:"flex",gap:20,justifyContent:"center",flexWrap:"wrap" }}>
          {[
            { num:"01",title:"المبحث الأول",sub:"ماهية التدقيق الداخلي",color:"#0ea5e9",icon:"🔍" },
            { num:"02",title:"المبحث الثاني",sub:"خدمات ومعايير وأدوات التدقيق الداخلي",color:"#7c3aed",icon:"📋" },
            { num:"03",title:"المبحث الثالث",sub:"مراحل سير مهنة التدقيق الداخلي",color:"#10b981",icon:"⚙️" },
          ].map(p=>(
            <div key={p.num} className="s08p glass lift" style={{ flex:"1 1 220px",maxWidth:280,padding:"32px 24px",borderRadius:20,textAlign:"right" }}>
              <div style={{ fontWeight:900,color:p.color,opacity:0.15,fontFamily:"'Inter',sans-serif",fontSize:"4rem",lineHeight:1 }}>{p.num}</div>
              <div style={{ fontSize:"2rem",margin:"8px 0 12px" }}>{p.icon}</div>
              <div style={{ fontWeight:800,color:"#1e293b",marginBottom:8 }}>{p.title}</div>
              <div style={{ color:"#64748b",fontSize:"0.86rem",lineHeight:1.6 }}>{p.sub}</div>
              <div style={{ marginTop:16,width:40,height:3,background:p.color,borderRadius:999 }}/>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S09() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s09c",{ x:-40,opacity:0,duration:0.8,stagger:0.2,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-pearl">
      <Orbs v={0}/>
      {/* 🖼 IMAGE_PROMPT: "Multi-layer financial performance dashboard displaying ROA and ROE metrics with rising bar charts and trend lines on a translucent glass screen, corporate analytics overview, sky-blue and pearl-white tones, modern data visualization concept, clean minimal tech style" */}
      <SlideImg src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80" bgColor="#f8fafc" side="left" />
      <SW>
        <span className="chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>هيكل الدراسة</span>
        <h2 className="gt-blue" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:10 }}>الفصلان الثاني والثالث</h2>
        <div className="accent accent-blue" style={{ marginBottom:28 }}/>
        <div style={{ display:"flex",flexDirection:"column",gap:20,maxWidth:860 }}>
          {[
            { num:"02",color:"#0ea5e9",title:"الفصل الثاني",sub:"الأداء المالي في المؤسسات الاقتصادية",chips:["الإطار النظري","تقييم الأداء المالي","مساهمة التدقيق في الأداء"],cc:"chip-blue" },
            { num:"03",color:"#7c3aed",title:"الفصل الثالث",sub:"دراسة ميدانية بمؤسسة ميناء وهران",chips:["تقديم عام للمؤسسة","منهجية الدراسة وعرض النتائج","مناقشة وتحليل النتائج"],cc:"chip-purple" },
          ].map(ch=>(
            <div key={ch.num} className="s09c glass lift" style={{ padding:"26px 28px",borderRadius:18 }}>
              <div style={{ display:"flex",alignItems:"center",gap:14,marginBottom:16 }}>
                <div style={{ width:44,height:44,borderRadius:14,background:`linear-gradient(135deg,${ch.color},${ch.color}99)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                  <span style={{ color:"white",fontWeight:900,fontSize:"0.85rem",fontFamily:"'Inter',sans-serif" }}>{ch.num}</span>
                </div>
                <div>
                  <div style={{ fontWeight:800,color:"#1e293b",fontSize:"1rem" }}>{ch.title}</div>
                  <div style={{ color:"#64748b",fontSize:"0.83rem" }}>{ch.sub}</div>
                </div>
              </div>
              <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
                {ch.chips.map(c=><span key={c} className={`chip ${ch.cc}`}>{c}</span>)}
              </div>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S10() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s10c",{ scale:0.88,opacity:0,duration:0.65,stagger:0.09,ease:"back.out(1.4)",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  const cards = [
    { icon:"📅",title:"النشأة",desc:"يعود تطوره إلى الأزمة الاقتصادية لسنة 1929",color:"#0ea5e9" },
    { icon:"🎯",title:"المفهوم",desc:"نشاط مستقل وموضوعي تنشئه الإدارة لتقييم العمليات",color:"#7c3aed" },
    { icon:"✅",title:"الخدمات",desc:"تأكيدية واستشارية",color:"#10b981" },
    { icon:"📋",title:"المعايير",desc:"المعايير الدولية للمدققين الداخليين (IIA)",color:"#f59e0b" },
    { icon:"🔧",title:"الأدوات",desc:"مصفوفة المخاطر وقوائم الاستقصاء",color:"#e11d48" },
    { icon:"⚙️",title:"المراحل",desc:"التخطيط، التنفيذ، التقرير ومتابعة التوصيات",color:"#7c3aed" },
  ];
  return (
    <div ref={ref} className="slide bg-sky">
      <Orbs v={1}/>
      {/* 🖼 IMAGE_PROMPT: "Circular audit lifecycle diagram in 3D isometric style, three connected phases — Planning, Execution, Reporting — shown as glowing arc segments, teal and sky-blue palette, white background, futuristic corporate process visualization, smooth gradient shading" */}
      <SlideImg src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80" bgColor="#e8f5ff" side="left" />
      <SW>
        <span className="chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>ملخص الفصل الأول</span>
        <h2 className="gt-blue" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:10 }}>الإطار النظري للتدقيق الداخلي</h2>
        <div className="accent accent-blue" style={{ marginBottom:28 }}/>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14,maxWidth:880 }}>
          {cards.map(c=>(
            <div key={c.title} className="s10c glass-sm lift" style={{ padding:"22px 20px",borderRadius:16 }}>
              <div style={{ fontSize:"1.7rem",marginBottom:10 }}>{c.icon}</div>
              <div style={{ fontWeight:700,color:c.color,marginBottom:6 }}>{c.title}</div>
              <p style={{ color:"#475569",fontSize:"0.87rem",lineHeight:1.65 }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S11() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".s11st",{ scale:0,opacity:0,duration:0.6,stagger:0.2,ease:"back.out(1.8)",delay:0.15 });
      gsap.from(".s11ln",{ scaleX:0,opacity:0,duration:0.5,stagger:0.2,ease:"power2.out",delay:0.4 });
      gsap.from(".s11cn",{ y:30,opacity:0,duration:0.8,ease:"power3.out",delay:0.9 });
    }, ref);
    return () => ctx.revert();
  }, []);
  const steps = [
    { num:"01",label:"التخطيط",desc:"تحديد نطاق التدقيق وإعداد برنامج العمل",color:"#0ea5e9" },
    { num:"02",label:"التنفيذ",desc:"جمع الأدلة وتقييم الرقابة الداخلية",color:"#7c3aed" },
    { num:"03",label:"إعداد التقرير",desc:"توثيق النتائج وتقديم التوصيات ومتابعتها",color:"#10b981" },
  ];
  return (
    <div ref={ref} className="slide bg-pearl">
      <Orbs v={3}/>
      {/* 🖼 IMAGE_PROMPT: "Elegant horizontal three-step workflow timeline, numbered milestone cards connected by a clean progress bar, corporate process visualization on a bright pearl surface, crisp blue typography, subtle drop shadows, minimal flat infographic style, white background" */}
      <SlideImg src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=900&q=80" bgColor="#f8fafc" side="left" />
      <SW style={{ maxWidth:820 }}>
        <span className="chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>ملخص الفصل الأول — تابع</span>
        <h2 className="gt-blue" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:32 }}>مراحل عملية التدقيق</h2>
        <div style={{ display:"flex",alignItems:"flex-start",gap:0,marginBottom:32,position:"relative" }}>
          {steps.map((s,i)=>(
            <div key={i} style={{ flex:1,position:"relative" }}>
              <div className="s11st" style={{ textAlign:"center" }}>
                <div style={{ width:64,height:64,borderRadius:"50%",background:`linear-gradient(135deg,${s.color},${s.color}aa)`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px",boxShadow:`0 6px 20px ${s.color}40`,fontWeight:900,color:"white",fontSize:"1rem",fontFamily:"'Inter',sans-serif" }}>{s.num}</div>
                <div style={{ fontWeight:800,color:"#1e293b",marginBottom:6 }}>{s.label}</div>
                <div style={{ color:"#64748b",fontSize:"0.83rem",lineHeight:1.5,padding:"0 8px" }}>{s.desc}</div>
              </div>
              {i<2 && <div className="s11ln" style={{ position:"absolute",top:32,right:"-50%",width:"100%",height:2,background:`linear-gradient(90deg,${s.color},${steps[i+1].color})`,transformOrigin:"right" }}/>}
            </div>
          ))}
        </div>
        <div className="s11cn glass" style={{ padding:"24px 28px",borderRadius:16,background:"linear-gradient(135deg,rgba(14,165,233,0.06),rgba(139,92,246,0.06))" }}>
          <div style={{ fontSize:"0.62rem",fontWeight:700,color:"#0284c7",letterSpacing:"0.15em",fontFamily:"'Inter',sans-serif",marginBottom:10,textTransform:"uppercase" }}>الخلاصة</div>
          <p style={{ color:"#334155",lineHeight:1.85 }}>التدقيق الداخلي وظيفة محورية مستقلة، يمارسها مدقق مؤهل وفق منهجية علمية، تُعدّ أداة أساسية لحماية أصول المؤسسة وتعزيز كفاءة الأداء.</p>
        </div>
      </SW>
    </div>
  );
}

function S12() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s12i",{ y:30,opacity:0,duration:0.75,stagger:0.12,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  const inds = ["مؤشرات السيولة","مؤشرات المردودية (ROA – ROE)","مؤشرات النشاط","مؤشرات المديونية","المعايير المعتمدة في التقييم"];
  return (
    <div ref={ref} className="slide bg-lavender">
      <Orbs v={2}/>
      {/* 🖼 IMAGE_PROMPT: "Financial performance metrics visualization, ROA and ROE upward trend lines and liquidity ratio gauges displayed on a sleek laptop screen placed on a white marble desk, purple and blue gradient accents, corporate finance analytics concept, clean minimal photography" */}
      <SlideImg src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80" bgColor="#f0e8ff" side="left" />
      <SW>
        <span className="s12i chip chip-purple" style={{ marginBottom:16,display:"inline-flex" }}>ملخص الفصل الثاني</span>
        <h2 className="s12i gt-purple" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:10 }}>الأداء المالي في المؤسسات الاقتصادية</h2>
        <div className="s12i accent accent-purple" style={{ marginBottom:28 }}/>
        <div style={{ display:"flex",gap:20,flexWrap:"wrap",maxWidth:860 }}>
          <div className="s12i glass lift" style={{ flex:"1 1 300px",padding:"26px 28px",borderRadius:18 }}>
            <h3 style={{ fontWeight:800,color:"#7c3aed",marginBottom:12 }}>مفهوم الأداء المالي</h3>
            <p style={{ color:"#475569",lineHeight:1.85,fontSize:"0.93rem" }}>ترجمة كمية لمدى نجاح المؤسسة في تحقيق أهدافها من حيث الأهمية والخصائص.</p>
          </div>
          <div className="s12i glass lift" style={{ flex:"1 1 300px",padding:"26px 28px",borderRadius:18 }}>
            <h3 style={{ fontWeight:800,color:"#0284c7",marginBottom:16 }}>مؤشرات التقييم</h3>
            <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
              {inds.map((ind,i)=>(
                <div key={i} style={{ display:"flex",alignItems:"center",gap:10 }}>
                  <div style={{ width:8,height:8,borderRadius:"50%",background:i%2===0?"#0ea5e9":"#a78bfa",flexShrink:0 }}/>
                  <span style={{ color:"#334155",fontSize:"0.88rem" }}>{ind}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SW>
    </div>
  );
}

function S13() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".s13n",{ scale:0,opacity:0,duration:0.6,stagger:0.15,ease:"back.out(2)",delay:0.1 });
      gsap.from(".s13cn",{ y:30,opacity:0,duration:0.8,ease:"power3.out",delay:0.8 });
    }, ref);
    return () => ctx.revert();
  }, []);
  const chs = [
    { icon:"🛡️",text:"تعزيز الرقابة الداخلية",color:"#0ea5e9" },
    { icon:"🔍",text:"الكشف المبكر عن الانحرافات",color:"#7c3aed" },
    { icon:"💰",text:"ترشيد التكاليف",color:"#10b981" },
    { icon:"📊",text:"تحسين جودة المعلومات",color:"#f59e0b" },
  ];
  return (
    <div ref={ref} className="slide bg-ice">
      <Orbs v={0}/>
      {/* 🖼 IMAGE_PROMPT: "Abstract network diagram showing two interconnected node clusters — Internal Audit and Financial Performance — linked by glowing integration lines on a white background, synergy and complementarity concept, ice-blue and soft teal palette, futuristic corporate data art" */}
      <SlideImg src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=900&q=80" bgColor="#f5f9fc" side="left" />
      <SW style={{ textAlign:"center" }}>
        <span className="chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>ملخص الفصل الثاني — تابع</span>
        <h2 style={{ fontSize:"clamp(1.4rem,3vw,2.1rem)",fontWeight:900,color:"#1e293b",marginBottom:10 }}>العلاقة التكاملية بين التدقيق والأداء المالي</h2>
        <div className="accent accent-blue" style={{ margin:"0 auto 28px" }}/>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:16,maxWidth:880,margin:"0 auto 24px",textAlign:"right" }}>
          {chs.map((c,i)=>(
            <div key={i} className="s13n glass lift" style={{ padding:"28px 20px",borderRadius:18,textAlign:"center" }}>
              <div style={{ fontSize:"2rem",marginBottom:12 }}>{c.icon}</div>
              <div style={{ fontWeight:700,color:c.color,fontSize:"0.92rem",lineHeight:1.5 }}>{c.text}</div>
            </div>
          ))}
        </div>
        <div className="s13cn glass" style={{ padding:"20px 28px",borderRadius:16,maxWidth:780,margin:"0 auto",textAlign:"right",background:"linear-gradient(135deg,rgba(14,165,233,0.06),rgba(139,92,246,0.06))" }}>
          <p style={{ color:"#334155",lineHeight:1.85,fontSize:"0.93rem" }}>التدقيق الداخلي أداة فعالة في تحسين الأداء المالي، عبر تقديم التوصيات ومساعدة الإدارة في مواجهة المخاطر وترشيد الموارد.</p>
        </div>
      </SW>
    </div>
  );
}

function S14() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s14c",{ y:40,opacity:0,duration:0.7,stagger:0.12,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-sky">
      <div className="grid-lines" style={{ position:"absolute",inset:0,opacity:0.5 }}/>
      <Orbs v={1}/>
      {/* 🖼 IMAGE_PROMPT: "Scientific research methodology framework, structured grid of interconnected method cards — descriptive approach, analytical study, field survey — laid out on a clean light blue surface, academic planning concept, organized and precise, minimal corporate infographic style" */}
      <SlideImg src="https://images.unsplash.com/photo-1434030216411-0b793f4b6587?auto=format&fit=crop&w=900&q=80" bgColor="#e8f5ff" side="left" />
      <SW>
        <span className="chip chip-teal" style={{ marginBottom:16,display:"inline-flex" }}>منهجية الدراسة</span>
        <h2 className="gt-ocean" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:10 }}>المنهج والإطار</h2>
        <div className="accent accent-teal" style={{ marginBottom:28 }}/>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:16,maxWidth:900 }}>
          {[
            { icon:"📚",title:"المنهج النظري",desc:"المنهج الوصفي التحليلي في الجانب النظري",color:"#0ea5e9" },
            { icon:"🔬",title:"المنهج التطبيقي",desc:"منهج دراسة الحالة في الجانب التطبيقي",color:"#7c3aed" },
            { icon:"📍",title:"الحدود المكانية",desc:"المديرية العامة لمؤسسة ميناء وهران — مديرية التدقيق الداخلي",color:"#10b981" },
            { icon:"📅",title:"الحدود الزمانية",desc:"النظري: ديسمبر 2025 → أفريل 2026\nالتطبيقي: 05 → 09 أفريل 2026",color:"#f59e0b" },
          ].map(c=>(
            <div key={c.title} className="s14c glass lift" style={{ padding:"26px 22px",borderRadius:18 }}>
              <div style={{ fontSize:"2rem",marginBottom:12 }}>{c.icon}</div>
              <div style={{ fontWeight:800,color:c.color,marginBottom:8 }}>{c.title}</div>
              <p style={{ color:"#475569",fontSize:"0.88rem",lineHeight:1.7,whiteSpace:"pre-line" }}>{c.desc}</p>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S15() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s15t",{ x:40,opacity:0,duration:0.75,stagger:0.15,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-pearl">
      <Orbs v={2}/>
      {/* 🖼 IMAGE_PROMPT: "Professional one-on-one interview in a modern corporate office, researcher holding a structured questionnaire across a clean desk from a subject, neutral daylight, pearl-white and soft blue tones, data collection concept, candid documentary corporate photography style" */}
      <SlideImg src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=80" bgColor="#f8fafc" side="left" />
      <SW>
        <span className="chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>أدوات جمع البيانات</span>
        <h2 className="gt-blue" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:28 }}>منهجية جمع البيانات</h2>
        <div style={{ display:"flex",flexWrap:"wrap",gap:16,maxWidth:900,marginBottom:24 }}>
          {[
            { icon:"💬",title:"المقابلة",desc:"أُجريت مع مديرة مديرية التدقيق الداخلي لمؤسسة ميناء وهران.",color:"#0ea5e9" },
            { icon:"👁️",title:"الملاحظة الميدانية",desc:"تسجيل الظواهر في وقت حدوثها على أرض الواقع.",color:"#7c3aed" },
            { icon:"📄",title:"الوثائق والسجلات",desc:"الوثائق والسجلات الداخلية للمؤسسة.",color:"#10b981" },
          ].map(t=>(
            <div key={t.title} className="s15t glass lift" style={{ flex:"1 1 220px",padding:"28px 22px",borderRadius:18 }}>
              <div style={{ fontSize:"2rem",marginBottom:12 }}>{t.icon}</div>
              <div style={{ fontWeight:800,color:t.color,marginBottom:8 }}>{t.title}</div>
              <p style={{ color:"#475569",fontSize:"0.88rem",lineHeight:1.65 }}>{t.desc}</p>
            </div>
          ))}
        </div>
        <div className="s15t glass" style={{ padding:"18px 24px",borderRadius:14,maxWidth:480,display:"flex",gap:14,alignItems:"center" }}>
          <div style={{ fontSize:"1.6rem" }}>👤</div>
          <div>
            <div style={{ fontSize:"0.62rem",fontWeight:700,color:"#94a3b8",letterSpacing:"0.1em",fontFamily:"'Inter',sans-serif",marginBottom:4,textTransform:"uppercase" }}>عينة الدراسة</div>
            <p style={{ fontWeight:700,color:"#334155",fontSize:"0.93rem" }}>مديرة مديرية التدقيق الداخلي بمؤسسة ميناء وهران</p>
          </div>
        </div>
      </SW>
    </div>
  );
}

function S16() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s16i",{ scale:0.92,opacity:0,duration:0.8,stagger:0.18,ease:"back.out(1.4)",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-mint">
      <Orbs v={1}/>
      {/* 🖼 IMAGE_PROMPT: "Aerial wide-angle photograph of a modern Mediterranean seaport at golden hour, organized container terminals and cargo ships at dock, vibrant blue ocean, clear sky, mint and teal tones, Entreprise Portuaire d'Oran introduction concept, dramatic cinematic overhead shot" */}
      <SlideImg src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80" bgColor="#e8faf0" side="left" />
      <SW style={{ maxWidth:860 }}>
        <span className="s16i chip chip-teal" style={{ marginBottom:16,display:"inline-flex" }}>تعريف بالمؤسسة</span>
        <div className="s16i glass lift" style={{ padding:"30px 32px",borderRadius:20,marginBottom:20 }}>
          <div style={{ display:"flex",alignItems:"center",gap:16,marginBottom:20 }}>
            <div style={{ width:64,height:64,borderRadius:18,background:"linear-gradient(135deg,#0ea5e9,#0284c7)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 10px 28px rgba(14,165,233,0.3)",flexShrink:0 }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M4 24L4 16L16 6L28 16L28 24" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <rect x="11" y="17" width="10" height="7" rx="2" stroke="white" strokeWidth="2"/>
              </svg>
            </div>
            <div>
              <div style={{ fontWeight:900,fontSize:"1.3rem",color:"#0284c7" }}>Entreprise Portuaire d'Oran</div>
              <div style={{ color:"#64748b",fontSize:"0.88rem" }}>مؤسسة ميناء وهران — EPO</div>
            </div>
          </div>
          <p style={{ color:"#475569",lineHeight:1.9,fontSize:"0.95rem" }}>مؤسسة ذات طابع اقتصادي تنشط في الشكل القانوني <strong style={{ color:"#0284c7" }}>شركة ذات أسهم (S.P.A)</strong>، تتمتع باستقلالية مالية وتشرف عليها وزارة النقل ومجمع <strong>SERPORT</strong>.</p>
        </div>
        <div className="s16i glass" style={{ padding:"20px 28px",borderRadius:16 }}>
          <div style={{ fontWeight:800,color:"#0284c7",marginBottom:8 }}>النشأة</div>
          <p style={{ color:"#475569",fontSize:"0.93rem",lineHeight:1.7 }}>أُنشئت بموجب المرسوم الرئاسي رقم <strong>82-289</strong> المؤرخ في <strong>14 أوت 1982</strong>، وأصبحت كيانًا مستقلاً في <strong>نوفمبر 1982</strong>.</p>
        </div>
      </SW>
    </div>
  );
}

function S17() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".s17st",{ y:-30,opacity:0,duration:0.7,stagger:0.12,ease:"back.out(1.6)",delay:0.1 });
      gsap.from(".s17ac",{ x:30,opacity:0,duration:0.7,stagger:0.1,ease:"power3.out",delay:0.55 });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-sky">
      <div className="dot-grid" style={{ position:"absolute",inset:0,opacity:0.6 }}/>
      <Orbs v={3}/>
      {/* 🖼 IMAGE_PROMPT: "Corporate KPI dashboard for a port authority, showing employee count badge, capital figure card and DZORN international code chip, clean data tiles on a translucent blue-glass panel, teal and sky-blue gradient, operational statistics concept, futuristic minimal UI design" */}
      <SlideImg src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=900&q=80" bgColor="#e8f5ff" side="left" />
      <SW>
        <span className="chip chip-teal" style={{ marginBottom:16,display:"inline-flex" }}>EPO — معلومات عامة</span>
        <h2 className="gt-blue" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:28 }}>مؤسسة ميناء وهران بالأرقام</h2>
        <div style={{ display:"flex",gap:14,flexWrap:"wrap",marginBottom:24 }}>
          {[{icon:"💰",value:"4 مليار دج",label:"رأس المال",color:"#0ea5e9"},{icon:"👥",value:"+2300 عامل",label:"عدد العمال",color:"#7c3aed"},{icon:"🌍",value:"DZORN",label:"الرمز الدولي",color:"#10b981"}].map(s=>(
            <div key={s.label} className="s17st glass lift" style={{ flex:"1 1 180px",padding:"24px",borderRadius:18,textAlign:"center" }}>
              <div style={{ fontSize:"2rem",marginBottom:10 }}>{s.icon}</div>
              <div style={{ fontSize:"1.4rem",fontWeight:900,color:s.color }}>{s.value}</div>
              <div style={{ color:"#94a3b8",fontSize:"0.78rem",marginTop:4 }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div className="glass" style={{ padding:"24px 28px",borderRadius:18,maxWidth:600 }}>
          <h3 style={{ fontWeight:800,color:"#1e293b",marginBottom:14 }}>أنشطة المؤسسة</h3>
          <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
            {["إدارة وتشغيل الميناء التجاري لمدينة وهران","معالجة الحاويات والبضائع العامة","شحن وتفريغ الحبوب","نقل المسافرين"].map(a=>(
              <div key={a} className="s17ac" style={{ display:"flex",alignItems:"center",gap:12 }}>
                <div style={{ width:8,height:8,borderRadius:"50%",background:"#0ea5e9",flexShrink:0 }}/>
                <span style={{ color:"#475569",fontSize:"0.91rem" }}>{a}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop:14,fontSize:"0.78rem",color:"#94a3b8" }}>📍 01 شارع 20 أوت – وهران</div>
        </div>
      </SW>
    </div>
  );
}

function S18() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s18i",{ y:30,opacity:0,duration:0.8,stagger:0.18,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-lavender">
      <Orbs v={2}/>
      {/* 🖼 IMAGE_PROMPT: "Research findings summary presentation, clean result cards with tick marks and concise insight text laid out on a soft lavender surface, academic achievement and conclusion concept, purple and white palette, flat-lay minimal design, corporate academic photography" */}
      <SlideImg src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80" bgColor="#f0e8ff" side="left" />
      <SW style={{ maxWidth:820 }}>
        <span className="s18i chip chip-purple" style={{ marginBottom:16,display:"inline-flex" }}>أهم النتائج</span>
        <h2 className="s18i gt-purple" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:10 }}>النتائج — الجانب النظري</h2>
        <div className="s18i accent accent-purple" style={{ marginBottom:28 }}/>
        {[
          { num:1,color:"#7c3aed",title:"التدقيق الداخلي — الطبيعة والمرجعية",desc:"وظيفة مستقلة وموضوعية ذات طابع استشاري وتأكيدي، تستند إلى معايير IIA وإطار IPPF وإطار COSO 2013." },
          { num:2,color:"#0ea5e9",title:"العلاقة مع الأداء المالي",desc:"توجد علاقة تكاملية وطردية بين التدقيق الداخلي والأداء المالي، حيث يعزز كل منهما الآخر." },
        ].map(item=>(
          <div key={item.num} className="s18i glass lift" style={{ padding:"26px 28px",borderRadius:16,marginBottom:16 }}>
            <div style={{ display:"flex",gap:14,alignItems:"flex-start" }}>
              <div style={{ width:44,height:44,borderRadius:14,background:`linear-gradient(135deg,${item.color},${item.color}99)`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontWeight:900,color:"white",fontSize:"1.05rem",fontFamily:"'Inter',sans-serif" }}>{item.num}</div>
              <div>
                <div style={{ fontWeight:800,color:item.color,marginBottom:8 }}>{item.title}</div>
                <p style={{ color:"#475569",lineHeight:1.8,fontSize:"0.93rem" }}>{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </SW>
    </div>
  );
}

function S19() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s19i",{ x:-40,opacity:0,duration:0.7,stagger:0.12,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  const findings = ["انتقلت وظيفة التدقيق الداخلي من خلية تابعة إلى مديرية مستقلة في جويلية 2025.","تضم ثلاثة أقسام: التدقيق، أنظمة التسيير، والامتثال القانوني.","تعتمد المديرية على مصفوفة المخاطر وبرنامج تدقيق سنوي.","يتركز نشاط التدقيق على المديريات ذات رقم الأعمال المرتفع."];
  return (
    <div ref={ref} className="slide bg-sky">
      <div className="dot-grid" style={{ position:"absolute",inset:0,opacity:0.5 }}/>
      <Orbs v={1}/>
      {/* 🖼 IMAGE_PROMPT: "Field audit team inside a modern corporate operations office, auditor reviewing internal control checklists on a tablet with port operations visible in the background, teal and sky-blue palette, field research concept, candid professional documentary photography" */}
      <SlideImg src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80" bgColor="#e8f5ff" side="left" />
      <SW>
        <span className="chip chip-teal" style={{ marginBottom:16,display:"inline-flex" }}>النتائج الميدانية</span>
        <h2 className="gt-ocean" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:10 }}>مؤسسة ميناء وهران — الجانب الميداني</h2>
        <div className="accent accent-teal" style={{ marginBottom:28 }}/>
        <div style={{ display:"flex",flexDirection:"column",gap:14,maxWidth:820 }}>
          {findings.map((f,i)=>(
            <div key={i} className="s19i glass lift" style={{ padding:"20px 24px",borderRadius:14,display:"flex",gap:16,alignItems:"center" }}>
              <div style={{ width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#0ea5e9,#22d3ee)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontWeight:900,color:"white",fontSize:"0.85rem",fontFamily:"'Inter',sans-serif",boxShadow:"0 4px 12px rgba(14,165,233,0.3)" }}>{i+1}</div>
              <p style={{ color:"#334155",lineHeight:1.7,fontSize:"0.94rem",fontWeight:500 }}>{f}</p>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S20() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s20i",{ scale:0.88,opacity:0,duration:0.7,stagger:0.12,ease:"back.out(1.5)",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-pearl">
      <Orbs v={0}/>
      {/* 🖼 IMAGE_PROMPT: "Digital time-tracking and workforce efficiency dashboard, Time Sheet module displayed on a glowing tablet, colored work-hour allocation bars and performance improvement indicators, pearl-white background, blue accent data labels, process optimization case study concept, minimal corporate UI" */}
      <SlideImg src="https://images.unsplash.com/photo-1501139083538-0139b397231e?auto=format&fit=crop&w=900&q=80" bgColor="#f8fafc" side="left" />
      <SW style={{ maxWidth:880 }}>
        <span className="s20i chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>النتائج المتوصل إليها</span>
        <h2 className="s20i gt-blue" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:20 }}>نتائج حالة Time Sheet</h2>
        <div className="s20i glass" style={{ padding:"22px 28px",borderRadius:16,marginBottom:24 }}>
          <p style={{ color:"#475569",lineHeight:1.9 }}>تجسّدت فعالية التدقيق ميدانيًا من خلال حالة <strong style={{ color:"#0284c7" }}>مصلحة Time Sheet</strong> بقسم التشوين والتفريغ. تعتمد المؤسسة حاليًا على <strong>معيار الجودة</strong>، مع توجه تدريجي نحو المعايير الدولية.</p>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:14 }}>
          {[{icon:"✅",label:"تقليص الأخطاء",color:"#10b981"},{icon:"🔒",label:"سد ثغرات الاختلاس",color:"#0ea5e9"},{icon:"📋",label:"تحسين دقة الفوترة",color:"#7c3aed"},{icon:"📈",label:"زيادة الإيرادات",color:"#f59e0b"}].map(r=>(
            <div key={r.label} className="s20i glass lift" style={{ padding:"22px",borderRadius:16,textAlign:"center" }}>
              <div style={{ fontSize:"1.8rem",marginBottom:10 }}>{r.icon}</div>
              <div style={{ fontWeight:800,color:r.color,fontSize:"0.9rem" }}>{r.label}</div>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function SHyp({ items }: { items: { title: string; reason: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".hypi",{ y:30,opacity:0,duration:0.75,stagger:0.16,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-lavender">
      <Orbs v={2}/>
      <SW style={{ maxWidth:860 }}>
        <span className="hypi chip chip-purple" style={{ marginBottom:16,display:"inline-flex" }}>اختبار الفرضيات</span>
        <h2 className="hypi gt-purple" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:10 }}>اختبار صحة الفرضيات</h2>
        <div className="hypi accent accent-purple" style={{ marginBottom:24 }}/>
        <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
          {items.map((t,i)=>(
            <div key={i} className="hypi glass lift" style={{ padding:"24px 28px",borderRadius:18 }}>
              <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:14 }}>
                <div className="check-badge"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6L4.5 8.5L10 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
                <div style={{ fontWeight:800,color:"#1e293b" }}>{t.title}</div>
              </div>
              <div style={{ background:"rgba(16,185,129,0.06)",borderRadius:10,padding:"14px 18px",borderRight:"3px solid #10b981" }}>
                <div style={{ fontSize:"0.62rem",fontWeight:700,color:"#10b981",letterSpacing:"0.1em",fontFamily:"'Inter',sans-serif",marginBottom:6,textTransform:"uppercase" }}>المبرر</div>
                <p style={{ color:"#475569",lineHeight:1.75,fontSize:"0.91rem" }}>{t.reason}</p>
              </div>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S24() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s24i",{ y:30,opacity:0,duration:0.8,stagger:0.14,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-sky">
      <div className="grid-lines" style={{ position:"absolute",inset:0,opacity:0.5 }}/>
      <Orbs v={3}/>
      {/* 🖼 IMAGE_PROMPT: "Business professional standing at a bright open window overlooking a cityscape, holding a final signed audit report, achievement and conclusion moment, warm morning light, sky-blue and gold tones, success and closure concept, cinematic corporate photography, wide shallow depth of field" */}
      <SlideImg src="https://images.unsplash.com/photo-1559526324-593bc073d938?auto=format&fit=crop&w=900&q=80" bgColor="#e8f5ff" side="left" />
      <SW style={{ maxWidth:840 }}>
        <span className="s24i chip chip-blue" style={{ marginBottom:16,display:"inline-flex" }}>الخاتمة</span>
        <h2 className="s24i gt-blue" style={{ fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:900,marginBottom:10 }}>خلاصة الدراسة</h2>
        <div className="s24i accent accent-blue" style={{ marginBottom:24 }}/>
        <div className="s24i glass" style={{ padding:"26px 30px",borderRadius:18,marginBottom:22 }}>
          <p style={{ lineHeight:2,color:"#334155",fontSize:"0.97rem" }}>توصلنا إلى أن التدقيق الداخلي يُمثّل <strong style={{ color:"#0284c7" }}>آلية أساسية</strong> في تحسين الأداء المالي، من خلال دوره المحوري في:</p>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:12 }}>
          {["تعزيز الرقابة الداخلية.","تقليل الأخطاء والتجاوزات.","ترشيد التكاليف.","تحسين جودة المعلومات المالية واتخاذ القرارات."].map((p,i)=>(
            <div key={i} className="s24i glass-sm lift" style={{ padding:"18px 16px",borderRadius:14,display:"flex",gap:10,alignItems:"flex-start" }}>
              <div className="check-badge" style={{ width:24,height:24,marginTop:2 }}><svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5L4 7.5L8.5 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
              <span style={{ color:"#334155",fontSize:"0.87rem",lineHeight:1.55 }}>{p}</span>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S25() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s25i",{ scale:0.9,opacity:0,duration:0.7,stagger:0.14,ease:"back.out(1.5)",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-lavender">
      <Orbs v={2}/>
      {/* 🖼 IMAGE_PROMPT: "Futuristic digital audit model, AI-assisted compliance engine shown as holographic data streams and risk matrices on transparent luminous panels, three-pillar architecture concept, soft violet and white, modern tech transformation in internal auditing, futuristic corporate illustration" */}
      <SlideImg src="https://images.unsplash.com/photo-1535378917042-10a22c95931a?auto=format&fit=crop&w=900&q=80" bgColor="#f0e8ff" side="left" />
      <SW style={{ maxWidth:840 }}>
        <span className="s25i chip chip-purple" style={{ marginBottom:16,display:"inline-flex" }}>الخاتمة — تابع</span>
        <h2 className="s25i gt-purple" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,marginBottom:24 }}>نموذج حديث للتدقيق الداخلي</h2>
        <div className="s25i glass" style={{ padding:"22px 28px",borderRadius:16,marginBottom:24 }}>
          <p style={{ lineHeight:1.9,color:"#334155" }}>تسير مؤسسة ميناء وهران في اتجاه تبني نموذج حديث للتدقيق الداخلي، قائم على ثلاثة ركائز:</p>
        </div>
        <div style={{ display:"flex",gap:16,flexWrap:"wrap",marginBottom:24 }}>
          {[{label:"الاستقلالية",icon:"⚖️",color:"#0ea5e9"},{label:"المقاربة المبنية على المخاطر",icon:"🎯",color:"#7c3aed"},{label:"التكامل مع آليات الحوكمة",icon:"🔗",color:"#10b981"}].map(p=>(
            <div key={p.label} className="s25i glass lift anim-float" style={{ flex:"1 1 200px",padding:"28px 20px",borderRadius:18,textAlign:"center" }}>
              <div style={{ fontSize:"2rem",marginBottom:12 }}>{p.icon}</div>
              <div style={{ fontWeight:800,color:p.color,fontSize:"0.93rem" }}>{p.label}</div>
            </div>
          ))}
        </div>
        <div className="s25i glass" style={{ padding:"22px 28px",borderRadius:16,borderRight:"5px solid",borderImage:"linear-gradient(180deg,#0ea5e9,#a78bfa) 1" }}>
          <p style={{ color:"#334155",fontStyle:"italic",lineHeight:1.8,fontWeight:600 }}>«مما يجعل التدقيق الداخلي شريكًا استراتيجيًا لا غنى عنه في منظومة الحوكمة المؤسسية الحديثة»</p>
        </div>
      </SW>
    </div>
  );
}

function S26() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => { gsap.from(".s26i",{ x:40,opacity:0,duration:0.75,stagger:0.14,ease:"power3.out",delay:0.1 }); }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-peach">
      <Orbs v={3}/>
      {/* 🖼 IMAGE_PROMPT: "Abstract concept of navigating institutional barriers, diverging roadblocks visualized as semi-transparent geometric shapes on a warm peach background, limited data access and short internship duration obstacles, amber and soft coral palette, modern illustrative minimal corporate style" */}
      <SlideImg src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80" bgColor="#fff0e0" side="left" />
      <SW style={{ maxWidth:820 }}>
        <span className="s26i chip chip-rose" style={{ marginBottom:16,display:"inline-flex" }}>معوقات الدراسة</span>
        <h2 className="s26i" style={{ fontSize:"clamp(1.5rem,3vw,2.3rem)",fontWeight:900,color:"#1e293b",marginBottom:10 }}>التحديات والمعوقات</h2>
        <div className="s26i accent" style={{ marginBottom:32,background:"linear-gradient(90deg,#f59e0b,#e11d48)" }}/>
        <div style={{ display:"flex",flexDirection:"column",gap:18 }}>
          {["قلة المعلومات والبيانات الرقمية، نظرًا لحداثة ترقية خلية التدقيق إلى مستوى مديرية.","صعوبة الوصول إلى بعض المعلومات بسبب غياب الرقمنة في مديرية التدقيق الداخلي.","قِصر المدة المخصصة للتربص الميداني."].map((o,i)=>(
            <div key={i} className="s26i glass lift" style={{ padding:"22px 26px",borderRadius:16,display:"flex",gap:16,alignItems:"flex-start" }}>
              <div style={{ width:40,height:40,borderRadius:12,background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.18)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:"1.1rem" }}>⚠️</div>
              <p style={{ color:"#334155",lineHeight:1.8,fontSize:"0.95rem" }}>{o}</p>
            </div>
          ))}
        </div>
      </SW>
    </div>
  );
}

function S27() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".s27i",{ y:30,opacity:0,duration:0.65,stagger:0.09,ease:"power3.out",delay:0.1 });
      gsap.from(".s27f",{ scale:0,opacity:0,duration:1,ease:"back.out(1.6)",delay:1 });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className="slide bg-hero">
      <div className="grid-lines" style={{ position:"absolute",inset:0,opacity:0.5 }}/>
      <Orbs v={0}/>
      {/* 🖼 IMAGE_PROMPT: "Future research vision concept, multiple luminous pathways converging toward a bright open horizon, AI-driven audit innovation and digital transformation themes, soft purple-to-blue gradient sky, futuristic inspirational minimal landscape, wide cinematic format, light airy atmosphere" */}
      <SlideImg src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80" bgColor="#e8f4ff" side="left" />
      <SW style={{ textAlign:"center" }}>
        <span className="s27i chip chip-purple" style={{ marginBottom:16,display:"inline-flex" }}>آفاق البحث المستقبلية</span>
        <h2 className="s27i gt-purple" style={{ fontSize:"clamp(1.6rem,3.5vw,2.6rem)",fontWeight:900,marginBottom:10 }}>مستقبل البحث في التدقيق الداخلي</h2>
        <div className="s27i accent accent-purple" style={{ margin:"0 auto 28px" }}/>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14,maxWidth:900,margin:"0 auto 32px",textAlign:"right" }}>
          {[
            { icon:"🤖",text:"أثر الذكاء الاصطناعي في تطوير التدقيق الداخلي والكشف عن الاحتيال" },
            { icon:"💻",text:"التدقيق الداخلي في ظل التحول الرقمي للمؤسسات الجزائرية" },
            { icon:"🌱",text:"دور التدقيق في تحسين الأداء غير المالي (ESG)" },
            { icon:"⚓",text:"التدقيق وإدارة المخاطر المؤسسية (ERM) في قطاع الموانئ" },
            { icon:"🔬",text:"التدقيق الداخلي ومكافحة الفساد في المؤسسات العمومية الجزائرية" },
            { icon:"📊",text:"دراسة كمية مقارنة باستخدام نماذج إحصائية متقدمة" },
          ].map((p,i)=>(
            <div key={i} className="s27i glass lift" style={{ padding:"20px 18px",borderRadius:16,display:"flex",gap:12,alignItems:"flex-start" }}>
              <div style={{ fontSize:"1.4rem",flexShrink:0 }}>{p.icon}</div>
              <p style={{ color:"#334155",lineHeight:1.65,fontSize:"0.87rem" }}>{p.text}</p>
            </div>
          ))}
        </div>
        <div className="s27f">
          <div style={{ display:"inline-flex",alignItems:"center",gap:14,padding:"14px 36px",background:"linear-gradient(135deg,#0ea5e9,#7c3aed)",borderRadius:999,boxShadow:"0 12px 36px rgba(14,165,233,0.32)" }}>
            <span style={{ color:"white",fontWeight:800,fontSize:"1.05rem" }}>شكرًا على الاهتمام</span>
          </div>
        </div>
      </SW>
    </div>
  );
}

// ─── Slide Definitions ────────────────────────────────────────────────────────
const SLIDE_COMPONENTS = [
  S01, S02, S03, S04, S05, S06, S07, S08, S09, S10,
  S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
  () => <SHyp items={[{ title:"الفرضية الأولى: يساهم التدقيق في تعزيز الرقابة الداخلية ✔️", reason:"اعتماد مصفوفة المخاطر وبرنامج سنوي وخضوع المخرجات للجنة التدقيق، مما يضمن رقابة فعالة ومستمرة." }]}/>,
  () => <SHyp items={[{ title:"الفرضية الثانية: يساهم التدقيق في تقليص الأخطاء والتجاوزات ✔️", reason:"حالة Time Sheet دليل ميداني على سد ثغرات الاختلاس وفرض إجراءات وعقوبات." },{ title:"الفرضية الثالثة: يساهم التدقيق في ترشيد التكاليف وتحسين الموارد ✔️", reason:"معالجة مواطن الهدر في التشوين والتفريغ وتحسين كفاءة الموارد." }]}/>,
  () => <SHyp items={[{ title:"الفرضية الرابعة: يساهم التدقيق في تحسين جودة المعلومات واتخاذ القرارات ✔️", reason:"تقارير دورية موثوقة تُبنى عليها قرارات الإدارة العليا." },{ title:"الفرضية الرئيسية محققة ✔️ — يساهم التدقيق الداخلي في تحسين الأداء المالي", reason:"بناءً على قبول الفرضيات الأربع وما أكدته الدراسة الميدانية بمؤسسة ميناء وهران." }]}/>,
  S24, S25, S26, S27,
] as const;

const TOTAL = SLIDE_COMPONENTS.length;

// ─── Desktop Scale Hook ────────────────────────────────────────────────────────
function usePresentationScale(canvasW = 1280, canvasH = 720) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const calc = () => {
      const sw = window.innerWidth;
      const sh = window.innerHeight;
      const padding = 32;
      setScale(Math.min((sw - padding) / canvasW, (sh - padding) / canvasH));
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, [canvasW, canvasH]);
  return scale;
}

// ─── Presentation Engine ──────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [current, setCurrent] = useState(0);
  const busy = useRef(false);
  const scale = usePresentationScale();
  // One ref per slide wrapper div
  const slideRefs = useRef<(HTMLDivElement | null)[]>(Array(TOTAL).fill(null));

  const go = useCallback((dir: "next" | "prev") => {
    if (busy.current) return;
    const next = dir === "next" ? current + 1 : current - 1;
    if (next < 0 || next >= TOTAL) return;
    busy.current = true;

    const tr = buildTransition(next, dir === "next");
    const outEl = slideRefs.current[current];
    const inEl  = slideRefs.current[next];
    if (!outEl || !inEl) { busy.current = false; return; }

    // Bring incoming above the outgoing, set initial position
    gsap.set(inEl, { ...tr.inFrom, display: "flex", zIndex: 3, pointerEvents: "none" });
    gsap.set(outEl, { zIndex: 2, pointerEvents: "none" });

    gsap.timeline({
      defaults: { duration: 0.88, ease: "power2.inOut" },
      onComplete: () => {
        // Reset outgoing to hidden
        gsap.set(outEl, { display: "none", zIndex: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)", opacity: 1 });
        gsap.set(inEl,  { zIndex: 2, x: 0, y: 0, scale: 1, filter: "blur(0px)", opacity: 1, pointerEvents: "auto" });
        setCurrent(next);
        busy.current = false;
      },
    })
    .to(outEl, tr.out, 0)
    .to(inEl,  { x: 0, y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }, 0.12);
  }, [current]);

  const jumpTo = useCallback((idx: number) => {
    if (idx === current || busy.current) return;
    const dir = idx > current ? "next" : "prev";
    busy.current = false; // allow
    const savedCurrent = current;
    setCurrent(idx); // temporarily update to allow go() to work
    // manually trigger go logic
    const tr = buildTransition(idx, dir === "next");
    const outEl = slideRefs.current[savedCurrent];
    const inEl  = slideRefs.current[idx];
    if (!outEl || !inEl) return;
    busy.current = true;
    gsap.set(inEl, { ...tr.inFrom, display: "flex", zIndex: 3, pointerEvents: "none" });
    gsap.set(outEl, { zIndex: 2, pointerEvents: "none" });
    gsap.timeline({
      defaults: { duration: 0.88, ease: "power2.inOut" },
      onComplete: () => {
        gsap.set(outEl, { display: "none", zIndex: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)", opacity: 1 });
        gsap.set(inEl,  { zIndex: 2, x: 0, y: 0, scale: 1, filter: "blur(0px)", opacity: 1, pointerEvents: "auto" });
        busy.current = false;
      },
    })
    .to(outEl, tr.out, 0)
    .to(inEl,  { x: 0, y: 0, opacity: 1, scale: 1, filter: "blur(0px)" }, 0.12);
  }, [current]);

  // Keyboard / wheel / touch
  useEffect(() => {
    if (!loaded) return;
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight","ArrowDown"," "].includes(e.key)) { e.preventDefault(); go("next"); }
      if (["ArrowLeft","ArrowUp"].includes(e.key))         { e.preventDefault(); go("prev"); }
    };
    let lastWhl = 0;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now(); if (now - lastWhl < 780) return; lastWhl = now;
      if (e.deltaY > 0) go("next"); else go("prev");
    };
    let ty = 0;
    const onTS = (e: TouchEvent) => { ty = e.touches[0].clientY; };
    const onTE = (e: TouchEvent) => { const d = ty - e.changedTouches[0].clientY; if (Math.abs(d) > 50) { if (d > 0) go("next"); else go("prev"); } };
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel",   onWheel, { passive: false });
    window.addEventListener("touchstart", onTS);
    window.addEventListener("touchend",   onTE);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel",   onWheel);
      window.removeEventListener("touchstart", onTS);
      window.removeEventListener("touchend",   onTE);
    };
  }, [loaded, go]);

  const toggleFS = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  };

  if (!loaded) return <Loader onDone={() => setLoaded(true)} />;

  return (
    <div className="pres-shell" style={{ direction: "rtl" }}>
      {/* Fullscreen button — outside canvas, fixed to viewport */}
      <button className="fullscreen-btn" onClick={toggleFS} style={{ position:"fixed" }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M1 5V2H4M12 2H15V5M15 11V14H12M4 14H1V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>

      {/* 16:9 scaled canvas — click to fullscreen */}
      <div
        className="pres-canvas"
        style={{ transform: `scale(${scale})`, cursor: "pointer" }}
        onDoubleClick={toggleFS}
      >
        {/* Progress bar */}
        <div className="progress-bar" style={{ position:"absolute" }}>
          <div className="progress-fill" style={{ width: `${((current + 1) / TOTAL) * 100}%` }} />
        </div>

        {/* All slides pre-rendered; only current is display:flex, others display:none */}
        {SLIDE_COMPONENTS.map((Comp, i) => (
          <div
            key={i}
            ref={el => { slideRefs.current[i] = el; }}
            style={{
              position: "absolute", inset: 0,
              display: i === 0 ? "flex" : "none",
              zIndex: i === 0 ? 2 : 1,
              willChange: "transform, opacity, filter",
            }}
          >
            <Comp />
          </div>
        ))}

        {/* Nav dots (up to 9 visible) */}
        <div className="nav-dots" style={{ position:"absolute", direction:"ltr" }}>
          {Array.from({ length: Math.min(9, TOTAL) }, (_, i) => {
            const offset = Math.max(0, Math.min(current - 4, TOTAL - 9));
            const idx = offset + i;
            return <button key={idx} className={`nav-dot ${idx === current ? "active" : ""}`} onClick={() => jumpTo(idx)} />;
          })}
        </div>

        {/* Arrow buttons */}
        <div className="nav-arrows" style={{ position:"absolute" }}>
          <button className="nav-btn" onClick={() => go("prev")} disabled={current === 0}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2L5 7L9 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button className="nav-btn" onClick={() => go("next")} disabled={current === TOTAL - 1}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 2L9 7L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>

        {/* Counter */}
        <div className="slide-counter" style={{ position:"absolute" }}>{String(current + 1).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}</div>

        {/* First slide hint */}
        {current === 0 && (
          <div style={{ position:"absolute",bottom:68,left:"50%",transform:"translateX(-50%)",zIndex:200,display:"flex",alignItems:"center",gap:7,opacity:0.45,fontFamily:"'Inter',sans-serif",fontSize:"0.67rem",color:"#64748b",letterSpacing:"0.06em",pointerEvents:"none" }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M5 2L9 6.5L5 11" stroke="#94a3b8" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
            استخدم الأسهم أو عجلة الفأرة للتنقل
          </div>
        )}
      </div>
    </div>
  );
}
