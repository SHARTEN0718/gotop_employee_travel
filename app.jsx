// Root app + Tweaks panel

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "preset": "scrapbook",
  "accent": "#F4A24C",
  "brand": "#00A7DB",
  "headline": "serif",
  "showWeather": true
}/*EDITMODE-END*/;

// Three style presets:
//  scrapbook — full playful collage (default)
//  editorial — clean, polaroid still present but no tape/rotation, more whitespace
//  minimal   — bare-bones, brand color only, no decoration

function applyPreset(preset) {
  const root = document.documentElement;
  if (preset === "scrapbook") {
    root.style.setProperty("--cream", "#FAF6EC");
    root.style.setProperty("--paper", "#FFFDF8");
    root.style.removeProperty("--no-decoration");
    root.dataset.preset = "scrapbook";
  } else if (preset === "editorial") {
    root.style.setProperty("--cream", "#F5F1E8");
    root.style.setProperty("--paper", "#FFFFFF");
    root.dataset.preset = "editorial";
  } else if (preset === "minimal") {
    root.style.setProperty("--cream", "#F7F7F4");
    root.style.setProperty("--paper", "#FFFFFF");
    root.dataset.preset = "minimal";
  }
}

function applyColors(brand, accent) {
  const root = document.documentElement;
  root.style.setProperty("--brand", brand);
  root.style.setProperty("--accent", accent);
  // Derive brand-soft and brand-deep from brand
  const c = hexToOklch(brand);
  if (c) {
    root.style.setProperty("--brand-soft", `oklch(${Math.min(0.92, c.l + 0.25)} ${c.c * 0.4} ${c.h})`);
    root.style.setProperty("--brand-deep", `oklch(${Math.max(0.35, c.l - 0.25)} ${c.c * 0.9} ${c.h})`);
  }
}

function hexToOklch(hex) {
  const m = /^#?([a-f0-9]{6})$/i.exec(hex);
  if (!m) return null;
  const r = parseInt(m[1].slice(0, 2), 16) / 255;
  const g = parseInt(m[1].slice(2, 4), 16) / 255;
  const b = parseInt(m[1].slice(4, 6), 16) / 255;
  // Quick rough conversion to lightness only — chroma/hue approximate via HSL
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)); break;
      case g: h = ((b - r) / d + 2); break;
      case b: h = ((r - g) / d + 4); break;
    }
    h *= 60;
  }
  return { l: l * 0.95 + 0.05, c: s * 0.15, h };
}

function PresetCss() {
  // Inject preset-conditional CSS
  return (
    <style>{`
      /* Editorial: gentle rotations, no tape, more whitespace */
      [data-preset="editorial"] [style*="rotate"] { transform: rotate(0deg) !important; }
      [data-preset="editorial"] .twk-hide-editorial { display: none !important; }

      /* Minimal: remove all decoration */
      [data-preset="minimal"] [style*="rotate"] { transform: rotate(0deg) !important; }
      [data-preset="minimal"] .hand { font-family: "Noto Sans TC", sans-serif !important; font-style: italic; }
    `}</style>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => { applyPreset(t.preset); }, [t.preset]);
  React.useEffect(() => { applyColors(t.brand, t.accent); }, [t.brand, t.accent]);

  return (
    <div>
      <PresetCss />
      <StickyNav />
      <Hero />
      <Itinerary />
      <TainanMap />
      <HotelShowcase />
      <Packing />
      <FAQSection />
      <Footer />

      <TweaksPanel>
        <TweakSection label="風格" />
        <TweakRadio label="預設"
          value={t.preset}
          options={[
            { value: "scrapbook", label: "拼貼" },
            { value: "editorial", label: "簡約" },
            { value: "minimal", label: "極簡" },
          ]}
          onChange={(v) => setTweak("preset", v)} />

        <TweakSection label="色彩" />
        <TweakColor label="主色 Brand"
          value={t.brand}
          options={["#00A7DB", "#0E5E8A", "#2A6FDB", "#1F8A5B", "#11243A"]}
          onChange={(v) => setTweak("brand", v)} />
        <TweakColor label="輔色 Accent"
          value={t.accent}
          options={["#F4A24C", "#E8C547", "#D96B5A", "#FF8FAB", "#1B3A4B"]}
          onChange={(v) => setTweak("accent", v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
