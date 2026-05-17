// Day-by-day itinerary timeline with A/B choice cards

function DayHeader({ day, title, subtitle, date, color }) {
  const colorMap = {
    ocean: { bg: "var(--brand)",     fg: "#fff",        accent: "var(--brand-soft)" },
    sand:  { bg: "var(--accent)",    fg: "#fff",        accent: "var(--cream-deep)" },
    warm:  { bg: "var(--brand-deep)",fg: "#fff",        accent: "var(--brand-soft)" },
  };
  const c = colorMap[color] || colorMap.ocean;
  const [ref, cls] = useReveal();
  return (
    <div ref={ref} className={cls} style={{
      display: "grid", gridTemplateColumns: "auto 1fr auto", alignItems: "center",
      gap: 28, padding: "24px 0", borderBottom: "1px solid rgba(17,36,58,.1)",
      marginBottom: 40,
    }}>
      <div className="day-badge" style={{
        background: c.bg, color: c.fg, width: 100, height: 100, borderRadius: 18,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        boxShadow: "0 8px 20px rgba(0,0,0,.15)",
        "--rot": "-3deg",
        transform: "rotate(-3deg)",
      }}>
        <div className="hand" style={{ fontSize: 22, opacity: .85 }}>Day</div>
        <div className="serif" style={{ fontSize: 56, fontWeight: 700, lineHeight: .9 }}>{day}</div>
      </div>
      <div>
        <div style={{ fontSize: 12, color: "var(--ink-soft)", letterSpacing: ".25em", marginBottom: 8 }}>
          {date}
        </div>
        <h2 className="serif" style={{ fontSize: 48, margin: 0, fontWeight: 700, lineHeight: 1.1 }}>
          {title}
        </h2>
        <div style={{ fontSize: 14, color: "var(--ink-soft)", marginTop: 10 }}>
          {subtitle}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
        <Sticker color={c.bg} rot={4}>DAY {String(day).padStart(2, "0")} OF 03</Sticker>
        <div className="hand" style={{ color: "var(--ink-soft)", fontSize: 18 }}>{date.split(" ")[1]}</div>
      </div>
    </div>
  );
}

function StopRow({ stop, idx, total, dayColor }) {
  const colorMap = {
    ocean: "var(--brand)",
    sand: "var(--accent)",
    warm: "var(--brand-deep)",
  };
  const dotColor = colorMap[dayColor] || "var(--brand)";

  // A/B choice case
  if (stop.choices) {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 30, marginBottom: 36 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", paddingTop: 8 }}>
          <div className="serif" style={{ fontSize: 22, fontWeight: 600, color: "var(--brand-deep)" }}>{stop.time}</div>
          <Tag tone="accent" style={{ marginTop: 8 }}>{stop.tag}</Tag>
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <h3 className="serif" style={{ fontSize: 24, margin: 0 }}>{stop.place}</h3>
            <HandArrow length={50} color="var(--ink-soft)" />
            <span className="hand" style={{ color: "var(--ink-soft)", fontSize: 18 }}>選一個</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {stop.choices.map((c, i) => (
              <ChoiceCard key={i} choice={c} accent={dotColor} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "180px 60px 1fr", gap: 20, position: "relative" }}>
      {/* Time */}
      <div style={{ textAlign: "right", paddingTop: 6 }}>
        <div className="serif" style={{ fontSize: 20, fontWeight: 600, color: "var(--brand-deep)",
          fontVariantNumeric: "tabular-nums" }}>
          {stop.time}
        </div>
        <Tag tone="cream" style={{ marginTop: 6 }}>{stop.tag}</Tag>
      </div>

      {/* Timeline rail */}
      <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
        {idx !== total - 1 && (
          <div style={{ position: "absolute", top: 18, bottom: -32, width: 2,
            background: `repeating-linear-gradient(to bottom, ${dotColor}40 0 4px, transparent 4px 8px)` }} />
        )}
        <div style={{
          width: 18, height: 18, borderRadius: "50%", marginTop: 8,
          background: stop.highlight ? dotColor : "var(--paper)",
          border: `3px solid ${dotColor}`,
          boxShadow: stop.highlight ? `0 0 0 6px ${dotColor}30` : "none",
          position: "relative", zIndex: 2,
        }} />
      </div>

      {/* Content */}
      <div style={{ paddingBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <h3 style={{ fontSize: 24, margin: 0, fontWeight: 600 }} className="serif">{stop.place}</h3>
          {stop.highlight && <Sticker color={dotColor} rot={-2}>★ 重點</Sticker>}
          {stop.sticker && <Sticker color="var(--accent)" rot={2}>{stop.sticker}</Sticker>}
        </div>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--ink-soft)", marginTop: 10, maxWidth: 640 }}>
          {stop.desc}
        </p>
        {stop.unsplash && (
          <div style={{ marginTop: 14, display: "flex", gap: 14 }}>
            <div style={{
              width: 200, height: 130, borderRadius: 10, overflow: "hidden",
              backgroundImage: `url(${window.IMAGES[stop.unsplash]})`,
              backgroundSize: "cover", backgroundPosition: "center",
              boxShadow: "0 4px 14px rgba(17,36,58,.12)",
              border: "4px solid var(--paper)",
              transform: "rotate(-1deg)",
            }} />
          </div>
        )}
      </div>
    </div>
  );
}

function ChoiceCard({ choice, accent }) {
  return (
    <div style={{
      position: "relative", background: "var(--paper)", borderRadius: 14, overflow: "hidden",
      border: "1px solid rgba(17,36,58,.08)",
      boxShadow: "0 8px 24px rgba(17,36,58,.08)",
    }}>
      <div style={{
        position: "absolute", top: 14, left: 14, zIndex: 2,
        width: 44, height: 44, borderRadius: "50%",
        background: accent, color: "#fff",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Noto Serif TC, serif", fontSize: 24, fontWeight: 700,
        boxShadow: "0 4px 12px rgba(0,0,0,.2)",
      }}>{choice.label}</div>
      <div style={{
        height: 180,
        backgroundImage: `linear-gradient(rgba(0,0,0,.08), rgba(0,0,0,.4)), url(${window.IMAGES[choice.unsplash]})`,
        backgroundSize: "cover", backgroundPosition: "center",
      }} />
      <div style={{ padding: "16px 20px 20px" }}>
        <h4 className="serif" style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>{choice.title}</h4>
        <div style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 4, letterSpacing: ".05em" }}>{choice.sub}</div>
        <p style={{ fontSize: 13, lineHeight: 1.75, color: "var(--ink-soft)", marginTop: 12, margin: 0, marginTop: 12 }}>
          {choice.desc}
        </p>
      </div>
    </div>
  );
}

function DaySection({ day }) {
  return (
    <section id={`day-${day.day}`} data-screen-label={`Day ${day.day}`} style={{
      maxWidth: 1180, margin: "0 auto", padding: "60px 56px",
    }}>
      <DayHeader day={day.day} title={day.title} subtitle={day.subtitle} date={day.date} color={day.color} />
      <div>
        {day.stops.map((stop, i) => (
          <StopRow key={i} stop={stop} idx={i} total={day.stops.length} dayColor={day.color} />
        ))}
      </div>
    </section>
  );
}

function Itinerary() {
  return (
    <div id="行程" style={{ background: "var(--cream)", paddingTop: 40 }}>
      <SectionLabel kicker="ITINERARY" title="三天的節奏" subtitle="點點滴滴，按時序鋪開。" />
      {window.ITINERARY.map(d => <DaySection key={d.day} day={d} />)}
    </div>
  );
}

function SectionLabel({ kicker, title, subtitle, align = "center" }) {
  const [ref, cls] = useReveal();
  return (
    <div ref={ref} className={cls} style={{ textAlign: align, maxWidth: 720, margin: "60px auto 30px", padding: "0 56px" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <span className="kicker-line" />
        <div style={{ fontSize: 11, letterSpacing: ".3em", color: "var(--brand)", fontWeight: 600 }}>{kicker}</div>
        <span className="kicker-line kicker-line-right" />
      </div>
      <h2 className="serif" style={{ fontSize: 44, margin: 0, fontWeight: 700, lineHeight: 1.2 }}>
        {title}
      </h2>
      {subtitle && <p style={{ fontSize: 15, color: "var(--ink-soft)", marginTop: 12 }}>{subtitle}</p>}
    </div>
  );
}

Object.assign(window, { Itinerary, DaySection, DayHeader, StopRow, ChoiceCard, SectionLabel });
