// Google Maps embed + clickable side list

// Clean search queries for each stop so the Google Maps embed lands on the
// right place even though the on-page label may have decorations.
const GMAP_QUERIES = {
  "將軍豐海鮮漁府": "將軍豐海鮮 台南",
  "青鯤鯓喊魚體驗": "青鯤鯓 青山漁港 台南",
  "綠色隧道．亞馬遜漂流": "四草綠色隧道 台南",
  "安平福爾摩沙遊艇酒店．Check-in": "安平福爾摩沙遊艇酒店",
  "億載金城": "億載金城",
  "台江水上高腳屋": "台江國家公園遊客中心",
  "府城食府": "府城食府 台南",
  "安平樹屋": "安平樹屋",
  "文青小旅行．林百貨 ＋ 藍晒圖": "林百貨 台南",
  "東香台菜海味料理": "東香台菜 台南",
  "享用飯店設施": "安平福爾摩沙遊艇酒店",
  "時空貓道": "原台南地方法院 司法博物館",
  "竹香園甕缸雞・安平店": "竹香園甕缸雞 安平",
  "典藏奇美．玩美世紀": "奇美博物館",
  "前往台南高鐵站": "台南高鐵站",
};

function pinQuery(place) {
  return GMAP_QUERIES[place] || place;
}

function TainanMap() {
  const [activeDay, setActiveDay] = React.useState("all");
  const [selected, setSelected] = React.useState(null);

  // Build pin list (places with real coords or A/B choices)
  const allPins = [];
  window.ITINERARY.forEach(day => {
    day.stops.forEach(stop => {
      if (stop.coord && stop.place !== "享用飯店設施") {
        allPins.push({
          place: stop.place,
          time: stop.time,
          tag: stop.tag,
          day: day.day,
          query: pinQuery(stop.place),
        });
      }
      if (stop.choices) {
        stop.choices.forEach(c => allPins.push({
          place: c.title,
          time: stop.time,
          tag: `選 ${c.label}`,
          day: day.day,
          query: pinQuery(c.title),
          isChoice: true,
          label: c.label,
        }));
      }
    });
  });

  const dayColors = { 1: "var(--brand)", 2: "var(--accent)", 3: "var(--brand-deep)" };
  const visible = activeDay === "all" ? allPins : allPins.filter(p => p.day === activeDay);

  // Default map shows Anping district; switching pins re-centers via Google Maps embed URL
  const currentPin = selected || { query: "台南安平港", place: "台南．安平" };
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(currentPin.query)}&z=14&hl=zh-TW&output=embed`;

  return (
    <section id="地圖" data-screen-label="Map" style={{ padding: "80px 56px", background: "var(--paper)" }}>
      <SectionLabel kicker="MAP" title="散落府城各角的座標" subtitle="點選下方日次篩選，或點任一景點，地圖會自動定位。" />

      <div style={{ maxWidth: 1400, margin: "0 auto" }}>

        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 30, flexWrap: "wrap" }}>
          {[
            { k: "all", label: "全部景點", color: "var(--ink)" },
            { k: 1, label: "Day 1 海線初登場", color: "var(--brand)" },
            { k: 2, label: "Day 2 古蹟文青", color: "var(--accent)" },
            { k: 3, label: "Day 3 美學壓軸", color: "var(--brand-deep)" },
          ].map(t => {
            const active = activeDay === t.k;
            return (
              <button key={t.k} onClick={() => { setActiveDay(t.k); setSelected(null); }} style={{
                padding: "10px 18px", borderRadius: 999, border: "1px solid",
                borderColor: active ? t.color : "rgba(17,36,58,.15)",
                background: active ? t.color : "transparent",
                color: active ? "#fff" : "var(--ink)",
                cursor: "pointer", fontSize: 13, fontFamily: "inherit", fontWeight: 500,
                transition: "all .2s",
              }}>{t.label}</button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>

          {/* GOOGLE MAPS IFRAME */}
          <div style={{
            position: "relative", borderRadius: 18, overflow: "hidden",
            border: "1px solid rgba(17,36,58,.08)",
            boxShadow: "0 8px 24px rgba(17,36,58,.06)",
            aspectRatio: "5 / 4",
            background: "var(--cream-deep)",
          }}>
            <iframe
              key={mapSrc}
              src={mapSrc}
              width="100%" height="100%"
              style={{ display: "block", border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps"
            />

            {/* Selected pin overlay */}
            {selected && (
              <div style={{
                position: "absolute", top: 16, left: 16,
                background: "var(--paper)", padding: "10px 14px",
                borderRadius: 12, boxShadow: "0 4px 14px rgba(17,36,58,.18)",
                display: "flex", alignItems: "center", gap: 10,
                maxWidth: "70%",
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: dayColors[selected.day], color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontWeight: 700, fontSize: 11, fontFamily: "Inter", flexShrink: 0,
                }}>D{selected.day}</div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600,
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{selected.place}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-soft)", marginTop: 2, fontFamily: "Inter" }}>{selected.time}</div>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.query)}`}
                  target="_blank" rel="noreferrer"
                  style={{
                    marginLeft: 8, padding: "6px 10px", borderRadius: 999,
                    background: "var(--brand)", color: "#fff",
                    fontSize: 11, textDecoration: "none", fontWeight: 600,
                    whiteSpace: "nowrap", flexShrink: 0,
                  }}>於 Google 開啟 ↗</a>
              </div>
            )}
          </div>

          {/* PIN LIST */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8,
            maxHeight: 580, overflowY: "auto",
            paddingRight: 4,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline",
              padding: "0 4px 8px" }}>
              <div style={{ fontSize: 11, color: "var(--ink-soft)", letterSpacing: ".25em" }}>
                {visible.length} STOPS
              </div>
              {selected && (
                <button onClick={() => setSelected(null)} style={{
                  background: "transparent", border: "none", color: "var(--brand)",
                  fontSize: 11, cursor: "pointer", fontFamily: "inherit",
                  letterSpacing: ".1em",
                }}>重置 ↺</button>
              )}
            </div>

            {visible.map((pin, i) => {
              const active = selected && selected.place === pin.place;
              return (
                <button key={i + pin.place}
                  onClick={() => setSelected(pin)}
                  style={{
                    padding: "12px 14px", background: active ? dayColors[pin.day] : "var(--paper)",
                    color: active ? "#fff" : "var(--ink)",
                    borderRadius: 10, border: "1px solid",
                    borderColor: active ? dayColors[pin.day] : "rgba(17,36,58,.08)",
                    cursor: "pointer", transition: "all .15s",
                    display: "flex", gap: 12, alignItems: "center",
                    fontFamily: "inherit", textAlign: "left",
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.borderColor = dayColors[pin.day]; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.borderColor = "rgba(17,36,58,.08)"; }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: active ? "rgba(255,255,255,.25)" : dayColors[pin.day],
                    color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: 12, flexShrink: 0,
                    fontFamily: "Inter",
                  }}>D{pin.day}</div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600,
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{pin.place}</div>
                    <div style={{ fontSize: 10, opacity: active ? 0.85 : 0.6,
                      marginTop: 2, fontFamily: "Inter" }}>{pin.time}</div>
                  </div>
                  {pin.isChoice && (
                    <span style={{
                      fontSize: 10, padding: "2px 8px", borderRadius: 999,
                      background: active ? "rgba(255,255,255,.25)" : "var(--cream-deep)",
                      color: active ? "#fff" : "var(--ink)",
                      whiteSpace: "nowrap", fontWeight: 600,
                    }}>選 {pin.label}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { TainanMap });
