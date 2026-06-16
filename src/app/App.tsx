import { useState, useEffect, useRef } from "react";
import {
  Instagram,
  ArrowRight,
  Clock,
  ShieldCheck,
  Package,
  Menu,
  X,
  MapPin,
  Phone,
  Check,
  ChevronLeft,
  Scissors,
} from "lucide-react";

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const FEATURES = [
  {
    icon: Clock,
    num: "01",
    title: "Book in Seconds",
    body: "No phone calls. No waiting rooms. Lock in your time online — any hour, any day.",
  },
  {
    icon: ShieldCheck,
    num: "02",
    title: "Spotless & Sanitized",
    body: "Fresh single-use blades and hospital-grade sanitation between every client. No exceptions.",
  },
  {
    icon: Package,
    num: "03",
    title: "Top-Tier Product",
    body: "Premium matte-finish clays and crisp tonics — nothing basic ever touches your hair.",
  },
];

const SERVICES = [
  {
    num: "01",
    name: "The Signature Fade",
    price: "$45",
    duration: "45 min",
    desc: "Skin-fades, drop-fades, and tapers executed under studio-grade lighting. Includes hot towel finish.",
  },
  {
    num: "02",
    name: "Textured Crop & Style",
    price: "$40",
    duration: "50 min",
    desc: "Modern scissor work, precise texturizing, and a personalized styling walkthrough you can replicate at home.",
  },
  {
    num: "03",
    name: "Line-Up & Beard",
    price: "$30",
    duration: "35 min",
    desc: "Razor-sharp edge-up along the hairline paired with detailed beard sculpting and hot towel preparation.",
  },
  {
    num: "04",
    name: "Hot Towel Shave",
    price: "$35",
    duration: "40 min",
    desc: "Traditional straight-razor shave with warm lather, double hot towels, and a soothing post-shave balm.",
  },
  {
    num: "05",
    name: "The Junior Cut",
    price: "$25",
    duration: "30 min",
    desc: "Patient, kid-friendly cuts for ages 12 and under. Same precision, zero stress — snacks on us.",
  },
];

const TEAM = [
  {
    name: "Malik Hassan",
    title: "Head Barber",
    specialty: "Signature Fades",
    years: "8 yrs",
    img: "https://images.unsplash.com/photo-1627890458144-4c0c481bf4b8?w=500&h=640&fit=crop&auto=format",
    alt: "Malik Hassan, Head Barber at NYX",
  },
  {
    name: "Reyes Cruz",
    title: "Senior Fade Specialist",
    specialty: "Skin & Drop Fades",
    years: "5 yrs",
    img: "https://images.unsplash.com/photo-1754473397061-e18dc1091855?w=500&h=640&fit=crop&auto=format",
    alt: "Reyes Cruz, Senior Fade Specialist at NYX",
  },
  {
    name: "Jordan Webb",
    title: "Texture & Style Expert",
    specialty: "Crops & Textured Cuts",
    years: "4 yrs",
    img: "https://images.unsplash.com/photo-1760004941335-6feccb7f800a?w=500&h=640&fit=crop&auto=format",
    alt: "Jordan Webb, Texture and Style Expert at NYX",
  },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1589985523654-936539ff49c0?w=600&h=800&fit=crop&auto=format", alt: "Client in barber chair", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1621605810691-86520f5b5262?w=600&h=400&fit=crop&auto=format", alt: "Professional clippers close-up", span: "" },
  { src: "https://images.unsplash.com/photo-1553519371-e9eeabba42ab?w=600&h=400&fit=crop&auto=format", alt: "Precision haircut close-up", span: "" },
  { src: "https://images.unsplash.com/photo-1522123436910-416191f97bfe?w=600&h=800&fit=crop&auto=format", alt: "Barber working with client", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1621605817954-50992699848a?w=600&h=400&fit=crop&auto=format", alt: "Barber tools on wooden surface", span: "" },
  { src: "https://images.unsplash.com/photo-1669568921948-f0346e0ee73e?w=600&h=400&fit=crop&auto=format", alt: "Fresh fade result", span: "" },
];

const TESTIMONIALS = [
  {
    quote: "Best fade I've had in years. Booked online in 20 seconds and walked out looking sharp. This is my shop now.",
    name: "Andre Thompson",
    detail: "Regular since 2024",  },
  {
    quote: "Malik takes his time and actually listens. The hot towel finish is unreal. Worth every dollar.",
    name: "Devin Park",
    detail: "Signature Fade",  },
  {
    quote: "Clean shop, great music, no waiting around. The whole vibe is different from anywhere else I've been.",
    name: "Carlos Mendez",
    detail: "Textured Crop",  },
];

const HOURS = [
  { day: "Monday", time: "Closed", closed: true },
  { day: "Tue – Thu", time: "10:00 — 8:00", closed: false },
  { day: "Friday", time: "10:00 — 9:00", closed: false },
  { day: "Saturday", time: "9:00 — 9:00", closed: false },
  { day: "Sunday", time: "11:00 — 6:00", closed: false },
];

const SHOP = {
  address: "210 Lafayette St, New York, NY 10012",
  phone: "(212) 555-0147",
  phoneHref: "tel:+12125550147",
  // Keyless Google Maps embed — works without an API key
  mapEmbed: "https://www.google.com/maps?q=210+Lafayette+St,+New+York,+NY+10012&output=embed",
  directions: "https://www.google.com/maps/dir/?api=1&destination=210+Lafayette+St+New+York+NY+10012",
};

// Booking destination. Leave empty ("") to open the built-in demo booking modal.
// Drop in a Booksy / Square / Fresha link to send clients straight there instead.
const BOOKING_URL = "";

// Time slots offered in the demo booking flow.
const TIME_SLOTS = ["10:00", "10:45", "11:30", "1:00", "1:45", "2:30", "4:00", "4:45", "5:30", "6:15"];

// Scrolling ticker phrases — `accent` ones render in purple.
const TICKER = [
  { text: "Skin Fades", accent: true },
  { text: "Hot Towel Shaves" },
  { text: "Walk-Ins Welcome", accent: true },
  { text: "Book Online 24/7" },
  { text: "Open Late — Fri & Sat", accent: true },
  { text: "210 Lafayette St" },
  { text: "Precision Over Everything", accent: true },
  { text: "Est. 2024 — NYC" },
];

/* ─────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────── */
const PRP = "#8B5CF6";
const PRP_DIM = "rgba(139,92,246,0.15)";
const PRP_MID = "rgba(139,92,246,0.35)";
const WHITE_10 = "rgba(255,255,255,0.10)";
const WHITE_6 = "rgba(255,255,255,0.06)";
const WHITE_4 = "rgba(255,255,255,0.04)";

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-2 text-[10px] tracking-[0.38em] uppercase font-medium"
      style={{ color: PRP, fontFamily: "'DM Mono', monospace" }}
    >
      <span style={{ color: PRP_MID }}>——</span>
      {children}
    </span>
  );
}

function Divider() {
  return (
    <div
      className="w-full h-px"
      style={{ background: `linear-gradient(to right, transparent, ${WHITE_10}, transparent)` }}
    />
  );
}

/* Next `count` open days starting tomorrow, skipping Mondays (closed). */
function getUpcomingDays(count: number) {
  const out: Date[] = [];
  const d = new Date();
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 1) out.push(new Date(d));
  }
  return out;
}

/* ─────────────────────────────────────────────
   BOOKING MODAL  (demo flow: service → date → time → confirm)
───────────────────────────────────────────── */
function BookingModal({
  initialService,
  onClose,
}: {
  initialService: number | null;
  onClose: () => void;
}) {
  const [step, setStep] = useState(initialService != null ? 1 : 0);
  const [service, setService] = useState<number | null>(initialService);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [done, setDone] = useState(false);

  const days = useRef(getUpcomingDays(14)).current;

  // Lock body scroll + close on Escape
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const fmtDay = (d: Date) =>
    d.toLocaleDateString("en-US", { weekday: "short" });
  const fmtNum = (d: Date) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  const STEPS = ["Service", "Date", "Details"];
  const canConfirm = service != null && date && time && name.trim().length > 1;

  const inputStyle: React.CSSProperties = {
    background: "transparent",
    borderBottom: `1px solid ${WHITE_10}`,
    color: "#F0F0F0",
    fontFamily: "'Outfit', sans-serif",
  };

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center"
      style={{ background: "rgba(5,5,5,0.78)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-[520px] max-h-[92vh] overflow-y-auto"
        style={{
          background: "#0B0B0B",
          border: `1px solid ${WHITE_10}`,
          boxShadow: "0 0 80px rgba(139,92,246,0.12)",
          animation: "fadeUp 0.4s ease both",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-1 transition-colors"
          style={{ color: "rgba(255,255,255,0.4)" }}
          aria-label="Close booking"
        >
          <X size={20} />
        </button>

        <div className="px-7 sm:px-9 py-9">
          {done ? (
            /* ── SUCCESS ── */
            <div className="text-center py-6">
              <div
                className="w-16 h-16 mx-auto mb-7 flex items-center justify-center rounded-full glow-pulse"
                style={{ background: PRP_DIM, border: `1px solid ${PRP}` }}
              >
                <Check size={28} style={{ color: PRP }} />
              </div>
              <h3 className="font-disp font-black uppercase text-white text-3xl mb-3">
                You're Booked.
              </h3>
              <p className="text-sm mb-7" style={{ color: "rgba(255,255,255,0.42)" }}>
                {service != null && SERVICES[service].name} ·{" "}
                {date && fmtNum(date)} · {time}
              </p>
              <div
                className="font-mono text-[10px] tracking-[0.18em] uppercase px-4 py-3 mb-7"
                style={{ background: WHITE_4, border: `1px solid ${WHITE_6}`, color: "rgba(255,255,255,0.32)" }}
              >
                Demo confirmation — connect a live booking system to go real.
              </div>
              <button
                onClick={onClose}
                className="w-full text-white font-bold text-[12px] tracking-[0.22em] uppercase px-9 py-4"
                style={{ background: PRP, fontFamily: "'DM Mono', monospace" }}
              >
                Done
              </button>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-8">
                <SectionLabel>Reserve Your Chair</SectionLabel>
                <h3 className="font-disp font-black uppercase text-white text-3xl mt-3">
                  Book at NYX.
                </h3>
              </div>

              {/* Step indicator */}
              <div className="flex items-center gap-2 mb-8">
                {STEPS.map((s, i) => (
                  <div key={s} className="flex-1">
                    <div
                      className="h-0.5 w-full mb-2 transition-colors duration-300"
                      style={{ background: i <= step ? PRP : WHITE_10 }}
                    />
                    <span
                      className="font-mono text-[9px] tracking-[0.22em] uppercase"
                      style={{ color: i <= step ? PRP : "rgba(255,255,255,0.25)" }}
                    >
                      {s}
                    </span>
                  </div>
                ))}
              </div>

              {/* STEP 0 — Service */}
              {step === 0 && (
                <div className="flex flex-col gap-px" style={{ background: WHITE_6 }}>
                  {SERVICES.map((s, i) => (
                    <button
                      key={s.num}
                      onClick={() => {
                        setService(i);
                        setStep(1);
                      }}
                      className="group flex items-center justify-between text-left px-5 py-4 transition-colors"
                      style={{ background: service === i ? "rgba(15,10,28,1)" : "#0A0A0A" }}
                    >
                      <div className="flex items-center gap-4">
                        <Scissors size={15} style={{ color: PRP }} />
                        <div>
                          <p className="text-white font-semibold text-sm">{s.name}</p>
                          <p className="font-mono text-[10px] tracking-wider mt-0.5" style={{ color: "rgba(255,255,255,0.3)" }}>
                            {s.duration}
                          </p>
                        </div>
                      </div>
                      <span className="font-disp font-black text-xl" style={{ color: PRP }}>
                        {s.price}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* STEP 1 — Date */}
              {step === 1 && (
                <div>
                  <div className="grid grid-cols-4 gap-2">
                    {days.map((d, i) => {
                      const sel = date?.toDateString() === d.toDateString();
                      return (
                        <button
                          key={i}
                          onClick={() => {
                            setDate(d);
                            setStep(2);
                          }}
                          className="flex flex-col items-center py-3 transition-colors"
                          style={{
                            border: `1px solid ${sel ? PRP : WHITE_10}`,
                            background: sel ? PRP_DIM : "transparent",
                          }}
                        >
                          <span className="font-mono text-[9px] tracking-wider uppercase" style={{ color: "rgba(255,255,255,0.4)" }}>
                            {fmtDay(d)}
                          </span>
                          <span className="text-white font-semibold text-sm mt-1">
                            {fmtNum(d)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2 — Time + details */}
              {step === 2 && (
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase mb-3" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Pick a time
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-7">
                    {TIME_SLOTS.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTime(t)}
                        className="py-2.5 text-sm font-mono transition-colors"
                        style={{
                          border: `1px solid ${time === t ? PRP : WHITE_10}`,
                          background: time === t ? PRP : "transparent",
                          color: time === t ? "#fff" : "rgba(255,255,255,0.6)",
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-col gap-5">
                    <input
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="text-sm py-2 outline-none placeholder:text-white/25"
                      style={inputStyle}
                    />
                    <input
                      placeholder="Phone (optional)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="text-sm py-2 outline-none placeholder:text-white/25"
                      style={inputStyle}
                    />
                  </div>

                  <button
                    disabled={!canConfirm}
                    onClick={() => setDone(true)}
                    className="w-full mt-8 text-white font-bold text-[12px] tracking-[0.22em] uppercase px-9 py-4 transition-opacity"
                    style={{
                      background: PRP,
                      fontFamily: "'DM Mono', monospace",
                      opacity: canConfirm ? 1 : 0.35,
                      cursor: canConfirm ? "pointer" : "not-allowed",
                    }}
                  >
                    Confirm Booking
                  </button>
                </div>
              )}

              {/* Back */}
              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-2 mt-7 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors"
                  style={{ color: "rgba(255,255,255,0.35)" }}
                >
                  <ChevronLeft size={13} /> Back
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   LIGHTBOX  (gallery image + process video)
───────────────────────────────────────────── */
function Lightbox({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-5 sm:p-10"
      style={{ background: "rgba(5,5,5,0.9)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-1.5"
        style={{ color: "rgba(255,255,255,0.6)" }}
        aria-label="Close"
      >
        <X size={26} />
      </button>
      <div
        className="relative max-w-5xl w-full"
        style={{ animation: "fadeUp 0.35s ease both" }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   APP
───────────────────────────────────────────── */
export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredTeam, setHoveredTeam] = useState<number | null>(null);
  const [booking, setBooking] = useState<{ service: number | null } | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Reveal sections as they scroll into view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Opens the demo booking modal — or jumps straight to BOOKING_URL once it's set.
  const openBooking = (service: number | null = null) => {
    if (BOOKING_URL) {
      window.open(BOOKING_URL, "_blank", "noopener");
      return;
    }
    setMenuOpen(false);
    setBooking({ service });
  };

  const navScrolled = scrollY > 80;

  return (
    <div
      id="top"
      style={{
        backgroundColor: "#0A0A0A",
        color: "#F0F0F0",
        fontFamily: "'Outfit', sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* ── GLOBAL STYLES ── */}
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        /* Slim themed scrollbar */
        ::-webkit-scrollbar { width: 10px; height: 10px; }
        ::-webkit-scrollbar-track { background: #0A0A0A; }
        ::-webkit-scrollbar-thumb {
          background: rgba(139,92,246,0.35);
          border: 2px solid #0A0A0A;
          border-radius: 999px;
        }
        ::-webkit-scrollbar-thumb:hover { background: rgba(139,92,246,0.6); }
        * { scrollbar-width: thin; scrollbar-color: rgba(139,92,246,0.35) #0A0A0A; }

        .font-disp { font-family: 'Big Shoulders Display', sans-serif; }
        .font-mono { font-family: 'DM Mono', monospace; }

        /* Grain overlay */
        #grain {
          position: fixed; inset: 0; z-index: 9999; pointer-events: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.025;
          mix-blend-mode: overlay;
        }

        @keyframes fadeUp {
          from { opacity:0; transform:translateY(20px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .au  { animation: fadeUp 0.65s ease both; }

        /* Scroll-reveal — applied via IntersectionObserver */
        .reveal { opacity: 0; transform: translateY(26px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .reveal.in { opacity: 1; transform: none; }

        /* Ghost letterform backdrop — oversized + bleeding off-edge on mobile */
        .ghost-letter { font-size: 78vw; }
        @media (min-width: 768px) { .ghost-letter { font-size: 44vw; } }

        .d1  { animation-delay: 0.08s; }
        .d2  { animation-delay: 0.2s; }
        .d3  { animation-delay: 0.35s; }
        .d4  { animation-delay: 0.5s; }
        .d5  { animation-delay: 0.65s; }

        @keyframes marquee {
          from { transform:translateX(0); }
          to   { transform:translateX(-50%); }
        }
        .marquee { animation: marquee 30s linear infinite; display:flex; width:max-content; }
        .marquee:hover { animation-play-state: paused; }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 30px rgba(139,92,246,0.35), 0 0 60px rgba(139,92,246,0.12); }
          50%       { box-shadow: 0 0 50px rgba(139,92,246,0.55), 0 0 90px rgba(139,92,246,0.2); }
        }
        .glow-pulse { animation: pulse-glow 3s ease-in-out infinite; }

        .service-row { transition: background 0.25s ease, border-color 0.25s ease; }
        .service-row:hover { background: rgba(139,92,246,0.05) !important; }

        .feature-card { background: #0A0A0A; transition: background 0.35s ease; }
        .feature-card:hover { background: #0D0D0D; }
        .feature-card .fnum {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(139,92,246,0.38);
          transition: -webkit-text-stroke-color 0.4s ease, color 0.4s ease;
        }
        .feature-card:hover .fnum {
          -webkit-text-stroke-color: #8B5CF6;
          color: rgba(139,92,246,0.10);
        }

        .team-card img { transition: transform 0.6s ease, filter 0.5s ease; }
        .team-card:hover img { transform: scale(1.04); filter: grayscale(0%) contrast(1.05) !important; }

        .gallery-cell img { transition: transform 0.6s ease, filter 0.5s ease; filter: grayscale(55%) contrast(1.1); }
        .gallery-cell:hover img { transform: scale(1.06); filter: grayscale(0%) contrast(1.05); }

        .btn-outline {
          border: 1px solid rgba(255,255,255,0.18);
          color: rgba(255,255,255,0.55);
          transition: border-color 0.22s, color 0.22s;
        }
        .btn-outline:hover { border-color: ${PRP}; color: ${PRP}; }

        .nav-link {
          color: rgba(255,255,255,0.42);
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          transition: color 0.18s;
        }
        .nav-link:hover { color: #fff; }
      `}</style>

      {/* ── GRAIN ── */}
      <div id="grain" />

      {/* ════════════════════════════════
          NAV
      ════════════════════════════════ */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: navScrolled ? "rgba(10,10,10,0.94)" : "transparent",
          backdropFilter: navScrolled ? "blur(16px)" : "none",
          borderBottom: navScrolled ? `1px solid ${WHITE_6}` : "none",
        }}
      >
        <div
          className="max-w-screen-xl mx-auto px-6 flex items-center justify-between"
          style={{ height: "64px" }}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo("top")}
            className="font-disp font-black tracking-[0.22em] text-white hover:text-[#8B5CF6] transition-colors duration-200"
            style={{ fontSize: "20px", letterSpacing: "0.25em" }}
          >
            NYX
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            {["Services", "Team", "Gallery", "Reviews", "Visit", "Contact"].map((l) => (
              <button key={l} className="nav-link" onClick={() => scrollTo(l.toLowerCase())}>
                {l}
              </button>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => openBooking()}
              className="hidden sm:block text-[11px] tracking-[0.2em] uppercase font-semibold px-5 py-2.5 transition-all duration-200"
              style={{
                border: `1px solid ${PRP}`,
                color: PRP,
                fontFamily: "'DM Mono', monospace",
              }}
              onMouseEnter={(e) => {
                const b = e.currentTarget as HTMLButtonElement;
                b.style.background = PRP;
                b.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                const b = e.currentTarget as HTMLButtonElement;
                b.style.background = "transparent";
                b.style.color = PRP;
              }}
            >
              Book Now
            </button>
            <button
              className="md:hidden p-1"
              style={{ color: "rgba(255,255,255,0.6)" }}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden px-6 pb-6 pt-3 flex flex-col gap-4"
            style={{
              background: "rgba(10,10,10,0.98)",
              borderTop: `1px solid ${WHITE_6}`,
            }}
          >
            {["Services", "Team", "Gallery", "Reviews", "Visit", "Contact"].map((l) => (
              <button
                key={l}
                className="text-left nav-link text-base py-1"
                onClick={() => scrollTo(l.toLowerCase())}
              >
                {l}
              </button>
            ))}
            <button
              onClick={() => openBooking()}
              className="self-start text-[11px] tracking-[0.2em] uppercase font-semibold px-6 py-3 mt-2"
              style={{ border: `1px solid ${PRP}`, color: PRP, fontFamily: "'DM Mono', monospace" }}
            >
              Book Now
            </button>
          </div>
        )}
      </header>

      {/* ════════════════════════════════
          HERO  — hard vertical split
      ════════════════════════════════ */}
      <section
        id="hero"
        className="relative flex items-center overflow-hidden"
        style={{ minHeight: "100vh", paddingTop: "64px" }}
      >
        {/* Right panel — full-bleed image */}
        <div
          className="hidden lg:block absolute right-0 top-0 bottom-0"
          style={{ width: "46%", background: "#0D0D0D" }}
        >
          {/* Purple vertical hairline divider */}
          <div
            className="absolute left-0 top-0 bottom-0 w-px z-10"
            style={{ background: `linear-gradient(to bottom, transparent, ${PRP}, transparent)` }}
          />

          <img
            src="https://images.unsplash.com/photo-1589985523654-936539ff49c0?w=900&h=1100&fit=crop&auto=format"
            alt="Client receiving a precision fade at NYX Barbershop"
            className="w-full h-full object-cover"
            style={{ opacity: 0.65, filter: "grayscale(20%) contrast(1.1)" }}
          />

          {/* Gradient fade to left */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to right, #0A0A0A 0%, transparent 34%)" }}
          />
          {/* Bottom fade */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to top, #0A0A0A 0%, transparent 40%)" }}
          />

          {/* Purple glow */}
          <div
            className="absolute pointer-events-none"
            style={{
              top: "28%",
              right: "12%",
              width: "380px",
              height: "380px",
              background: `radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)`,
              borderRadius: "50%",
            }}
          />
        </div>

        {/* Left content — aligned to the site grid */}
        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-6 py-20">
          <div className="w-full lg:max-w-[620px]">
            {/* Eyebrow */}
            <div className="au d1 mb-8">
              <SectionLabel>Est. 2024 · New York City</SectionLabel>
            </div>

            {/* Main headline */}
            <h1
              className="au d2 font-disp font-black uppercase leading-[0.85] tracking-tight"
              style={{ fontSize: "clamp(5rem, 12vw, 9.5rem)" }}
            >
              <span className="block text-white">NYX</span>
              <span
                className="block"
                style={{ color: "transparent", WebkitTextStroke: "1.5px rgba(255,255,255,0.18)" }}
              >
                BARBER
              </span>
              <span className="block" style={{ color: PRP }}>
                SHOP.
              </span>
            </h1>

            {/* Sub */}
            <p
              className="au d3 mt-8 mb-11 text-lg leading-relaxed max-w-sm"
              style={{ color: "rgba(255,255,255,0.4)", letterSpacing: "0.02em" }}
            >
              Precision fades. Modern texture. Zero noise.
            </p>

            {/* CTAs */}
            <div className="au d4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openBooking()}
                className="glow-pulse group inline-flex items-center gap-3 text-white font-bold text-[12px] tracking-[0.22em] uppercase px-9 py-4 transition-all duration-300"
                style={{ background: PRP, fontFamily: "'DM Mono', monospace" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#7C3AED")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = PRP)}
              >
                Claim Your Chair
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button
                onClick={() => scrollTo("gallery")}
                className="btn-outline inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase font-medium px-6 py-4"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                View Work →
              </button>
            </div>

            {/* Editorial credential — replaces the metrics strip */}
            <div className="au d5 mt-14 pt-8 max-w-md" style={{ borderTop: `1px solid ${WHITE_6}` }}>
              <p className="text-[15px] leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
                Three master barbers. Hundreds of cuts a month.
                <span className="text-white"> Not one rushed chair.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          MARQUEE STRIP
      ════════════════════════════════ */}
      <div
        className="overflow-hidden py-5"
        style={{ background: "#0D0D0D", borderTop: `1px solid ${WHITE_6}`, borderBottom: `1px solid ${WHITE_6}` }}
      >
        <div className="marquee">
          {Array.from({ length: 2 }).map((_, g) => (
            <div key={g} className="flex items-center shrink-0" aria-hidden={g === 1}>
              {TICKER.map(({ text, accent }, i) => (
                <span key={i} className="flex items-center shrink-0">
                  <span
                    className="font-disp font-black uppercase whitespace-nowrap"
                    style={{
                      fontSize: "15px",
                      letterSpacing: "0.24em",
                      color: accent ? PRP : "rgba(255,255,255,0.5)",
                    }}
                  >
                    {text}
                  </span>
                  <span
                    className="mx-7 select-none"
                    style={{ color: "rgba(255,255,255,0.18)", fontSize: "13px" }}
                  >
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════
          VALUE GRID  — "Why NYX"
      ════════════════════════════════ */}
      <section className="py-28" style={{ borderBottom: `1px solid ${WHITE_6}` }}>
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
            <div>
              <SectionLabel>Why NYX</SectionLabel>
              <h2
                className="font-disp font-black uppercase text-white mt-3"
                style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 0.9 }}
              >
                The Standard.
              </h2>
            </div>
            <p
              className="max-w-xs text-sm leading-relaxed sm:text-right"
              style={{ color: "rgba(255,255,255,0.28)" }}
            >
              Three reasons every client comes back without being asked.
            </p>
          </div>

          {/* Cards */}
          <div
            className="grid grid-cols-1 md:grid-cols-3"
            style={{ gap: "1px", background: WHITE_6 }}
          >
            {FEATURES.map(({ icon: Icon, num, title, body }) => (
              <div
                key={num}
                className="feature-card group reveal relative px-9 py-12 cursor-default overflow-hidden"
              >
                {/* Hover glow */}
                <div
                  className="absolute -top-12 -right-10 w-44 h-44 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(139,92,246,0.14), transparent 70%)" }}
                />

                {/* Editorial header — big outlined number, connecting rule, icon */}
                <div className="relative flex items-center gap-4 mb-9">
                  <span
                    className="fnum font-disp font-black leading-none select-none"
                    style={{ fontSize: "66px" }}
                  >
                    {num}
                  </span>
                  <span className="h-px flex-1" style={{ background: WHITE_10 }} />
                  <Icon size={18} style={{ color: PRP }} />
                </div>

                <h3 className="relative font-disp font-black uppercase text-white text-2xl tracking-wide mb-3">
                  {title}
                </h3>
                <p className="relative text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.42)" }}>
                  {body}
                </p>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: PRP }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          SERVICES
      ════════════════════════════════ */}
      <section id="services" className="relative overflow-hidden py-28" style={{ borderBottom: `1px solid ${WHITE_6}` }}>
        {/* Ghost NYX letterform — editorial backdrop */}
        <span
          aria-hidden="true"
          className="ghost-letter font-disp font-black uppercase select-none pointer-events-none absolute left-1/2 top-1/2"
          style={{
            transform: "translate(-50%, -50%)",
            lineHeight: 0.8,
            letterSpacing: "-0.04em",
            whiteSpace: "nowrap",
            color: "rgba(255,255,255,0.06)",
            zIndex: 0,
          }}
        >
          NYX
        </span>

        <div className="relative z-10 max-w-screen-xl mx-auto px-6">
          <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
            <div>
              <SectionLabel>The Menu</SectionLabel>
              <h2
                className="font-disp font-black uppercase text-white mt-3"
                style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 0.9 }}
              >
                Services.
              </h2>
            </div>
            <p
              className="max-w-xs text-sm leading-relaxed sm:text-right"
              style={{ color: "rgba(255,255,255,0.28)" }}
            >
              All cuts include consultation. Walk-ins welcome when available.
            </p>
          </div>

          {/* Service list — stacked rows, descriptions always visible */}
          <div className="flex flex-col" style={{ borderTop: `1px solid ${WHITE_6}` }}>
            {SERVICES.map(({ num, name, price, duration, desc }, i) => (
              <div
                key={num}
                className="service-row group relative reveal"
                style={{ background: "transparent", borderBottom: `1px solid ${WHITE_6}` }}
              >
                {/* Purple left accent on hover */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: PRP }}
                />

                <div className="px-8 md:px-12 py-9 md:py-11">
                  <div className="flex items-start justify-between gap-8 flex-wrap">
                    {/* Left */}
                    <div className="flex items-start gap-6 max-w-2xl">
                      <span
                        className="font-mono text-xs shrink-0 mt-2"
                        style={{ color: "rgba(255,255,255,0.18)" }}
                      >
                        {num}
                      </span>
                      <div>
                        <h3
                          className="font-disp font-black uppercase text-white mb-3"
                          style={{ fontSize: "clamp(1.4rem, 4vw, 2.2rem)", lineHeight: 1.05 }}
                        >
                          {name}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.42)" }}>
                          {desc}
                        </p>
                      </div>
                    </div>

                    {/* Right — price + book */}
                    <div className="flex flex-col items-end gap-5 ml-auto">
                      <div className="text-right">
                        <p
                          className="font-disp font-black"
                          style={{ fontSize: "clamp(1.6rem, 4vw, 2.5rem)", lineHeight: 1, color: PRP }}
                        >
                          {price}
                        </p>
                        <p
                          className="font-mono text-[9px] tracking-wider mt-1"
                          style={{ color: "rgba(255,255,255,0.22)" }}
                        >
                          {duration}
                        </p>
                      </div>
                      <button
                        onClick={() => openBooking(i)}
                        className="btn-outline inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase px-5 py-2.5"
                      >
                        Book <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA under services */}
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => openBooking()}
              className="btn-outline group inline-flex items-center gap-3 text-[11px] tracking-[0.25em] uppercase font-medium px-10 py-4"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              Reserve Your Spot
              <ArrowRight
                size={13}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          TEAM
      ════════════════════════════════ */}
      <section id="team" className="py-28" style={{ borderBottom: `1px solid ${WHITE_6}` }}>
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
            <div>
              <SectionLabel>The Barbers</SectionLabel>
              <h2
                className="font-disp font-black uppercase text-white mt-3"
                style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 0.9 }}
              >
                Our Team.
              </h2>
            </div>
            <p
              className="max-w-xs text-sm leading-relaxed sm:text-right"
              style={{ color: "rgba(255,255,255,0.28)" }}
            >
              Every barber at NYX is a craft-obsessed professional with 4+ years of focused experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: WHITE_6 }}>
            {TEAM.map(({ name, title, specialty, years, img, alt }, i) => (
              <div
                key={name}
                className="team-card group relative overflow-hidden cursor-default"
                style={{ background: "#0A0A0A", aspectRatio: "4/5" }}
                onMouseEnter={() => setHoveredTeam(i)}
                onMouseLeave={() => setHoveredTeam(null)}
              >
                <img
                  src={img}
                  alt={alt}
                  className="w-full h-full object-cover"
                  style={{ filter: "grayscale(65%) contrast(1.1)" }}
                />

                {/* Dark overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-400"
                  style={{
                    background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)",
                    opacity: hoveredTeam === i ? 0.92 : 0.8,
                  }}
                />

                {/* Purple corner accent on hover */}
                <div
                  className="absolute top-0 left-0 w-8 h-8 transition-opacity duration-300"
                  style={{
                    borderTop: `2px solid ${PRP}`,
                    borderLeft: `2px solid ${PRP}`,
                    opacity: hoveredTeam === i ? 1 : 0,
                  }}
                />
                <div
                  className="absolute bottom-0 right-0 w-8 h-8 transition-opacity duration-300"
                  style={{
                    borderBottom: `2px solid ${PRP}`,
                    borderRight: `2px solid ${PRP}`,
                    opacity: hoveredTeam === i ? 1 : 0,
                  }}
                />

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <p
                    className="font-mono text-[9px] tracking-[0.3em] uppercase mb-2"
                    style={{ color: PRP }}
                  >
                    {specialty}
                  </p>
                  <h3
                    className="font-disp font-black uppercase text-white"
                    style={{ fontSize: "clamp(1.5rem, 3.5vw, 2rem)", lineHeight: 1 }}
                  >
                    {name}
                  </h3>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {title}
                    </p>
                    <span
                      className="font-mono text-[9px] tracking-widest uppercase px-2 py-1"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        color: "rgba(255,255,255,0.35)",
                        border: `1px solid ${WHITE_6}`,
                      }}
                    >
                      {years}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          GALLERY
      ════════════════════════════════ */}
      <section id="gallery" className="py-28" style={{ borderBottom: `1px solid ${WHITE_6}` }}>
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="reveal flex items-end justify-between mb-14 flex-wrap gap-4">
            <div>
              <SectionLabel>Gallery</SectionLabel>
              <h2
                className="font-disp font-black uppercase text-white mt-3"
                style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 0.9 }}
              >
                The Work.
              </h2>
            </div>
            <span
              className="font-mono text-[9px] tracking-[0.3em] uppercase"
              style={{ color: "rgba(255,255,255,0.18)" }}
            >
              6 Recent Shots
            </span>
          </div>

          {/* Masonry grid */}
          <div
            className="grid grid-cols-2 md:grid-cols-4"
            style={{ gap: "2px", gridAutoRows: "220px" }}
          >
            {GALLERY.map(({ src, alt, span }, i) => (
              <div
                key={i}
                onClick={() => setLightbox(i)}
                className={`gallery-cell relative overflow-hidden cursor-pointer ${span} ${i === 0 || i === 3 ? "md:col-span-1 row-span-2" : ""}`}
                style={{ background: "#111" }}
              >
                <img src={src} alt={alt} className="w-full h-full object-cover" />
                <div
                  className="absolute inset-0 border transition-colors duration-300"
                  style={{ borderColor: "rgba(255,255,255,0.03)" }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLDivElement).style.borderColor = PRP_MID)
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.03)")
                  }
                />
                <div className="absolute bottom-3 left-3">
                  <span
                    className="font-mono text-[9px] tracking-widest"
                    style={{ color: "rgba(255,255,255,0.2)" }}
                  >
                    0{i + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════ */}
      <section id="reviews" className="py-28" style={{ borderBottom: `1px solid ${WHITE_6}` }}>
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="reveal flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
            <div>
              <SectionLabel>Reviews</SectionLabel>
              <h2
                className="font-disp font-black uppercase text-white mt-3"
                style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 0.9 }}
              >
                Word of Mouth.
              </h2>
            </div>
            <p
              className="font-mono text-[11px] tracking-[0.22em] uppercase max-w-[15rem] sm:text-right"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              4.9 average across 320+ Google &amp; Booksy reviews
            </p>
          </div>

          {/* Featured pull-quote */}
          <div className="reveal relative">
            <span
              aria-hidden="true"
              className="font-disp font-black absolute -top-10 -left-1 select-none pointer-events-none"
              style={{ fontSize: "140px", lineHeight: 1, color: "rgba(139,92,246,0.14)" }}
            >
              “
            </span>
            <blockquote className="relative max-w-4xl">
              <p
                className="text-white font-light"
                style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.5rem)", lineHeight: 1.28 }}
              >
                {TESTIMONIALS[0].quote}
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <span className="font-disp font-black uppercase text-white text-lg tracking-wide">
                  {TESTIMONIALS[0].name}
                </span>
                <span className="h-px w-10" style={{ background: PRP }} />
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase" style={{ color: PRP }}>
                  {TESTIMONIALS[0].detail}
                </span>
              </footer>
            </blockquote>
          </div>

          {/* Supporting quotes */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0 mt-16 pt-14"
            style={{ borderTop: `1px solid ${WHITE_6}` }}
          >
            {TESTIMONIALS.slice(1).map(({ quote, name, detail }, i) => (
              <div
                key={name}
                className={`reveal ${i === 1 ? "md:pl-12 md:border-l md:border-white/[0.06]" : "md:pr-12"}`}
              >
                <p className="text-lg leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
                  {quote}
                </p>
                <div className="flex items-center gap-3">
                  <span className="font-disp font-black uppercase text-white tracking-wide">{name}</span>
                  <span className="h-px w-6" style={{ background: PRP }} />
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: PRP }}>
                    {detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          VISIT US
      ════════════════════════════════ */}
      <section id="visit" className="py-28" style={{ borderBottom: `1px solid ${WHITE_6}` }}>
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="reveal mb-16">
            <SectionLabel>Find Us</SectionLabel>
            <h2
              className="font-disp font-black uppercase text-white mt-3"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 0.9 }}
            >
              Visit NYX.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: "1px", background: WHITE_6 }}>
            {/* Info */}
            <div className="reveal px-9 py-11 flex flex-col gap-10" style={{ background: "#0A0A0A" }}>
              <div className="flex items-start gap-4">
                <MapPin size={18} style={{ color: PRP }} className="mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Location
                  </p>
                  <p className="text-white text-lg leading-snug">{SHOP.address}</p>
                  <a
                    href={SHOP.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-3 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors"
                    style={{ color: PRP }}
                  >
                    Get Directions <ArrowRight size={12} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={18} style={{ color: PRP }} className="mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.25em] uppercase mb-2" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Call
                  </p>
                  <a href={SHOP.phoneHref} className="text-white text-lg hover:text-[#8B5CF6] transition-colors">
                    {SHOP.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={18} style={{ color: PRP }} className="mt-1 shrink-0" />
                <div className="w-full">
                  <p className="font-mono text-[10px] tracking-[0.25em] uppercase mb-3" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Hours
                  </p>
                  <div className="flex flex-col gap-2">
                    {HOURS.map(({ day, time, closed }) => (
                      <div key={day} className="flex items-center justify-between gap-6 max-w-xs">
                        <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>{day}</span>
                        <span
                          className="font-mono text-xs tracking-wider"
                          style={{ color: closed ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.7)" }}
                        >
                          {time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="reveal relative min-h-[340px]" style={{ background: "#0D0D0D" }}>
              <iframe
                title="NYX Barbershop location"
                src={SHOP.mapEmbed}
                className="absolute inset-0 w-full h-full"
                style={{ border: 0, filter: "grayscale(0.6) invert(0.92) contrast(0.9)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          FOOTER CTA
      ════════════════════════════════ */}
      <section id="contact" className="relative py-36 md:py-48 overflow-hidden">
        {/* Atmospheric light */}
        <div
          className="absolute pointer-events-none"
          style={{
            bottom: "-80px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "800px",
            height: "400px",
            background: `radial-gradient(ellipse, rgba(139,92,246,0.11) 0%, transparent 70%)`,
            borderRadius: "50%",
          }}
        />

        {/* Top gradient border */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: `linear-gradient(to right, transparent 0%, ${PRP} 50%, transparent 100%)`,
          }}
        />

        <div className="relative z-10 max-w-screen-xl mx-auto px-6 text-center">
          <p
            className="font-mono text-[10px] tracking-[0.45em] uppercase block mb-10"
            style={{ color: "rgba(255,255,255,0.18)" }}
          >
            NYX Barbershop — New York City — Est. 2024
          </p>

          {/* Big headline */}
          <h2
            className="font-disp font-black uppercase leading-[0.86] mb-6"
            style={{ fontSize: "clamp(3.2rem, 12vw, 10rem)" }}
          >
            <span className="block text-white">Don't ghost</span>
            <span className="block" style={{ color: PRP }}>
              your barber.
            </span>
          </h2>

          <p
            className="font-mono text-sm tracking-[0.3em] uppercase mb-14"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            Stay fresh.
          </p>

          {/* CTA */}
          <button
            onClick={() => openBooking()}
            className="group inline-flex items-center gap-3 font-black text-[13px] tracking-[0.28em] uppercase px-14 py-5 transition-all duration-300"
            style={{
              background: "#F0F0F0",
              color: "#0A0A0A",
              fontFamily: "'DM Mono', monospace",
            }}
            onMouseEnter={(e) => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.background = PRP;
              b.style.color = "#fff";
              b.style.boxShadow = "0 0 50px rgba(139,92,246,0.45), 0 0 100px rgba(139,92,246,0.15)";
            }}
            onMouseLeave={(e) => {
              const b = e.currentTarget as HTMLButtonElement;
              b.style.background = "#F0F0F0";
              b.style.color = "#0A0A0A";
              b.style.boxShadow = "none";
            }}
          >
            Book Now
            <ArrowRight
              size={14}
              className="group-hover:translate-x-1 transition-transform duration-200"
            />
          </button>

          {/* Socials */}
          <div className="flex items-center justify-center gap-8 mt-20 mb-10">
            <button
              className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.22)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = PRP)}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.22)")}
            >
              <Instagram size={15} />
              Instagram
            </button>
            <div
              className="w-px h-4"
              style={{ background: "rgba(255,255,255,0.08)" }}
            />
            <button
              className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase transition-colors duration-200"
              style={{ color: "rgba(255,255,255,0.22)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = PRP)}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.22)")}
            >
              {/* TikTok-style icon using shapes */}
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
              TikTok
            </button>
          </div>

          {/* Copyright */}
          <Divider />
          <p
            className="font-mono text-[9px] tracking-[0.22em] uppercase mt-8"
            style={{ color: "rgba(255,255,255,0.1)" }}
          >
            © 2024 NYX Barbershop LLC. All rights reserved.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════
          MODALS / LIGHTBOXES
      ════════════════════════════════ */}
      {booking && (
        <BookingModal
          initialService={booking.service}
          onClose={() => setBooking(null)}
        />
      )}

      {lightbox != null && (
        <Lightbox onClose={() => setLightbox(null)}>
          <img
            src={GALLERY[lightbox].src.replace(/w=600&h=\d+/, "w=1400&h=1000")}
            alt={GALLERY[lightbox].alt}
            className="w-full max-h-[82vh] object-contain"
          />
          <p
            className="font-mono text-[10px] tracking-[0.25em] uppercase mt-4 text-center"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            {GALLERY[lightbox].alt}
          </p>
        </Lightbox>
      )}

    </div>
  );
}
