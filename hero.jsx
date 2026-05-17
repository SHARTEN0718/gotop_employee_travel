// Hero, Countdown, Weather, Sticky Nav

// ─── Easing scroll ──────────────────────────────────────────────
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function smoothScrollTo(targetY, duration = 900) {
  const startY = window.pageYOffset;
  const diff = targetY - startY;
  let start = null;
  const step = (ts) => {
    if (start === null) start = ts;
    const elapsed = ts - start;
    const t = Math.min(1, elapsed / duration);
    window.scrollTo(0, startY + diff * easeInOutCubic(t));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function scrollToAnchor(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = 84;
  const y = el.getBoundingClientRect().top + window.pageYOffset - navH;
  smoothScrollTo(y, 1100);
}

// ─── Countdown ──────────────────────────────────────────────
function useCountdown(targetISO) {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const target = new Date(targetISO + "T07:00:00+08:00");
  let diff = Math.max(0, target.getTime() - now.getTime());
  const d = Math.floor(diff / 86400000); diff -= d * 86400000;
  const h = Math.floor(diff / 3600000);  diff -= h * 3600000;
  const m = Math.floor(diff / 60000);    diff -= m * 60000;
  const s = Math.floor(diff / 1000);
  return { d, h, m, s };
}
function CountdownUnit({ value, label }) {
  return (
    <div style={{
      background: "var(--paper)", borderRadius: 14, padding: "14px 18px",
      minWidth: 88, textAlign: "center",
      border: "1px solid rgba(17,36,58,.08)",
      boxShadow: "0 6px 18px rgba(17,36,58,.06)",
    }}>
      <div className="serif" style={{
        fontSize: 44, fontWeight: 700, color: "var(--brand-deep)",
        lineHeight: 1, fontVariantNumeric: "tabular-nums",
      }}>{String(value).padStart(2, "0")}</div>
      <div style={{ fontSize: 11, color: "var(--ink-soft)", letterSpacing: ".2em", marginTop: 6 }}>{label}</div>
    </div>
  );
}
function Countdown({ targetISO }) {
  const { d, h, m, s } = useCountdown(targetISO);
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <CountdownUnit value={d} label="DAYS" />
      <span style={{ color: "var(--brand-deep)", opacity: .4 }}>:</span>
      <CountdownUnit value={h} label="HRS" />
      <span style={{ color: "var(--brand-deep)", opacity: .4 }}>:</span>
      <CountdownUnit value={m} label="MIN" />
      <span style={{ color: "var(--brand-deep)", opacity: .4 }}>:</span>
      <CountdownUnit value={s} label="SEC" />
    </div>
  );
}

// ─── Weather ──────────────────────────────────────────────
function WeatherIcon({ kind, size = 36 }) {
  const stroke = "var(--brand-deep)";
  const sun = <circle cx="18" cy="18" r="6" fill="var(--accent)" />;
  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map(a => {
    const r1 = 8.5, r2 = 12.5;
    const rad = a * Math.PI / 180;
    return <line key={a} x1={18 + Math.cos(rad)*r1} y1={18 + Math.sin(rad)*r1}
      x2={18 + Math.cos(rad)*r2} y2={18 + Math.sin(rad)*r2}
      stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />;
  });
  const cloud = <path d="M9 22 Q 6 22 6 18 Q 6 14 11 14 Q 12 10 17 10 Q 23 10 24 15 Q 29 15 29 19 Q 29 22 26 22 Z"
    fill="var(--paper)" stroke={stroke} strokeWidth="1.5" />;
  const drops = [0,1,2].map(i =>
    <path key={i} d={`M${12+i*4} 26 L${11+i*4} 30`} stroke={stroke} strokeWidth="2" strokeLinecap="round" />
  );
  if (kind === "sun") return <svg width={size} height={size} viewBox="0 0 36 36">{rays}{sun}</svg>;
  if (kind === "cloud-sun") return <svg width={size} height={size} viewBox="0 0 36 36"><circle cx="24" cy="12" r="5" fill="var(--accent)" />{cloud}</svg>;
  return <svg width={size} height={size} viewBox="0 0 36 36">{cloud}{drops}</svg>;
}
function Weather() {
  return (
    <div style={{
      background: "var(--paper)", borderRadius: 18, padding: "18px 22px",
      border: "1px solid rgba(17,36,58,.08)",
      boxShadow: "0 8px 24px rgba(17,36,58,.06)",
      display: "flex", flexDirection: "column", gap: 12, width: 320,
      position: "relative",
    }}>
      {/* Sticker tucked into the corner of the card */}
      <div style={{ position: "absolute", top: -14, right: -14, zIndex: 2 }}>
        <Sticker color="var(--accent)" rot={6} style={{ fontSize: 12, padding: "6px 12px" }}>
          ☀ 預計 30–33°C
        </Sticker>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <div style={{ fontSize: 12, color: "var(--ink-soft)", letterSpacing: ".25em" }}>TAINAN 台南 ・ 3-DAY</div>
        <div className="hand" style={{ fontSize: 16, color: "var(--brand-deep)" }}>weather.cwa</div>
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "space-between" }}>
        {window.WEATHER.map((w, i) => (
          <div key={i} style={{ flex: 1, padding: "8px 6px", borderRadius: 10,
            background: i === 0 ? "var(--brand-soft)" : "transparent",
            textAlign: "center", border: "1px solid rgba(17,36,58,.04)" }}>
            <div style={{ fontSize: 11, color: "var(--ink-soft)", marginBottom: 6, fontWeight: 600 }}>{w.day}</div>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
              <WeatherIcon kind={w.icon} size={34} />
            </div>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{w.hi}° <span style={{ color: "var(--ink-soft)", fontWeight: 400 }}>/{w.lo}°</span></div>
            <div style={{ fontSize: 10, color: "var(--ink-soft)", marginTop: 2 }}>{w.label}</div>
            <div style={{ fontSize: 9, color: "var(--brand)", marginTop: 2, fontWeight: 600 }}>☂︎ {w.pop}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Sticky top nav ──────────────────────────────────────────────
function NavDayPill({ n, label, color, onClick, active }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative", padding: "9px 16px 9px 38px",
        background: (hover || active) ? color : "transparent",
        color: (hover || active) ? "#fff" : "var(--ink)",
        border: "1.5px solid",
        borderColor: (hover || active) ? color : "rgba(17,36,58,.18)",
        borderRadius: 999, cursor: "pointer", fontFamily: "inherit",
        fontSize: 15, fontWeight: 600, letterSpacing: ".04em",
        transform: hover ? "translateY(-2px) rotate(-2deg)" : "translateY(0) rotate(0)",
        transition: "all .22s cubic-bezier(.34,1.56,.64,1)",
        boxShadow: (hover || active) ? `0 6px 14px ${color}55` : "none",
      }}>
      <span style={{
        position: "absolute", left: 6, top: "50%",
        transform: "translateY(-50%)",
        width: 26, height: 26, borderRadius: "50%",
        background: (hover || active) ? "rgba(255,255,255,.25)" : color,
        color: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Inter, serif", fontWeight: 800, fontSize: 11,
        letterSpacing: 0,
      }}>D{n}</span>
      {label}
    </button>
  );
}

function NavSimpleLink({ label, onClick }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative", padding: "8px 14px",
        background: "transparent", border: "none", cursor: "pointer",
        fontFamily: "inherit", color: "var(--ink)",
        fontSize: 16, fontWeight: 500, letterSpacing: ".06em",
      }}>
      {label}
      <span style={{
        position: "absolute", left: 14, right: 14, bottom: 4, height: 6,
        background: "var(--accent)", opacity: hover ? 0.5 : 0,
        transform: hover ? "scaleX(1)" : "scaleX(0)",
        transformOrigin: "left",
        transition: "all .25s ease",
        zIndex: -1, borderRadius: 2,
      }} />
    </button>
  );
}

function StickyNav() {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeDay, setActiveDay] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.pageYOffset > 40);
      // Determine which day section is in view
      let current = 0;
      for (let i = 1; i <= 3; i++) {
        const el = document.getElementById(`day-${i}`);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 140) current = i;
      }
      setActiveDay(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goDay = (n) => scrollToAnchor(`day-${n}`);

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      padding: "14px 56px",
      background: scrolled ? "rgba(255,253,248,.88)" : "transparent",
      backdropFilter: scrolled ? "blur(16px) saturate(160%)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(16px) saturate(160%)" : "none",
      borderBottom: scrolled ? "1px solid rgba(17,36,58,.08)" : "1px solid transparent",
      transition: "background .25s ease, border-color .25s ease",
    }}>
      <div style={{ maxWidth: 1400, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <a href="#top" onClick={(e) => { e.preventDefault(); smoothScrollTo(0, 1100); }}
          style={{ textDecoration: "none", display: "block", flexShrink: 0 }}>
          <GotopLogo size={60} />
        </a>

        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <NavDayPill n={1} label="第一天" color="var(--brand)"
            onClick={() => goDay(1)} active={activeDay === 1} />
          <NavDayPill n={2} label="第二天" color="var(--accent)"
            onClick={() => goDay(2)} active={activeDay === 2} />
          <NavDayPill n={3} label="第三天" color="var(--brand-deep)"
            onClick={() => goDay(3)} active={activeDay === 3} />

          <div style={{ width: 1, height: 28, background: "rgba(17,36,58,.15)", margin: "0 4px" }} />

          <NavSimpleLink label="地圖" onClick={() => scrollToAnchor("地圖")} />
          <NavSimpleLink label="酒店" onClick={() => scrollToAnchor("酒店")} />
          <NavSimpleLink label="FAQ" onClick={() => scrollToAnchor("FAQ")} />
        </div>
      </div>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────
function Hero() {
  const info = window.TRIP_INFO;
  const [leftRef, leftCls] = useReveal(0.1);
  return (
    <section id="top" data-screen-label="Hero" style={{
      position: "relative", minHeight: "92vh",
      padding: "20px 56px 80px",
      background: `
        radial-gradient(ellipse at 80% 10%, rgba(0,167,219,.18), transparent 50%),
        radial-gradient(ellipse at 10% 80%, rgba(244,162,76,.12), transparent 50%),
        var(--cream)
      `,
      overflow: "hidden",
      marginTop: -84, /* let nav float above hero */
      paddingTop: 104,
    }}>
      <div style={{
        maxWidth: 1400, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 60,
        alignItems: "start", position: "relative", zIndex: 4,
      }}>

        {/* ── LEFT: title + countdown ── */}
        <div ref={leftRef} className={leftCls} style={{ paddingTop: 40 }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
            <Tag tone="brand">2026 GOTOP 員工旅遊</Tag>
            <Tag tone="outline">3 days · 2 nights</Tag>
          </div>

          <h1 className="serif" style={{
            fontSize: 86, lineHeight: 1.05, margin: 0,
            fontWeight: 700, letterSpacing: ".01em",
            color: "var(--ink)",
          }}>
            <span className="hero-line hero-line-1">
              <span className="ch">府</span>
              <span className="ch">城</span>
              <span className="ch hero-accent" style={{ color: "var(--brand)" }}>印</span>
              <span className="ch hero-accent" style={{ color: "var(--brand)" }}>象</span>
              <span className="ch">．</span>
            </span><br/>
            <span className="hero-line hero-line-2">
              <span className="ch">樂</span>
              <span className="ch">活</span>
              <span className="ch">水</span>
              <span className="ch">岸</span>
            </span><br/>
            <span className="hero-line hero-line-3" style={{ position: "relative" }}>
              <span className="ch">質</span>
              <span className="ch">感</span>
              <span className="ch">慢</span>
              <span className="ch">旅</span>
              <svg style={{ position: "absolute", bottom: -10, left: 0, width: "100%" }}
                height="18" viewBox="0 0 400 18" preserveAspectRatio="none">
                <path className="underline-marker" d="M5 12 Q 100 2 200 10 T 395 8" stroke="var(--accent)" strokeWidth="4"
                  fill="none" strokeLinecap="round" opacity="0.85"/>
              </svg>
            </span>
          </h1>

          <p style={{ fontSize: 17, lineHeight: 1.8, color: "var(--ink-soft)",
            marginTop: 36, maxWidth: 540 }}>
            從青鯤鯓的喊魚聲、亞馬遜般的紅樹林綠色隧道，到全台唯一的遊艇酒店無邊際泳池；
            走進安平樹屋的時間縫隙、林百貨的舊式電梯、奇美博物館的無國界美學殿堂。
            <br/><br/>
            這個七月，讓我們一起把工作放遠、把生活靠近。
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 40 }}>
            <div>
              <div style={{ fontSize: 11, color: "var(--ink-soft)", letterSpacing: ".25em", marginBottom: 6 }}>DEPARTURE</div>
              <div className="serif" style={{ fontSize: 22, fontWeight: 600 }}>
                2026.07.10 <span style={{ color: "var(--ink-soft)" }}>—</span> 07.12
              </div>
            </div>
            <div style={{ width: 1, height: 36, background: "rgba(17,36,58,.15)" }} />
            <div>
              <div style={{ fontSize: 11, color: "var(--ink-soft)", letterSpacing: ".25em", marginBottom: 6 }}>STAY</div>
              <div className="serif" style={{ fontSize: 22, fontWeight: 600 }}>
                安平福爾摩沙遊艇酒店
              </div>
            </div>
          </div>

          <div style={{ marginTop: 40 }}>
            <div style={{ fontSize: 11, color: "var(--ink-soft)", letterSpacing: ".25em", marginBottom: 12 }}>
              ⏱ 距離出發還有
            </div>
            <Countdown targetISO={info.startDate} />
          </div>
        </div>

        {/* ── RIGHT: weather at top-right; polaroids below ── */}
        <div style={{ position: "relative", height: 720 }}>

          {/* weather + sticker at top */}
          <div style={{ position: "absolute", top: 0, right: 0, zIndex: 7 }}>
            <Weather />
          </div>

          {/* Chimei sits low-left and BEHIND the yacht */}
          <div className="polaroid-float-3" style={{ position: "absolute", top: 430, left: 0, zIndex: 3 }}>
            <Polaroid src={window.IMAGES["chimei-museum"]} caption="奇美博物館" rot={-3} w={250} tape="top-left" />
          </div>

          {/* Yacht IN FRONT, its bottom edge clipping chimei's top */}
          <div className="polaroid-float" style={{ position: "absolute", top: 200, left: 80, zIndex: 6 }}>
            <Polaroid src={window.IMAGES.yacht} caption="安平遊艇酒店" rot={-5} w={260} tape="top" />
          </div>

          {/* Mangrove on the right */}
          <div className="polaroid-float-2" style={{ position: "absolute", top: 340, right: 0, zIndex: 4 }}>
            <Polaroid src={window.IMAGES["mangrove"]} caption="綠色隧道．Day 1" rot={6} w={240} tape="top-right" />
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
        <Wave color="var(--brand)" opacity={0.12} />
      </div>
    </section>
  );
}

Object.assign(window, { Hero, Countdown, Weather, StickyNav, smoothScrollTo, scrollToAnchor });
