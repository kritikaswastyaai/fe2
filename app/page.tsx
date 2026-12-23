"use client";
import { useState } from "react";
import ThemeProvider, { useTheme, type NightOverride } from "@/components/ThemeProvider";
import TabBar, { type TabKey } from "@/components/TabBar";
import PatternSVG from "@/components/PatternSVG";
import { PROGRAMME_MOTIFS } from "@/lib/programmes";
import { contrastRatio, PEACOCK_CHECKS, NIGHT_CHECKS, type ContrastCheck } from "@/lib/contrast";
import type { DayPart } from "@/lib/time";
import styles from "./page.module.css";

export default function Page() {
  return (
    <ThemeProvider>
      <Review />
    </ThemeProvider>
  );
}

function Review() {
  const { nightOverride, setNightOverride, part, partOverride, setPartOverride } = useTheme();
  const [tab, setTab] = useState<TabKey>("today");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className="ty-small" style={{ color: "var(--mut)" }}>
            Swastya member app &middot; FE-02
          </p>
          <h1 className="ty-h1">Look: colour, type, a pattern for every program</h1>
        </div>
        <div className={styles.controls}>
          <fieldset className={styles.controlGroup}>
            <legend className="ty-small">Look</legend>
            <div className={styles.segmented}>
              {(["auto", "day", "night"] as NightOverride[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  className={styles.segBtn}
                  data-active={nightOverride === v}
                  onClick={() => setNightOverride(v)}
                >
                  {v}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className={styles.controlGroup}>
            <legend className="ty-small">Time of day</legend>
            <div className={styles.segmented}>
              {(["auto", "dawn", "day", "dusk"] as (DayPart | "auto")[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  className={styles.segBtn}
                  data-active={partOverride === v}
                  onClick={() => setPartOverride(v)}
                >
                  {v}
                </button>
              ))}
            </div>
          </fieldset>
          <label className={styles.toggleRow}>
            <input type="checkbox" checked={reducedMotion} onChange={(e) => setReducedMotion(e.target.checked)} />
            <span className="ty-small">Preview reduced motion</span>
          </label>
        </div>
      </header>

      <Section id="colour" title="Colour" subtitle="What each colour means">
        <div className={styles.swatchGrid}>
          <Swatch bg="var(--teal)" fg="var(--onteal)" name="Teal" desc="You, and what's done" />
          <Swatch bg="var(--sun)" fg="#0b2a2c" name="Marigold" desc="A person, or the spot that wants your finger" />
          <Swatch bg="var(--coral)" fg="#2a0b02" name="Coral" desc="Needs care. Always with words beside it" />
          <Swatch bg="var(--mint)" fg="var(--mintink)" name="Mint" desc="Calm ground, morning light" />
        </div>
        <p className="ty-label" style={{ marginTop: 28 }}>
          The top of the screen follows the clock
        </p>
        <div className={styles.stageStrip}>
          <div className="dawn" style={stagePanelStyle}>
            <span className="ty-label">Till 9 am</span>
          </div>
          <div className="day" style={stagePanelStyle}>
            <span className="ty-label">Day</span>
          </div>
          <div className="dusk" style={stagePanelStyle}>
            <span className="ty-label">After 6 pm</span>
          </div>
        </div>
        <p className="ty-small" style={{ marginTop: 12, color: "var(--mut)" }}>
          Right now that would be <b>{part}</b>
          {partOverride === "auto" ? " (from the clock)" : " (pinned above)"}. Coral stays coral in both looks.
        </p>
      </Section>

      <Section id="type" title="Type" subtitle="Anek Latin, with Anek Devanagari for Hindi">
        <div className={styles.typeHero}>
          <p className="ty-display">128</p>
          <p className="ty-h1" style={{ marginTop: 10 }}>
            Lunch with 2 rotis, not 3
          </p>
          <p className="ty-body" style={{ marginTop: 10, maxWidth: 560, color: "#a9d9ce" }}>
            Same dal, one roti less, then check at two hours. Big numbers, short lines, and buttons tall enough for
            any thumb.
          </p>
          <p className="ty-small" style={{ marginTop: 28, color: "#7be8d4" }}>
            Anek, one family across Indian scripts
          </p>
          <p lang="hi" className="ty-devanagari" style={{ marginTop: 10 }}>
            दोपहर में 2 रोटी
          </p>
        </div>

        <h3 className="ty-h2" style={{ marginTop: 36 }}>
          Type scale
        </h3>
        <TypeScaleTable />

        <h3 className="ty-h2" style={{ marginTop: 36 }}>
          Buttons, card, sheet, close (48px minimum)
        </h3>
        <div className={styles.kitRow}>
          <button className="btn">Add my 2-hour reading</button>
          <button className="btn-secondary">See the rest of my day</button>
          <button className="btn-text">Not now</button>
          <button className="close-btn" aria-label="Close example">
            <CloseIcon />
          </button>
        </div>
        <div className="card" style={{ marginTop: 16, maxWidth: 420 }}>
          <p className="ty-label">Card</p>
          <p className="ty-body" style={{ marginTop: 6, color: "var(--mut)" }}>
            Background is wash, radius 24px, no shadow.
          </p>
        </div>
        <div style={{ marginTop: 16 }}>
          <button className="btn" onClick={() => setSheetOpen(true)}>
            Open a sheet
          </button>
        </div>
        {sheetOpen && (
          <div className={styles.sheetDemoWrap} onClick={() => setSheetOpen(false)}>
            <div className="sheet" style={{ width: "100%", maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <p className="ty-h2">A bottom sheet</p>
                <button className="close-btn" aria-label="Close" onClick={() => setSheetOpen(false)}>
                  <CloseIcon />
                </button>
              </div>
              <p className="ty-body" style={{ marginTop: 10, color: "var(--mut)" }}>
                Slides up with the same easing as Today&apos;s own sheet: cubic-bezier(.2,.8,.2,1).
              </p>
            </div>
          </div>
        )}
      </Section>

      <Section id="patterns" title="Patterns" subtitle="A pattern for every program">
        {/* Pattern draws with --dot/--off/--line, which only exist inside a dawn/day/dusk
            stage (app.css) — the design canvas wraps this same grid in .dusk. */}
        <div className={`dusk ${styles.patternStage}`}>
          <div className={styles.patternGrid}>
            {PROGRAMME_MOTIFS.map((p) => (
              <div key={p.key} className={styles.patternCell}>
                <PatternSVG upto={58} motif={p.motif} size={140} />
                <p className="ty-small" style={{ marginTop: 6, textAlign: "center" }}>
                  {p.name}
                </p>
              </div>
            ))}
          </div>
          <p className="ty-body" style={{ marginTop: 16, maxWidth: 640 }}>
            84 days, drawn one loop at a time. Each program closes different crossings, so each one finishes as its
            own pattern.
          </p>
        </div>
      </Section>

      <Section id="tabbar" title="Tab bar" subtitle="Today, Plan, Progress and the coach's own name">
        <div className={styles.tabBarDemo}>
          <TabBar current={tab} onChange={setTab} />
        </div>
        <p className="ty-small" style={{ marginTop: 8, color: "var(--mut)" }}>
          Active: <b>{tab}</b>
        </p>
      </Section>

      <Section id="motion" title="Motion" subtitle="Only what the finger moves, plus six specific moments">
        <ul className={styles.motionList}>
          <li className="ty-body">Nine circles shrinking to a row, with two growing</li>
          <li className="ty-body">Words lighting up as Kavya speaks</li>
          <li className="ty-body">A circle breathing during a wait</li>
          <li className="ty-body">A ring filling</li>
          <li className="ty-body">The view pulling back to all 84 dots as the loop joins</li>
          <li className="ty-body">A thali rolling away and the next rolling in</li>
        </ul>
        <p className="ty-small" style={{ color: "var(--mut)" }}>
          Everything else stays still. With reduced motion on, things appear instead of moving.
        </p>
        <div className={styles.motionDemoRow}>
          <MotionDemo label="A ring filling" reduced={reducedMotion}>
            <RingDemo reduced={reducedMotion} />
          </MotionDemo>
          <MotionDemo label="A circle breathing during a wait" reduced={reducedMotion}>
            <BreatheDemo reduced={reducedMotion} />
          </MotionDemo>
        </div>
      </Section>

      <Section id="contrast" title="Contrast check" subtitle="Text against WCAG AA (4.5:1), computed live">
        <div className={styles.contrastGrid}>
          <ContrastTable title="lk-peacock" checks={PEACOCK_CHECKS} />
          <ContrastTable title="lk-night" checks={NIGHT_CHECKS} />
        </div>
      </Section>
    </main>
  );
}

const stagePanelStyle: React.CSSProperties = {
  background: "var(--stage)",
  color: "var(--on)",
  minHeight: 96,
  display: "flex",
  alignItems: "flex-end",
  padding: "16px 18px",
};

function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.sectionHead}>
        <h2 className="ty-h2">{title}</h2>
        <p className="ty-small" style={{ color: "var(--mut)" }}>
          {subtitle}
        </p>
      </div>
      {children}
    </section>
  );
}

function Swatch({ bg, fg, name, desc }: { bg: string; fg: string; name: string; desc: string }) {
  return (
    <div className={styles.swatch} style={{ background: bg, color: fg }}>
      <p className="ty-swatch">{name}</p>
      <p className="ty-body" style={{ marginTop: 6 }}>
        {desc}
      </p>
    </div>
  );
}

const TYPE_ROWS: { cls: string; sample: string; lang?: string; spec: string; usage: string }[] = [
  { cls: "ty-display", sample: "128", spec: "Weight 600, width 118%, clamp 64\u2013190px", usage: "The one big number" },
  { cls: "ty-h1", sample: "Lunch with 2 rotis", spec: "Weight 650, width 118%, 28\u201344px", usage: "Screen headlines" },
  { cls: "ty-h2", sample: "Section heading", spec: "Weight 650, width 118%, 24px", usage: "Section titles" },
  { cls: "ty-swatch", sample: "Teal", spec: "Weight 650, width 118%, 34px", usage: "Colour-swatch names" },
  { cls: "ty-label", sample: "Thursday 24 Dec", spec: "Weight 600, width 100%, 18px", usage: "Labels, card titles" },
  { cls: "ty-body", sample: "Same dal, one roti less.", spec: "Weight 400, width 100%, 17px", usage: "Body copy (17\u201318px)" },
  { cls: "ty-small", sample: "6 lower than last Tuesday", spec: "Weight 500, width 100%, 14px", usage: "Captions (never under 14px)" },
  { cls: "ty-devanagari", sample: "दोपहर में 2 रोटी", lang: "hi", spec: "Anek Devanagari, weight 650, 40px", usage: "Hindi copy" },
];

function TypeScaleTable() {
  return (
    <div className={styles.typeTable}>
      {TYPE_ROWS.map((r) => (
        <div key={r.cls} className={styles.typeRow}>
          <p className={r.cls} lang={r.lang} style={r.cls === "ty-display" ? { fontSize: 48 } : undefined}>
            {r.sample}
          </p>
          <div>
            <p className="ty-small" style={{ fontWeight: 700 }}>
              {r.cls}
            </p>
            <p className="ty-small" style={{ color: "var(--mut)" }}>
              {r.spec} &mdash; {r.usage}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

function MotionDemo({ label, reduced, children }: { label: string; reduced: boolean; children: React.ReactNode }) {
  return (
    <div className={styles.motionDemo}>
      <div className={styles.motionDemoStage}>{children}</div>
      <p className="ty-small" style={{ marginTop: 8, color: "var(--mut)" }}>
        {label}
        {reduced ? " \u2014 appears instead of moving" : ""}
      </p>
    </div>
  );
}

function RingDemo({ reduced }: { reduced: boolean }) {
  const [key, setKey] = useState(0);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r="30" fill="none" stroke="var(--rule)" strokeWidth={7} />
        <circle
          key={key}
          cx="36"
          cy="36"
          r="30"
          fill="none"
          stroke="var(--teal)"
          strokeWidth={7}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          style={
            reduced
              ? { strokeDashoffset: 0 }
              : { strokeDashoffset: 1, animation: "drawon 1.1s ease-out forwards" }
          }
          transform="rotate(-90 36 36)"
        />
      </svg>
      <button className="btn-text" style={{ minHeight: 32, fontSize: 13 }} onClick={() => setKey((k) => k + 1)}>
        Replay
      </button>
    </div>
  );
}

function BreatheDemo({ reduced }: { reduced: boolean }) {
  return (
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "var(--sun)",
        animation: reduced ? undefined : "breathe 1.8s ease-in-out infinite",
      }}
    />
  );
}

function ContrastTable({ title, checks }: { title: string; checks: ContrastCheck[] }) {
  return (
    <div>
      <p className="ty-label" style={{ marginBottom: 8 }}>
        {title}
      </p>
      <table className={styles.contrastTable}>
        <thead>
          <tr>
            <th>Pair</th>
            <th>Ratio</th>
            <th>AA</th>
          </tr>
        </thead>
        <tbody>
          {checks.map((c) => {
            const ratio = contrastRatio(c.fg, c.bg);
            const pass = ratio >= 4.5;
            return (
              <tr key={c.label}>
                <td>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <span
                      aria-hidden="true"
                      style={{ color: c.fg, background: c.bg, padding: "1px 7px", borderRadius: 4, fontWeight: 700 }}
                    >
                      Aa
                    </span>
                    {c.label}
                  </span>
                </td>
                <td>{ratio.toFixed(2)}:1</td>
                <td style={{ color: pass ? "var(--teal)" : "var(--coral)", fontWeight: 700 }}>
                  {pass ? "Pass" : "Fail"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
