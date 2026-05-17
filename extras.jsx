// Hotel showcase, FAQ, Packing, Registration form, Footer

function HotelShowcase() {
  const h = window.HOTEL;
  const [lRef, lCls] = useReveal(0.2);
  return (
    <section id="酒店" data-screen-label="Hotel" style={{
      padding: "100px 56px", background: "var(--ink)", color: "var(--cream)", position: "relative",
      overflow: "hidden"
    }}>
      <div style={{ position: "absolute", inset: 0,
        background: `radial-gradient(ellipse at 20% 30%, rgba(0,167,219,.2), transparent 50%)` }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative",
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>

        <div ref={lRef} className={lCls}>
          <div style={{ fontSize: 11, letterSpacing: ".3em", color: "var(--brand-soft)", fontWeight: 600, marginBottom: 16 }}>
            ── 兩晚停泊 ──
          </div>
          <h2 className="serif" style={{ margin: 0, fontWeight: 700, lineHeight: 1.1, fontSize: "59px" }}>
            {h.name}
          </h2>
          <div className="hand" style={{ fontSize: 26, marginTop: 16, color: "var(--brand-soft)" }}>
            {h.tagline}
          </div>
          <p style={{ marginTop: 24, fontSize: 15, lineHeight: 1.85, color: "rgba(250,246,236,.7)", maxWidth: 480 }}>
            泊在港邊。從房間望出去是星羅棋布的桅杆，夜晚的安平港被燈光串成一條溫柔的水線。
            <br /><br />
            兩晚住宿，把白天的奔走都留給走廊那頭的無邊際泳池與水療池。
          </p>

          <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {h.bullets.map((b, i) =>
            <div key={i} style={{
              padding: "12px 14px", borderRadius: 8,
              background: "rgba(255,255,255,.06)",
              border: "1px solid rgba(255,255,255,.1)",
              fontSize: 15, color: "var(--cream)",
              display: "flex", gap: 10, alignItems: "center"
            }}>
                <span style={{ color: "var(--brand)" }}>✦</span> {b}
              </div>
            )}
          </div>

          <div style={{ marginTop: 32 }}>
            <a href="https://www.formosayacht.com.tw/" target="_blank" rel="noopener noreferrer"
              className="hotel-cta"
              style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                padding: "14px 26px", borderRadius: 999,
                background: "var(--brand)", color: "#fff",
                fontSize: 14, fontWeight: 600, letterSpacing: ".08em",
                textDecoration: "none",
                boxShadow: "0 10px 26px rgba(0,167,219,.35)",
                border: "1px solid rgba(255,255,255,.15)",
                transition: "transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s ease, background .2s ease"
              }}>
              <span>前往酒店官網</span>
              <span style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 24, height: 24, borderRadius: "50%",
                background: "rgba(255,255,255,.18)", fontSize: 13
              }}>↗</span>
            </a>
          </div>
        </div>

        {/* Right: stacked images */}
        <div style={{ position: "relative", height: 540 }}>
          <div className="polaroid-float" style={{ position: "absolute", top: 20, left: 0 }}>
            <Polaroid src={window.IMAGES.yacht} caption="碼頭夜景" rot={-4} w={300} />
          </div>
          <div className="polaroid-float-2" style={{ position: "absolute", bottom: 0, right: 0 }}>
            <Polaroid src={window.IMAGES.pool} caption="無邊際泳池" rot={5} w={280} />
          </div>
          <div style={{ position: "absolute", top: 100, right: 80, zIndex: 5 }}>
            <Sticker color="var(--accent)" rot={-8} style={{ fontSize: 14, padding: "8px 14px" }}>
              ⚓ 全台唯一遊艇酒店
            </Sticker>
          </div>
        </div>
      </div>
    </section>);

}

function Packing() {
  return (
    <section style={{ padding: "80px 56px", background: "var(--cream)" }}>
      <SectionLabel kicker="PACKING" title="出門前的口袋清單" subtitle="行李越輕越好，但有些東西非帶不可。" />
      <div style={{ maxWidth: 1080, margin: "0 auto",
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
        {window.PACKING.map((p, i) =>
        <div key={i} style={{
          background: "var(--paper)", borderRadius: 14, padding: "22px 24px",
          border: "1px solid rgba(17,36,58,.08)",
          boxShadow: "0 4px 14px rgba(17,36,58,.05)",
          position: "relative"
        }}>
            <Tape position="top-left" color={["var(--tape)", "var(--brand-soft)", "var(--pink)", "var(--accent)"][i]} />
            <h3 className="serif" style={{ margin: 0, fontSize: 22, fontWeight: 700, marginBottom: 12 }}>
              {p.cat}
            </h3>
            <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
              {p.items.map((it, j) =>
            <li key={j} style={{
              display: "flex", gap: 10, fontSize: 13, padding: "6px 0",
              borderBottom: j < p.items.length - 1 ? "1px dashed rgba(17,36,58,.1)" : "none",
              color: "var(--ink)"
            }}>
                  <span style={{
                width: 16, height: 16, border: "1.5px solid var(--brand)",
                borderRadius: 4, flexShrink: 0, marginTop: 2
              }} />
                  <span>{it}</span>
                </li>
            )}
            </ul>
          </div>
        )}
      </div>
    </section>);

}

function FAQSection() {
  const [open, setOpen] = React.useState(0);
  return (
    <section id="FAQ" data-screen-label="FAQ" style={{ padding: "100px 56px", background: "var(--paper)" }}>
      <SectionLabel kicker="FAQ" title="常見問題" subtitle="出發前，先把問號收進口袋。" />
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        {window.FAQ.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="faq-row" style={{
              borderTop: "1px solid rgba(17,36,58,.12)",
              borderBottom: i === window.FAQ.length - 1 ? "1px solid rgba(17,36,58,.12)" : "none",
              padding: "20px 24px",
              margin: "0 -24px",
              borderRadius: 8
            }}>
              <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                width: "100%", display: "flex", justifyContent: "space-between",
                alignItems: "center", gap: 20, padding: 0,
                background: "transparent", border: "none", cursor: "pointer",
                fontFamily: "inherit", textAlign: "left"
              }}>
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  <span className="serif" style={{
                    fontSize: 22, fontWeight: 700, color: "var(--brand)",
                    fontVariantNumeric: "tabular-nums"
                  }}>Q.{String(i + 1).padStart(2, "0")}</span>
                  <span style={{ fontSize: 17, fontWeight: 500 }}>{f.q}</span>
                </div>
                <span style={{
                  width: 28, height: 28, borderRadius: "50%",
                  background: isOpen ? "var(--brand)" : "transparent",
                  border: "1.5px solid",
                  borderColor: isOpen ? "var(--brand)" : "var(--ink)",
                  color: isOpen ? "#fff" : "var(--ink)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, flexShrink: 0, transition: "all .2s"
                }}>{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen &&
              <div style={{
                marginTop: 14, marginLeft: 70,
                fontSize: 14, lineHeight: 1.9, color: "var(--ink-soft)"
              }}>{f.a}</div>
              }
            </div>);

        })}
      </div>
    </section>);

}

function RegisterForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const [data, setData] = React.useState({
    name: "", emp: "", phone: "", diet: "葷食",
    emergency: "", emergencyPhone: "",
    d2: "A", d3: "B",
    bus: "GOTOP 總公司",
    plusOne: "0",
    notes: ""
  });
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value });

  if (submitted) {
    return (
      <section id="報名" data-screen-label="Register" style={{ padding: "120px 56px", background: "var(--brand)", color: "#fff" }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <Sticker color="var(--accent)" rot={-4} style={{ fontSize: 14 }}>✓ 報名完成</Sticker>
          <h2 className="serif" style={{ fontSize: 60, fontWeight: 700, marginTop: 24, lineHeight: 1.15 }}>
            收到了，<br />台南見！
          </h2>
          <p style={{ marginTop: 24, fontSize: 16, lineHeight: 1.8, opacity: .9 }}>
            HR 會於三個工作天內以信件確認您的報名資訊。<br />
            如需修改，請逕洽 hr@gotop.com.tw。
          </p>
          <button onClick={() => setSubmitted(false)} style={{
            marginTop: 32, padding: "12px 24px", background: "transparent",
            border: "1.5px solid #fff", color: "#fff", borderRadius: 999,
            cursor: "pointer", fontFamily: "inherit", fontSize: 13, letterSpacing: ".1em"
          }}>← 返回編輯</button>
        </div>
      </section>);

  }

  return (
    <section id="報名" data-screen-label="Register" style={{
      padding: "100px 56px",
      background: "linear-gradient(180deg, var(--cream) 0%, var(--brand-soft) 100%)"
    }}>
      <SectionLabel kicker="REGISTER" title="正式報名" subtitle="填完表單，就把椅子搬到春風的遊覽車上了。" />

      <form onSubmit={(e) => {e.preventDefault();setSubmitted(true);}}
      style={{ maxWidth: 760, margin: "0 auto",
        background: "var(--paper)", borderRadius: 18, padding: "44px 52px",
        border: "1px solid rgba(17,36,58,.08)",
        boxShadow: "0 16px 40px rgba(17,36,58,.08)"
      }}>

        <FormSection title="01. 基本資料">
          <Field label="姓名"><Input value={data.name} onChange={set("name")} required placeholder="王小明" /></Field>
          <Field label="員工編號"><Input value={data.emp} onChange={set("emp")} required placeholder="GT-0000" /></Field>
          <Field label="聯絡手機" full><Input value={data.phone} onChange={set("phone")} required placeholder="0912-345-678" /></Field>
        </FormSection>

        <FormSection title="02. 餐食與同行">
          <Field label="餐食選擇">
            <Segmented value={data.diet} onChange={(v) => setData({ ...data, diet: v })}
            options={["葷食", "素食", "海鮮過敏", "其他"]} />
          </Field>
          <Field label="眷屬人數">
            <Segmented value={data.plusOne} onChange={(v) => setData({ ...data, plusOne: v })}
            options={["0", "1", "2", "3+"]} />
          </Field>
        </FormSection>

        <FormSection title="03. 緊急聯絡人">
          <Field label="姓名"><Input value={data.emergency} onChange={set("emergency")} required placeholder="王大明（父親）" /></Field>
          <Field label="電話"><Input value={data.emergencyPhone} onChange={set("emergencyPhone")} required placeholder="0922-345-678" /></Field>
        </FormSection>

        <FormSection title="04. 集合地點">
          <Field label="搭車地" full>
            <Segmented value={data.bus} onChange={(v) => setData({ ...data, bus: v })}
            options={["GOTOP 總公司", "台中高鐵站", "嘉義高鐵站"]} />
          </Field>
        </FormSection>

        <FormSection title="05. 二擇一行程預選">
          <Field label="Day 2 上午">
            <Segmented value={data.d2} onChange={(v) => setData({ ...data, d2: v })}
            options={["A 億載金城", "B 水上高腳屋"]} />
          </Field>
          <Field label="Day 3 上午">
            <Segmented value={data.d3} onChange={(v) => setData({ ...data, d3: v })}
            options={["A 飯店設施", "B 時空貓道"]} />
          </Field>
        </FormSection>

        <FormSection title="06. 其他備註">
          <Field label="想對 HR 說的話" full>
            <textarea value={data.notes} onChange={set("notes")}
            placeholder="例如：希望與部門同事同車；過敏原；其他需求…"
            style={{
              width: "100%", padding: "12px 14px", border: "1px solid rgba(17,36,58,.15)",
              borderRadius: 8, fontFamily: "inherit", fontSize: 14, minHeight: 100,
              resize: "vertical", color: "var(--ink)",
              background: "var(--cream)"
            }} />
          </Field>
        </FormSection>

        <div style={{ marginTop: 32, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 12, color: "var(--ink-soft)" }}>
            送出即表示您同意旅行社使用上述資料安排行程。
          </div>
          <button type="submit" style={{
            padding: "14px 32px", borderRadius: 999,
            background: "var(--ink)", color: "var(--cream)",
            border: "none", cursor: "pointer", fontFamily: "inherit",
            fontSize: 14, fontWeight: 600, letterSpacing: ".1em",
            boxShadow: "0 8px 18px rgba(17,36,58,.2)"
          }}>送出報名 →</button>
        </div>
      </form>
    </section>);

}

function FormSection({ title, children }) {
  return (
    <div style={{ paddingBottom: 28, marginBottom: 28, borderBottom: "1px dashed rgba(17,36,58,.12)" }}>
      <div style={{
        fontSize: 11, color: "var(--brand-deep)", letterSpacing: ".2em",
        fontWeight: 700, marginBottom: 18
      }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>
    </div>);

}

function Field({ label, children, full }) {
  return (
    <label style={{ display: "block", gridColumn: full ? "1 / -1" : "auto" }}>
      <div style={{ fontSize: 12, color: "var(--ink-soft)", marginBottom: 6, fontWeight: 500 }}>{label}</div>
      {children}
    </label>);

}

function Input(props) {
  return <input {...props} style={{
    width: "100%", padding: "11px 14px",
    border: "1px solid rgba(17,36,58,.15)", borderRadius: 8,
    fontFamily: "inherit", fontSize: 14, color: "var(--ink)",
    background: "var(--cream)", outline: "none"
  }} />;
}

function Segmented({ value, options, onChange }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {options.map((o) => {
        const active = value === o;
        return (
          <button key={o} type="button" onClick={() => onChange(o)} style={{
            padding: "8px 14px", borderRadius: 999, border: "1px solid",
            borderColor: active ? "var(--brand)" : "rgba(17,36,58,.15)",
            background: active ? "var(--brand)" : "var(--cream)",
            color: active ? "#fff" : "var(--ink)",
            cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: 500,
            transition: "all .15s"
          }}>{o}</button>);

      })}
    </div>);

}

function Footer() {
  return (
    <footer style={{ background: "var(--ink)", color: "var(--cream)", padding: "60px 56px 40px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto",
        display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: 40 }}>
        <div>
          <GotopLogo size={60} mono />
          <p style={{ marginTop: 24, fontSize: 13, lineHeight: 1.8, color: "rgba(250,246,236,.5)", maxWidth: 320 }}>
            碁峯資訊股份有限公司．Information for Life.<br />
            <span style={{ color: "var(--brand-soft)" }}>2026 員工旅遊 ・ 台南</span>
          </p>
        </div>
        <FooterCol title="行程主辦">
          <div>春風旅行社</div>
          <div style={{ opacity: .6, marginTop: 4 }}>台北市民權東路二段 46 號 11 樓之 4</div>
          <div style={{ opacity: .6, marginTop: 4 }}>(02) 2525-3366</div>
        </FooterCol>
        <FooterCol title="GOTOP 聯絡">
          <div>HR ／ 人力資源處</div>
          <div style={{ opacity: .6, marginTop: 4 }}>hr@gotop.com.tw</div>
          <div style={{ opacity: .6, marginTop: 4 }}>分機 #2026</div>
        </FooterCol>
        <FooterCol title="快速連結">
          {["行程", "地圖", "酒店", "FAQ"].map((n) =>
          <div key={n} style={{ marginBottom: 6 }}>
              <a href={`#${n}`}
            onClick={(e) => {e.preventDefault();window.scrollToAnchor && window.scrollToAnchor(n);}}
            style={{ color: "var(--cream)", textDecoration: "none", opacity: .7 }}>↗ {n}</a>
            </div>
          )}
        </FooterCol>
      </div>
      <div style={{
        maxWidth: 1280, margin: "60px auto 0", paddingTop: 24,
        borderTop: "1px solid rgba(255,255,255,.08)",
        display: "flex", justifyContent: "space-between",
        fontSize: 11, color: "rgba(250,246,236,.4)", letterSpacing: ".05em"
      }}>
        <div>© 2026 GOTOP 碁峯資訊股份有限公司．All rights reserved.</div>
        <div className="hand" style={{ fontSize: 16, color: "var(--brand-soft)" }}>～自在山水間．得意春風遊～</div>
      </div>
    </footer>);

}

function FooterCol({ title, children }) {
  return (
    <div>
      <div style={{ fontSize: 11, letterSpacing: ".25em", color: "var(--brand-soft)", fontWeight: 600, marginBottom: 14 }}>
        {title}
      </div>
      <div style={{ fontSize: 13, lineHeight: 1.7 }}>{children}</div>
    </div>);

}

Object.assign(window, { HotelShowcase, Packing, FAQSection, RegisterForm, Footer });