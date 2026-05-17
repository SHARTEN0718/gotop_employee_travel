// Shared small components (logo, badges, polaroid frames, tape, dividers)

const GOTOP_BLUE = "#00A7DB";

// GOTOP wordmark — original interpretation, simple geometric
function GotopLogo({ size = 56, mono = false }) {
  const src = mono ? "logo-gotop-white.png" : "logo-gotop.png";
  // Native aspect 201 × 43
  const h = size * 0.62;
  const w = h * (201 / 43);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
      <img src={src} alt="GOTOP"
      style={{ ...{ height: h, width: w, display: "block" }, height: "25px", width: "114px" }} />
      <div style={{
        width: 1, height: Math.max(h * 0.85, 24),
        background: mono ? "rgba(255,255,255,.25)" : "rgba(17,36,58,.18)"
      }} />
      <div style={{
        fontFamily: "Noto Sans TC, sans-serif",
        fontSize: 18,
        fontWeight: 600,
        letterSpacing: ".04em",
        color: mono ? "var(--cream)" : "var(--ink)",
        lineHeight: 1.2,
        whiteSpace: "nowrap"
      }}>碁峯資訊股份有限公司</div>
    </div>);

}

// Reveal-on-scroll: returns [ref, className]
// Re-triggers: hides again when scrolled away, replays on re-entry.
function useReveal(threshold = 0.15) {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, visible ? "reveal is-visible" : "reveal"];
}

// Polaroid frame with optional tape, caption, rotation
function Polaroid({ src, caption, rot = -3, tape = "top", w = 240, children, style = {}, onClick }) {
  return (
    <div onClick={onClick} className="polaroid" style={{
      position: "relative", width: w, padding: "12px 12px 36px", background: "var(--paper)",
      boxShadow: "0 12px 28px rgba(17,36,58,.18), 0 2px 6px rgba(17,36,58,.08)",
      "--rot": `${rot}deg`, ...style
    }}>
      {tape && <Tape position={tape} />}
      <div style={{
        width: "100%", aspectRatio: "1 / 1", background: "var(--cream-deep)",
        backgroundImage: src ? `url(${src})` : "linear-gradient(135deg, #d8e9f2, #f1e9d6)",
        backgroundSize: "cover", backgroundPosition: "center",
        position: "relative", overflow: "hidden"
      }}>
        {children}
      </div>
      {caption &&
      <div className="hand" style={{
        marginTop: 10, textAlign: "center", fontSize: 18, color: "var(--ink)",
        letterSpacing: ".02em"
      }}>{caption}</div>
      }
    </div>);

}

function Tape({ position = "top", color = "var(--tape)", rot = -8 }) {
  const base = {
    position: "absolute", width: 78, height: 22, background: color, opacity: 0.85,
    border: "1px dashed rgba(0,0,0,.06)",
    boxShadow: "0 2px 4px rgba(0,0,0,.08)",
    backgroundImage: "linear-gradient(transparent 0, transparent 49%, rgba(255,255,255,.4) 49%, rgba(255,255,255,.4) 51%, transparent 51%)",
    backgroundSize: "8px 100%"
  };
  const map = {
    top: { top: -10, left: "50%", transform: `translateX(-50%) rotate(${rot}deg)` },
    "top-left": { top: -10, left: -16, transform: `rotate(${-25}deg)` },
    "top-right": { top: -10, right: -16, transform: `rotate(${25}deg)` }
  };
  return <div style={{ ...base, ...map[position] }} />;
}

function Sticker({ children, color = "var(--accent)", rot = -4, style = {} }) {
  return (
    <span className="sticker" style={{
      padding: "6px 12px", borderRadius: 999,
      background: color, color: "#fff", fontWeight: 600, fontSize: 13,
      "--rot": `${rot}deg`,
      boxShadow: "0 4px 10px rgba(196,106,31,.35), inset 0 -2px 0 rgba(0,0,0,.12)",
      letterSpacing: ".04em", whiteSpace: "nowrap", ...style
    }}>{children}</span>);

}

function Tag({ children, tone = "brand", style = {} }) {
  const tones = {
    brand: { bg: "var(--brand)", fg: "#fff" },
    accent: { bg: "var(--accent)", fg: "#fff" },
    soft: { bg: "var(--brand-soft)", fg: "var(--brand-deep)" },
    cream: { bg: "var(--cream-deep)", fg: "var(--ink)" },
    outline: { bg: "transparent", fg: "var(--ink)", border: "1px solid var(--ink)" }
  };
  const t = tones[tone] || tones.brand;
  return (
    <span className="tag" style={{
      padding: "3px 10px", borderRadius: 999,
      background: t.bg, color: t.fg, fontSize: 11, fontWeight: 600,
      letterSpacing: ".08em", whiteSpace: "nowrap", border: t.border || "none", ...style
    }}>{children}</span>);

}

// Wavy divider with brand water-vibe
function Wave({ flip = false, color = "var(--brand)", opacity = 0.15 }) {
  return (
    <svg width="100%" height="40" viewBox="0 0 1200 40" preserveAspectRatio="none"
    style={{ display: "block", transform: flip ? "scaleY(-1)" : "none" }}>
      <path d="M0 20 Q 150 0 300 20 T 600 20 T 900 20 T 1200 20 V 40 H 0 Z"
      fill={color} opacity={opacity} />
      <path d="M0 28 Q 200 12 400 28 T 800 28 T 1200 28 V 40 H 0 Z"
      fill={color} opacity={opacity * 0.6} />
    </svg>);

}

// Drawn arrow that looks like a marker
function HandArrow({ rot = 0, length = 60, color = "var(--ink)", style = {} }) {
  return (
    <svg width={length} height="22" viewBox="0 0 80 22" style={{ transform: `rotate(${rot}deg)`, ...style }}>
      <path d="M3 13 Q 25 4 50 12 Q 60 14 70 11"
      stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M62 6 L72 11 L62 16" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>);

}

// Decorative dotted line
function Dots({ vertical = false, length = 60, color = "var(--ink-soft)" }) {
  const style = vertical ?
  { width: 2, height: length, background: `radial-gradient(circle, ${color} 1.5px, transparent 1.5px) 0 0/2px 6px repeat-y` } :
  { height: 2, width: length, background: `radial-gradient(circle, ${color} 1.5px, transparent 1.5px) 0 0/6px 2px repeat-x` };
  return <div style={style} />;
}

Object.assign(window, { GotopLogo, Polaroid, Tape, Sticker, Tag, Wave, HandArrow, Dots, GOTOP_BLUE, useReveal });