import { writeFileSync } from "node:fs";
import { join } from "node:path";

const variants = [
  {
    id: "stage",
    letter: "A",
    name: "Stage",
    file: "variant-a-stage.html",
    note: "Device-first layout with a thin bottom control strip.",
  },
  {
    id: "studio",
    letter: "B",
    name: "Studio",
    file: "variant-b-studio.html",
    note: "60/40 production layout with full right-side controls.",
  },
  {
    id: "immersive",
    letter: "C",
    name: "Immersive",
    file: "variant-c-immersive.html",
    note: "Oversized device preview with a hover-revealed control rail.",
  },
];

const css = String.raw`
:root {
  --bg-base: #08080c;
  --glow-color: rgba(255, 138, 46, 0.22);
  --accent: #ff9a3d;
  --accent-soft: rgba(255, 154, 61, 0.22);
  --text-primary: rgba(255, 255, 255, 0.95);
  --text-secondary: rgba(255, 255, 255, 0.58);
  --text-muted: rgba(255, 255, 255, 0.36);
  color-scheme: dark;
}

* {
  box-sizing: border-box;
}

html,
body {
  width: 100%;
  min-height: 100%;
  margin: 0;
}

body {
  overflow-x: hidden;
  background: var(--bg-base);
  color: var(--text-primary);
  font-family: Inter, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif;
}

button,
input,
select {
  font: inherit;
}

button {
  color: inherit;
}

#aurora-bg {
  position: fixed;
  inset: 0;
  z-index: -2;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  background: #08080c;
}

.grain {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.18;
  background-image:
    radial-gradient(circle at 18% 22%, rgba(255,255,255,0.13) 0 1px, transparent 1px),
    radial-gradient(circle at 80% 72%, rgba(255,255,255,0.08) 0 1px, transparent 1px);
  background-size: 88px 88px, 132px 132px;
  mix-blend-mode: soft-light;
}

.app {
  min-height: 100vh;
  padding: 28px clamp(18px, 3vw, 48px) 28px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 48px;
}

.brand {
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.brand h1 {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", Inter, sans-serif;
  font-size: clamp(27px, 4vw, 48px);
  font-weight: 250;
  letter-spacing: -0.02em;
}

.variant-kicker,
.mono,
.control-label,
.meta-value,
.resolution-hover,
.attribution {
  font-family: "JetBrains Mono", "SF Mono", ui-monospace, Menlo, monospace;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.variant-kicker {
  color: var(--text-muted);
  font-size: 11px;
}

.top-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.glass {
  backdrop-filter: blur(20px) saturate(200%);
  -webkit-backdrop-filter: blur(20px) saturate(200%);
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 28px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.20),
    0 0 0 1px rgba(255, 255, 255, 0.04),
    0 0 60px var(--glow-color, rgba(120, 100, 255, 0.15));
  transition:
    box-shadow 300ms cubic-bezier(0.32, 0.72, 0, 1),
    border-color 300ms cubic-bezier(0.32, 0.72, 0, 1),
    transform 300ms cubic-bezier(0.32, 0.72, 0, 1);
}

.glass:hover {
  border-color: rgba(255, 255, 255, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.30),
    0 0 0 1px rgba(255, 255, 255, 0.08),
    0 0 80px var(--glow-color, rgba(120, 100, 255, 0.28));
}

.glass-pressed:active {
  transform: scale(0.98);
}

.shell {
  position: relative;
  display: grid;
  gap: 28px;
  min-height: calc(100vh - 124px);
}

.main-stage {
  position: relative;
  display: grid;
  place-items: center;
  min-width: 0;
}

.mockup-wrap {
  position: relative;
  display: grid;
  place-items: center;
  perspective: 1400px;
  width: min(100%, 860px);
  min-height: 520px;
}

.device-mockup {
  --mockup-w: 340px;
  --mockup-h: 735px;
  position: relative;
  width: var(--mockup-w);
  height: var(--mockup-h);
  transform-style: preserve-3d;
  transition: width 420ms cubic-bezier(0.32, 0.72, 0, 1), height 420ms cubic-bezier(0.32, 0.72, 0, 1), transform 180ms ease-out;
  will-change: transform;
}

.device-mockup.phone {
  --mockup-w: min(38vw, 360px);
  --mockup-h: min(78vh, 780px);
  min-width: 245px;
  min-height: 530px;
}

.device-mockup.mac {
  --mockup-w: min(72vw, 860px);
  --mockup-h: min(48vw, 520px);
  min-width: 520px;
  min-height: 330px;
}

.device-frame {
  position: absolute;
  inset: 0;
  padding: 12px;
  border-radius: 46px;
  background:
    linear-gradient(145deg, rgba(255,255,255,0.20), rgba(255,255,255,0.02) 32%, rgba(255,255,255,0.16)),
    rgba(8, 8, 12, 0.60);
  border: 1px solid rgba(255,255,255,0.18);
  box-shadow:
    0 48px 100px rgba(0,0,0,0.46),
    0 0 120px var(--glow-color);
}

.mac .device-frame {
  padding: 11px;
  border-radius: 30px;
}

.phone .device-frame::before {
  content: "";
  position: absolute;
  z-index: 3;
  top: 16px;
  left: 50%;
  width: 34%;
  height: 28px;
  transform: translateX(-50%);
  border-radius: 99px;
  background: rgba(5, 5, 8, 0.78);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.12);
}

.mac .device-frame::after {
  content: "";
  position: absolute;
  left: 18%;
  right: 18%;
  bottom: -28px;
  height: 28px;
  border-radius: 0 0 28px 28px;
  background: linear-gradient(90deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03), rgba(255,255,255,0.14));
  border: 1px solid rgba(255,255,255,0.10);
  border-top: 0;
}

.screen {
  position: absolute;
  inset: 13px;
  overflow: hidden;
  border-radius: 36px;
  background: rgba(8, 8, 12, 0.32);
}

.mac .screen {
  inset: 12px;
  border-radius: 21px;
}

#previewCanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.overlay-text {
  position: absolute;
  z-index: 2;
  display: grid;
  gap: 6px;
  padding: 22px;
  color: var(--accent);
  text-shadow: 0 1px 18px rgba(0,0,0,0.8);
  font-family: "JetBrains Mono", "SF Mono", ui-monospace, Menlo, monospace;
  font-size: clamp(9px, 1.2vw, 13px);
  letter-spacing: 0.12em;
  line-height: 1.45;
  text-transform: uppercase;
  pointer-events: none;
}

.phone .overlay-text {
  left: 0;
  right: 0;
  justify-items: center;
  text-align: center;
}

.pos-phone-top { top: 42px; }
.pos-phone-middle { top: 50%; transform: translateY(-50%); }
.pos-phone-bottom { bottom: 18px; }
.pos-top-left { top: 0; left: 0; text-align: left; }
.pos-top-right { top: 0; right: 0; text-align: right; justify-items: end; }
.pos-bottom-left { bottom: 0; left: 0; text-align: left; }
.pos-bottom-right { bottom: 0; right: 0; text-align: right; justify-items: end; }

.meta-strip {
  position: absolute;
  left: 50%;
  top: 10px;
  z-index: 4;
  display: flex;
  gap: 14px;
  align-items: center;
  width: min(92vw, 650px);
  padding: 12px 16px;
  transform: translateX(-50%);
}

.meta-item {
  min-width: 0;
  flex: 1;
}

.meta-label {
  display: block;
  color: var(--text-muted);
  font-size: 9px;
}

.meta-value {
  display: block;
  overflow: hidden;
  color: rgba(255,255,255,0.84);
  font-size: 10px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.customizer {
  position: relative;
  z-index: 5;
  align-self: center;
  width: 380px;
  max-width: 100%;
  padding: 18px;
}

.customizer-inner {
  display: grid;
  gap: 16px;
}

.control-group {
  display: grid;
  gap: 10px;
}

.control-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.control-label {
  color: var(--text-muted);
  font-size: 10px;
}

.location-shell {
  position: relative;
}

.search-input,
.glass-select {
  width: 100%;
  border: 1px solid rgba(255,255,255,0.12);
  outline: 0;
  color: rgba(255,255,255,0.92);
  background: rgba(255,255,255,0.04);
  border-radius: 18px;
}

.search-input {
  height: 46px;
  padding: 0 15px;
}

.search-input:focus,
.glass-select:focus,
button:focus-visible {
  border-color: rgba(255,255,255,0.38);
  box-shadow: 0 0 0 3px var(--accent-soft);
  outline: none;
}

.results {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  z-index: 20;
  display: none;
  max-height: 240px;
  overflow: auto;
  padding: 8px;
}

.results.open {
  display: grid;
  gap: 6px;
}

.result-btn,
.chip,
.filter-tile,
.position-btn,
.toggle,
.tab,
.icon-button {
  border: 1px solid rgba(255,255,255,0.10);
  color: rgba(255,255,255,0.84);
  background: rgba(255,255,255,0.035);
  cursor: pointer;
}

.result-btn {
  display: grid;
  gap: 4px;
  width: 100%;
  padding: 10px 12px;
  border-radius: 14px;
  text-align: left;
}

.result-btn small {
  color: var(--text-muted);
}

.curated {
  display: flex;
  gap: 7px;
  overflow-x: auto;
  padding-bottom: 2px;
}

.chip {
  flex: 0 0 auto;
  padding: 7px 10px;
  border-radius: 99px;
  color: rgba(255,255,255,0.70);
  font-size: 12px;
}

.filter-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(48px, 1fr));
  gap: 9px;
}

.filter-tile {
  position: relative;
  display: grid;
  min-height: 72px;
  place-items: center;
  gap: 6px;
  padding: 8px 6px;
  overflow: hidden;
  border-radius: 18px;
}

.filter-tile::before {
  content: "";
  position: absolute;
  inset: -1px;
  z-index: -1;
  border-radius: inherit;
  opacity: 0;
  background: conic-gradient(from 0deg, transparent, var(--accent), rgba(255,255,255,0.86), var(--accent), transparent);
}

.filter-tile.selected::before {
  opacity: 1;
  animation: spin 2s linear infinite;
}

.filter-thumb {
  width: 35px;
  height: 24px;
  border-radius: 9px;
  background:
    repeating-linear-gradient(135deg, rgba(255,255,255,0.42) 0 1px, transparent 1px 7px),
    linear-gradient(135deg, var(--accent), rgba(255,255,255,0.05));
}

.filter-tile[data-filter="satellite"] .filter-thumb {
  background:
    radial-gradient(circle at 25% 35%, rgba(60,130,80,0.9), transparent 34%),
    radial-gradient(circle at 75% 65%, rgba(88,72,55,0.86), transparent 38%),
    linear-gradient(135deg, #23331f, #6d5a3d);
}

.filter-tile[data-filter="hillshade"] .filter-thumb {
  background:
    linear-gradient(135deg, rgba(255,255,255,0.70), transparent 28%),
    repeating-linear-gradient(160deg, rgba(0,0,0,0.28) 0 2px, transparent 2px 8px),
    linear-gradient(135deg, var(--accent), #12121a);
}

.filter-tile[data-filter="vintage"] .filter-thumb {
  background:
    repeating-radial-gradient(circle at 40% 55%, rgba(92,49,14,0.55) 0 1px, transparent 1px 7px),
    linear-gradient(135deg, #d5a86d, #533017);
}

.filter-tile[data-filter="watercolor"] .filter-thumb {
  background:
    radial-gradient(circle at 25% 35%, rgba(161,235,229,0.8), transparent 42%),
    radial-gradient(circle at 70% 65%, rgba(255,178,209,0.62), transparent 44%),
    linear-gradient(135deg, #f8e8da, #79b8c0);
}

.filter-tile span {
  color: rgba(255,255,255,0.62);
  font-size: 9px;
  letter-spacing: 0.06em;
}

.palette-row {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 9px;
  border-radius: 22px;
}

.palette-dot {
  position: relative;
  width: 24px;
  height: 24px;
  border: 1px solid rgba(255,255,255,0.18);
  border-radius: 999px;
  cursor: pointer;
  transition: transform 300ms cubic-bezier(0.32, 0.72, 0, 1), box-shadow 300ms cubic-bezier(0.32, 0.72, 0, 1);
}

.palette-dot.selected {
  transform: scale(1.2);
  box-shadow: 0 0 0 7px var(--accent-soft), 0 0 34px var(--glow-color);
}

.palette-dot[disabled] {
  cursor: not-allowed;
  filter: grayscale(1);
  opacity: 0.32;
}

.device-row {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 10px;
  align-items: center;
}

.tabs {
  display: flex;
  gap: 7px;
}

.tab,
.icon-button {
  display: grid;
  place-items: center;
  min-width: 43px;
  height: 43px;
  border-radius: 16px;
}

.tab.selected,
.toggle.selected,
.position-btn.selected,
.chip.selected {
  border-color: rgba(255,255,255,0.30);
  background: rgba(255,255,255,0.10);
  box-shadow: 0 0 32px var(--glow-color);
}

.phone-icon,
.mac-icon {
  display: block;
  border: 1.5px solid rgba(255,255,255,0.82);
}

.phone-icon {
  width: 15px;
  height: 26px;
  border-radius: 5px;
}

.mac-icon {
  width: 27px;
  height: 18px;
  border-radius: 3px;
  box-shadow: 0 6px 0 -3px rgba(255,255,255,0.82);
}

.glass-select {
  height: 43px;
  padding: 0 12px;
}

.toggle-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.toggle {
  min-height: 38px;
  border-radius: 15px;
  font-size: 11px;
}

.position-grid {
  display: grid;
  gap: 8px;
}

.position-grid.phone {
  grid-template-columns: repeat(3, 1fr);
}

.position-grid.mac {
  grid-template-columns: repeat(2, 1fr);
}

.position-btn {
  min-height: 34px;
  border-radius: 14px;
  font-size: 10px;
}

.download {
  position: relative;
  display: grid;
  min-height: 58px;
  place-items: center;
  width: 100%;
  margin-top: 4px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.16);
  border-radius: 22px;
  color: rgba(255,255,255,0.96);
  background:
    linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03)),
    var(--accent-soft);
  cursor: pointer;
  box-shadow: 0 0 52px var(--glow-color);
}

.download .resolution-hover {
  position: absolute;
  opacity: 0;
  transform: translateY(8px);
  color: rgba(255,255,255,0.74);
  font-size: 10px;
  transition: opacity 180ms ease, transform 180ms ease;
}

.download .download-label {
  transition: opacity 180ms ease, transform 180ms ease;
}

.download:hover .download-label {
  opacity: 0;
  transform: translateY(-8px);
}

.download:hover .resolution-hover {
  opacity: 1;
  transform: translateY(0);
}

.footer-strip {
  position: fixed;
  left: 50%;
  bottom: 18px;
  z-index: 6;
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  width: min(calc(100vw - 36px), 440px);
  padding: 9px 14px;
  transform: translateX(-50%);
  color: var(--text-muted);
  font-size: 10px;
}

.attribution {
  font-size: 9px;
}

.stage .shell {
  grid-template-rows: 1fr auto;
}

.stage .topbar {
  opacity: 0.92;
}

.stage .brand h1 {
  font-weight: 240;
}

.stage .main-stage {
  min-height: calc(100vh - 286px);
}

.stage .mockup-wrap {
  width: min(100%, 980px);
  min-height: 510px;
}

.stage .device-mockup.phone {
  --mockup-w: min(27vw, 300px);
  --mockup-h: min(58vh, 630px);
  min-width: 225px;
  min-height: 490px;
}

.stage .device-frame {
  border-color: rgba(255,255,255,0.13);
  box-shadow:
    0 42px 88px rgba(0,0,0,0.50),
    0 0 64px rgba(170,182,255,0.14);
}

.stage .overlay-text {
  color: rgba(230,236,255,0.82);
  text-shadow: 0 1px 16px rgba(0,0,0,0.72);
}

.stage .meta-strip {
  width: min(82vw, 560px);
  padding: 10px 14px;
  background: rgba(255,255,255,0.025);
  border-color: rgba(255,255,255,0.095);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.14),
    0 0 38px rgba(170,182,255,0.10);
}

.stage .meta-label {
  font-size: 8px;
}

.stage .meta-value {
  color: rgba(255,255,255,0.72);
  font-size: 9px;
}

.stage .customizer {
  position: sticky;
  bottom: 24px;
  width: min(1150px, calc(100vw - 44px));
  margin: 0 auto 76px;
  padding: 14px 16px;
  border-radius: 24px;
  background: rgba(255,255,255,0.022);
  border-color: rgba(255,255,255,0.095);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.15),
    0 0 44px rgba(170,182,255,0.11);
}

.stage .customizer-inner {
  grid-template-columns: 1.36fr 0.86fr 1.2fr 1.22fr 0.98fr 0.82fr;
  gap: 12px;
  align-items: start;
}

.stage .control-group {
  min-width: 0;
  gap: 8px;
}

.stage .control-label {
  color: rgba(255,255,255,0.28);
  font-size: 9px;
}

.stage .search-input {
  height: 40px;
  padding: 0 12px;
  color: rgba(255,255,255,0.82);
  background: rgba(255,255,255,0.024);
  border-color: rgba(255,255,255,0.10);
  border-radius: 16px;
}

.stage .curated {
  gap: 5px;
}

.stage .chip {
  padding: 6px 8px;
  color: rgba(255,255,255,0.52);
  background: rgba(255,255,255,0.018);
  border-color: rgba(255,255,255,0.08);
  font-size: 11px;
}

.stage .filter-grid {
  grid-template-columns: repeat(5, minmax(40px, 1fr));
  gap: 7px;
}

.stage .filter-tile {
  min-height: 56px;
  padding: 6px 4px;
  border-radius: 15px;
  background: rgba(255,255,255,0.018);
  border-color: rgba(255,255,255,0.085);
}

.stage .filter-tile.selected {
  border-color: rgba(255,255,255,0.22);
  background: rgba(255,255,255,0.055);
  box-shadow: 0 0 24px rgba(170,182,255,0.14);
}

.stage .filter-tile.selected::before {
  animation: none;
  opacity: 0;
}

.stage .filter-thumb {
  width: 29px;
  height: 19px;
  opacity: 0.72;
}

.stage .filter-tile span {
  color: rgba(255,255,255,0.48);
  font-size: 8px;
}

.stage .palette-row {
  gap: 7px;
  padding: 8px;
  background: rgba(255,255,255,0.018);
  border-color: rgba(255,255,255,0.08);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.10);
}

.stage .palette-dot {
  width: 20px;
  height: 20px;
  opacity: 0.78;
}

.stage .palette-dot.selected {
  transform: scale(1.08);
  box-shadow: 0 0 0 3px rgba(255,255,255,0.07), 0 0 16px rgba(170,182,255,0.12);
}

.stage .device-row {
  grid-template-columns: 86px minmax(0, 1fr);
  gap: 8px;
}

.stage .tab {
  min-width: 38px;
  height: 38px;
  background: rgba(255,255,255,0.018);
  border-color: rgba(255,255,255,0.08);
}

.stage .glass-select {
  height: 38px;
  font-size: 12px;
  background: rgba(255,255,255,0.022);
  border-color: rgba(255,255,255,0.09);
  color: rgba(255,255,255,0.74);
}

.stage .toggle-row,
.stage .position-grid {
  gap: 6px;
}

.stage .toggle,
.stage .position-btn {
  min-height: 33px;
  color: rgba(255,255,255,0.62);
  background: rgba(255,255,255,0.018);
  border-color: rgba(255,255,255,0.08);
  font-size: 10px;
}

.stage .download {
  min-height: 50px;
  border-color: rgba(255,255,255,0.12);
  background:
    linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.025)),
    rgba(255,255,255,0.035);
  box-shadow: 0 0 34px rgba(170,182,255,0.14);
}

.stage .footer-strip {
  background: rgba(255,255,255,0.022);
  border-color: rgba(255,255,255,0.08);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.10);
}

.studio .shell {
  grid-template-columns: minmax(0, 1fr) 380px;
  align-items: center;
  padding: 24px 0 62px;
}

.studio .meta-strip {
  top: -46px;
}

.studio .customizer {
  position: sticky;
  top: 28px;
}

.immersive .shell {
  display: block;
  min-height: calc(100vh - 82px);
}

.immersive .main-stage {
  min-height: calc(100vh - 88px);
}

.immersive .mockup-wrap {
  width: 100%;
  min-height: calc(100vh - 110px);
}

.immersive .device-mockup.phone {
  --mockup-w: min(46vw, 440px);
  --mockup-h: min(84vh, 880px);
}

.immersive .device-mockup.mac {
  --mockup-w: min(82vw, 1080px);
  --mockup-h: min(50vw, 610px);
}

.immersive .customizer {
  position: fixed;
  top: 90px;
  right: 24px;
  max-height: calc(100vh - 134px);
  overflow: auto;
  transform: translateX(calc(100% - 68px));
}

.immersive .customizer::before {
  content: "TOOLS";
  position: absolute;
  left: 18px;
  top: 50%;
  writing-mode: vertical-rl;
  transform: translateY(-50%);
  color: rgba(255,255,255,0.42);
  font-family: "JetBrains Mono", "SF Mono", ui-monospace, Menlo, monospace;
  font-size: 10px;
  letter-spacing: 0.14em;
}

.immersive .customizer:hover,
.immersive .customizer:focus-within {
  transform: translateX(0);
}

.immersive .customizer-inner {
  margin-left: 50px;
}

@keyframes spin {
  to { transform: rotate(1turn); }
}

@media (max-width: 980px) {
  .app {
    padding: 18px 14px 110px;
  }

  .topbar {
    align-items: flex-start;
  }

  .brand .variant-kicker {
    display: none;
  }

  .shell,
  .studio .shell,
  .stage .shell {
    display: grid;
    grid-template-columns: 1fr;
    padding-bottom: 0;
  }

  .mockup-wrap,
  .stage .mockup-wrap,
  .immersive .mockup-wrap {
    min-height: 580px;
  }

  .device-mockup.phone,
  .stage .device-mockup.phone,
  .immersive .device-mockup.phone {
    --mockup-w: min(72vw, 315px);
    --mockup-h: min(74vh, 682px);
  }

  .device-mockup.mac,
  .immersive .device-mockup.mac {
    --mockup-w: min(94vw, 660px);
    --mockup-h: min(59vw, 420px);
    min-width: 300px;
    min-height: 210px;
  }

  .customizer,
  .stage .customizer,
  .studio .customizer,
  .immersive .customizer {
    position: relative;
    top: auto;
    right: auto;
    bottom: auto;
    width: 100%;
    max-height: none;
    margin: 0;
    overflow: visible;
    transform: none;
  }

  .meta-strip {
    display: none;
  }

  .immersive .customizer::before {
    content: none;
  }

  .immersive .customizer-inner {
    margin-left: 0;
  }

  .stage .customizer-inner {
    grid-template-columns: 1fr;
  }

  .footer-strip {
    position: relative;
    left: auto;
    bottom: auto;
    width: 100%;
    margin: 16px auto 0;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.001ms !important;
  }
}
`;

const js = String.raw`
(function () {
  var palettes = [
    { id: "desert", name: "Desert Orange", accent: "#ff9a3d", glow: "rgba(255,138,46,.30)", colors: ["#ffb256", "#c2411f", "#ef6d2f", "#4b2116", "#08080c"], text: "#ffb256" },
    { id: "forest", name: "Forest Green", accent: "#38d98a", glow: "rgba(56,217,138,.28)", colors: ["#19d488", "#0f4d3b", "#073b3f", "#6f8f3b", "#08080c"], text: "#8df7b5" },
    { id: "midnight", name: "Midnight Black", accent: "#aab6ff", glow: "rgba(170,182,255,.26)", colors: ["#1c2b72", "#40256b", "#08080c", "#263040", "#d9e2ff"], text: "#dde3ff" },
    { id: "blueprint", name: "Blueprint Blue", accent: "#38a7ff", glow: "rgba(56,167,255,.30)", colors: ["#148dff", "#0a1d52", "#3ee6ff", "#063b49", "#08080c"], text: "#72d8ff" },
    { id: "ocean", name: "Ocean Teal", accent: "#40f0dc", glow: "rgba(64,240,220,.28)", colors: ["#25d8c8", "#064e55", "#70ffee", "#081f3f", "#08080c"], text: "#8af8ec" },
    { id: "snow", name: "Snow White", accent: "#f3eaff", glow: "rgba(243,234,255,.20)", colors: ["#dcd5ff", "#ffd6ea", "#d8f4ff", "#f7fbff", "#08080c"], text: "#f7fbff" },
    { id: "blood", name: "Blood Red", accent: "#ff4659", glow: "rgba(255,70,89,.30)", colors: ["#d80d2f", "#4a0817", "#642111", "#08080c", "#ff7a22"], text: "#ff6a77" },
    { id: "sand", name: "Sand", accent: "#dcb77b", glow: "rgba(220,183,123,.24)", colors: ["#e6c891", "#c98987", "#9a641d", "#08080c", "#f3d8a8"], text: "#f0d09a" }
  ];

  var filters = [
    { id: "topographic", name: "Topo", compatible: ["desert","forest","midnight","blueprint","ocean","snow","blood","sand"] },
    { id: "satellite", name: "Aerial", compatible: ["desert"] },
    { id: "hillshade", name: "3D", compatible: ["desert","forest","midnight","blueprint","ocean","snow","blood","sand"] },
    { id: "vintage", name: "Vintage", compatible: ["desert","midnight","blood","sand"] },
    { id: "watercolor", name: "Water", compatible: ["forest","ocean","snow","sand"] }
  ];

  var devices = {
    phone: [
      { id: "iphone-16-pro-max", name: "iPhone 16 Pro Max", w: 1320, h: 2868 },
      { id: "iphone-16-pro", name: "iPhone 16 Pro", w: 1206, h: 2622 },
      { id: "iphone-16", name: "iPhone 16", w: 1179, h: 2556 },
      { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max", w: 1290, h: 2796 },
      { id: "iphone-14", name: "iPhone 14 / 13", w: 1170, h: 2532 }
    ],
    mac: [
      { id: "xdr", name: "Pro Display XDR", w: 6016, h: 3384 },
      { id: "studio-display", name: "5K Studio Display", w: 5120, h: 2880 },
      { id: "mbp-16", name: "MacBook Pro 16", w: 3456, h: 2234 },
      { id: "mbp-14", name: "MacBook Pro 14", w: 3024, h: 1964 },
      { id: "mba-15", name: "MacBook Air 15", w: 2880, h: 1864 },
      { id: "mba-13", name: "MacBook Air 13", w: 2560, h: 1664 }
    ]
  };

  var locations = [
    { city: "Mumbai Marine Drive", region: "Maharashtra, India", coords: "18°56'N 72°49'E" },
    { city: "Faridabad", region: "Haryana, India", coords: "28°24'N 77°19'E" },
    { city: "Tokyo", region: "Japan", coords: "35°41'N 139°39'E" },
    { city: "Yosemite Valley", region: "California, USA", coords: "37°45'N 119°36'W" },
    { city: "New York City", region: "New York, USA", coords: "40°43'N 74°00'W" },
    { city: "Paris", region: "France", coords: "48°51'N 2°21'E" },
    { city: "Cape Town", region: "South Africa", coords: "33°55'S 18°25'E" },
    { city: "Reykjavik", region: "Iceland", coords: "64°09'N 21°57'W" },
    { city: "Dubai", region: "United Arab Emirates", coords: "25°12'N 55°16'E" },
    { city: "Sydney", region: "Australia", coords: "33°52'S 151°13'E" },
    { city: "Machu Picchu", region: "Peru", coords: "13°10'S 72°33'W" },
    { city: "Banff", region: "Alberta, Canada", coords: "51°11'N 115°34'W" }
  ];

  var state = {
    location: locations[0],
    filter: "topographic",
    palette: "desert",
    deviceClass: "phone",
    deviceId: "iphone-15-pro-max",
    text: { city: true, region: true, coords: true, phonePos: "bottom", macPos: "bottom-right" },
    busy: false
  };

  if (document.querySelector(".app.stage")) {
    state.palette = "midnight";
  }

  var canvas = document.getElementById("previewCanvas");
  var ctx = canvas.getContext("2d");
  var searchTimer = 0;

  function $(selector) {
    return document.querySelector(selector);
  }

  function all(selector) {
    return Array.prototype.slice.call(document.querySelectorAll(selector));
  }

  function selectedPalette() {
    return palettes.find(function (item) { return item.id === state.palette; }) || palettes[0];
  }

  function selectedFilter() {
    return filters.find(function (item) { return item.id === state.filter; }) || filters[0];
  }

  function currentDevice() {
    return devices[state.deviceClass].find(function (item) { return item.id === state.deviceId; }) || devices[state.deviceClass][0];
  }

  function supportsPalette(filterId, paletteId) {
    var filter = filters.find(function (item) { return item.id === filterId; });
    return filter ? filter.compatible.indexOf(paletteId) !== -1 : true;
  }

  function setPalette(paletteId) {
    if (!supportsPalette(state.filter, paletteId)) return;
    state.palette = paletteId;
    render();
    setAuroraTarget(selectedPalette().colors);
  }

  function setFilter(filterId) {
    state.filter = filterId;
    if (!supportsPalette(filterId, state.palette)) {
      state.palette = selectedFilter().compatible[0];
      setAuroraTarget(selectedPalette().colors);
    }
    render();
  }

  function setDeviceClass(deviceClass) {
    state.deviceClass = deviceClass;
    state.deviceId = devices[deviceClass][0].id;
    render();
  }

  function setDevice(deviceId) {
    state.deviceId = deviceId;
    render();
  }

  function colorToRgb(hex) {
    var clean = hex.replace("#", "");
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }

  function hexToRgba(hex, alpha) {
    var rgb = colorToRgb(hex);
    return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + alpha + ")";
  }

  function drawWallpaper(targetCtx, width, height, includeOverlay) {
    if (includeOverlay === undefined) includeOverlay = true;
    var palette = selectedPalette();
    var colors = palette.colors;
    var grad = targetCtx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.45, colors[1]);
    grad.addColorStop(1, colors[4]);
    targetCtx.fillStyle = grad;
    targetCtx.fillRect(0, 0, width, height);

    if (state.filter === "satellite") drawSatellite(targetCtx, width, height);
    if (state.filter === "hillshade") drawHillshade(targetCtx, width, height);
    if (state.filter === "vintage") drawVintage(targetCtx, width, height);
    if (state.filter === "watercolor") drawWatercolor(targetCtx, width, height);
    if (state.filter === "topographic") drawTopo(targetCtx, width, height);

    if (includeOverlay) drawOverlay(targetCtx, width, height);
  }

  function drawTopo(targetCtx, width, height) {
    var palette = selectedPalette();
    targetCtx.save();
    targetCtx.globalAlpha = 0.55;
    targetCtx.lineWidth = Math.max(1, width / 900);
    targetCtx.strokeStyle = palette.text;
    for (var i = -8; i < 24; i++) {
      targetCtx.beginPath();
      for (var x = -40; x <= width + 40; x += 18) {
        var y = height * 0.52 + Math.sin(x * 0.011 + i * 0.7) * height * 0.045 + i * height * 0.035;
        if (x === -40) targetCtx.moveTo(x, y);
        else targetCtx.lineTo(x, y);
      }
      targetCtx.stroke();
    }
    targetCtx.globalAlpha = 0.24;
    for (var r = 0; r < 9; r++) {
      targetCtx.beginPath();
      targetCtx.ellipse(width * 0.35, height * 0.42, width * (0.08 + r * 0.034), height * (0.05 + r * 0.02), 0.32, 0, Math.PI * 2);
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  function drawSatellite(targetCtx, width, height) {
    targetCtx.save();
    targetCtx.globalCompositeOperation = "screen";
    for (var i = 0; i < 24; i++) {
      var x = pseudo(i, 2) * width;
      var y = pseudo(i, 7) * height;
      var radius = (0.08 + pseudo(i, 4) * 0.16) * Math.min(width, height);
      var grad = targetCtx.createRadialGradient(x, y, radius * 0.05, x, y, radius);
      grad.addColorStop(0, "rgba(82,142,84,.58)");
      grad.addColorStop(0.55, "rgba(121,101,68,.25)");
      grad.addColorStop(1, "rgba(17,24,18,0)");
      targetCtx.fillStyle = grad;
      targetCtx.beginPath();
      targetCtx.arc(x, y, radius, 0, Math.PI * 2);
      targetCtx.fill();
    }
    targetCtx.restore();
  }

  function drawHillshade(targetCtx, width, height) {
    targetCtx.save();
    targetCtx.globalAlpha = 0.46;
    for (var i = 0; i < 34; i++) {
      var grad = targetCtx.createLinearGradient(0, i * height / 34, width, (i + 5) * height / 34);
      grad.addColorStop(0, "rgba(255,255,255,.26)");
      grad.addColorStop(0.42, "rgba(0,0,0,.34)");
      grad.addColorStop(1, "rgba(255,255,255,.08)");
      targetCtx.fillStyle = grad;
      targetCtx.beginPath();
      for (var x = -60; x <= width + 60; x += 24) {
        var y = height * 0.18 + i * height * 0.035 + Math.sin(x * 0.014 + i) * height * 0.035;
        if (x === -60) targetCtx.moveTo(x, y);
        else targetCtx.lineTo(x, y);
      }
      targetCtx.lineTo(width + 60, height);
      targetCtx.lineTo(-60, height);
      targetCtx.closePath();
      targetCtx.fill();
    }
    targetCtx.restore();
    drawTopo(targetCtx, width, height);
  }

  function drawVintage(targetCtx, width, height) {
    targetCtx.save();
    targetCtx.globalCompositeOperation = "multiply";
    targetCtx.fillStyle = "rgba(98, 52, 20, .28)";
    targetCtx.fillRect(0, 0, width, height);
    targetCtx.globalAlpha = 0.28;
    targetCtx.strokeStyle = "#3b1d10";
    targetCtx.lineWidth = Math.max(1, width / 700);
    for (var i = 0; i < 42; i++) {
      targetCtx.beginPath();
      targetCtx.arc(width * pseudo(i, 1), height * pseudo(i, 3), Math.min(width, height) * (0.04 + pseudo(i, 9) * 0.12), 0, Math.PI * 2);
      targetCtx.stroke();
    }
    targetCtx.restore();
    drawTopo(targetCtx, width, height);
  }

  function drawWatercolor(targetCtx, width, height) {
    targetCtx.save();
    targetCtx.globalCompositeOperation = "screen";
    for (var i = 0; i < 18; i++) {
      var x = pseudo(i, 5) * width;
      var y = pseudo(i, 6) * height;
      var r = (0.08 + pseudo(i, 2) * 0.20) * Math.min(width, height);
      var grad = targetCtx.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, hexToRgba(selectedPalette().accent, 0.35));
      grad.addColorStop(0.55, "rgba(255,255,255,.12)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      targetCtx.fillStyle = grad;
      targetCtx.beginPath();
      targetCtx.arc(x, y, r, 0, Math.PI * 2);
      targetCtx.fill();
    }
    targetCtx.restore();
    drawTopo(targetCtx, width, height);
  }

  function drawOverlay(targetCtx, width, height) {
    var lines = overlayLines();
    if (!lines.length) return;
    var palette = selectedPalette();
    var isPhone = state.deviceClass === "phone";
    var margin = Math.round(Math.min(width, height) * 0.055);
    var fontSize = Math.max(22, Math.round(Math.min(width, height) * 0.018));
    var lineHeight = Math.round(fontSize * 1.45);
    var totalHeight = lineHeight * lines.length;
    var x = width / 2;
    var y = height - margin - totalHeight;
    var align = "center";

    if (isPhone && state.text.phonePos === "top") y = margin * 1.4;
    if (isPhone && state.text.phonePos === "middle") y = height / 2 - totalHeight / 2;
    if (!isPhone) {
      var pos = state.text.macPos;
      align = pos.indexOf("right") > -1 ? "right" : "left";
      x = pos.indexOf("right") > -1 ? width - margin : margin;
      y = pos.indexOf("bottom") > -1 ? height - margin - totalHeight : margin;
    }

    targetCtx.save();
    targetCtx.font = "600 " + fontSize + "px monospace";
    targetCtx.textAlign = align;
    targetCtx.textBaseline = "top";
    targetCtx.fillStyle = palette.text;
    targetCtx.shadowColor = "rgba(0,0,0,.72)";
    targetCtx.shadowBlur = fontSize;
    lines.forEach(function (line, index) {
      targetCtx.fillText(line.toUpperCase(), x, y + index * lineHeight);
    });
    targetCtx.restore();
  }

  function pseudo(a, b) {
    var value = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return value - Math.floor(value);
  }

  function overlayLines() {
    var lines = [];
    if (state.text.city) lines.push(state.location.city);
    if (state.text.region) lines.push(state.location.region);
    if (state.text.coords) lines.push(state.location.coords);
    return lines;
  }

  function drawPreview() {
    var box = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = Math.max(1, Math.floor(box.width * dpr));
    var height = Math.max(1, Math.floor(box.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    drawWallpaper(ctx, width, height, false);
  }

  function render() {
    var palette = selectedPalette();
    var device = currentDevice();
    document.documentElement.style.setProperty("--accent", palette.accent);
    document.documentElement.style.setProperty("--accent-soft", hexToRgba(palette.accent, 0.22));
    document.documentElement.style.setProperty("--glow-color", palette.glow);

    $("#locationInput").value = state.location.city;
    $("#deviceMockup").className = "device-mockup " + state.deviceClass;
    $("#deviceSelect").innerHTML = devices[state.deviceClass].map(function (deviceItem) {
      return "<option value=\"" + deviceItem.id + "\"" + (deviceItem.id === state.deviceId ? " selected" : "") + ">" + deviceItem.name + "</option>";
    }).join("");

    all("[data-device-class]").forEach(function (btn) {
      btn.classList.toggle("selected", btn.dataset.deviceClass === state.deviceClass);
    });

    all("[data-filter]").forEach(function (btn) {
      btn.classList.toggle("selected", btn.dataset.filter === state.filter);
    });

    all("[data-palette]").forEach(function (btn) {
      var ok = supportsPalette(state.filter, btn.dataset.palette);
      btn.disabled = !ok;
      btn.setAttribute("aria-disabled", ok ? "false" : "true");
      btn.classList.toggle("selected", btn.dataset.palette === state.palette);
    });

    all("[data-toggle]").forEach(function (btn) {
      btn.classList.toggle("selected", !!state.text[btn.dataset.toggle]);
      btn.setAttribute("aria-pressed", !!state.text[btn.dataset.toggle]);
    });

    all("[data-phone-pos]").forEach(function (btn) {
      btn.classList.toggle("selected", btn.dataset.phonePos === state.text.phonePos);
    });
    all("[data-mac-pos]").forEach(function (btn) {
      btn.classList.toggle("selected", btn.dataset.macPos === state.text.macPos);
    });

    $("#phonePositions").style.display = state.deviceClass === "phone" ? "grid" : "none";
    $("#macPositions").style.display = state.deviceClass === "mac" ? "grid" : "none";
    $("#resLabel").textContent = device.w + " x " + device.h;
    $("#resolutionHover").textContent = device.w + " x " + device.h + " PNG";
    $("#metaLocation").textContent = state.location.city;
    $("#metaFilter").textContent = selectedFilter().name + " / " + palette.name;
    $("#metaDevice").textContent = device.name + " / " + device.w + " x " + device.h;
    $("#downloadLabel").textContent = state.busy ? "Rendering" : "Download";

    var overlay = $("#overlayText");
    overlay.className = "overlay-text";
    if (state.deviceClass === "phone") overlay.classList.add("pos-phone-" + state.text.phonePos);
    else overlay.classList.add("pos-" + state.text.macPos);
    overlay.innerHTML = overlayLines().map(function (line) { return "<span>" + escapeHtml(line) + "</span>"; }).join("");
    drawPreview();
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[char];
    });
  }

  function renderSearchResults(query) {
    var results = $("#results");
    var normalized = query.trim().toLowerCase();
    if (!normalized) {
      results.classList.remove("open");
      results.innerHTML = "";
      return;
    }
    var matches = locations.filter(function (loc) {
      return (loc.city + " " + loc.region).toLowerCase().indexOf(normalized) > -1;
    }).slice(0, 6);
    if (!matches.length) matches = locations.slice(0, 4);
    results.innerHTML = matches.map(function (loc, index) {
      return "<button class=\"result-btn\" type=\"button\" data-result=\"" + index + "\"><strong>" + escapeHtml(loc.city) + "</strong><small>" + escapeHtml(loc.region) + " / " + escapeHtml(loc.coords) + "</small></button>";
    }).join("");
    all("[data-result]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.location = matches[Number(btn.dataset.result)];
        results.classList.remove("open");
        render();
      });
    });
    results.classList.add("open");
  }

  function initControls() {
    $("#locationInput").addEventListener("input", function (event) {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () { renderSearchResults(event.target.value); }, 200);
    });

    $("#locationInput").addEventListener("focus", function (event) {
      renderSearchResults(event.target.value);
    });

    document.addEventListener("click", function (event) {
      if (!event.target.closest(".location-shell")) $("#results").classList.remove("open");
    });

    all("[data-curated]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.location = locations.find(function (loc) { return loc.city === btn.dataset.curated; }) || locations[0];
        render();
      });
    });

    all("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () { setFilter(btn.dataset.filter); });
    });

    all("[data-palette]").forEach(function (btn) {
      btn.addEventListener("click", function () { setPalette(btn.dataset.palette); });
    });

    all("[data-device-class]").forEach(function (btn) {
      btn.addEventListener("click", function () { setDeviceClass(btn.dataset.deviceClass); });
    });

    $("#deviceSelect").addEventListener("change", function (event) {
      setDevice(event.target.value);
    });

    all("[data-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.text[btn.dataset.toggle] = !state.text[btn.dataset.toggle];
        render();
      });
    });

    all("[data-phone-pos]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.text.phonePos = btn.dataset.phonePos;
        render();
      });
    });

    all("[data-mac-pos]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.text.macPos = btn.dataset.macPos;
        render();
      });
    });

    $("#downloadButton").addEventListener("click", downloadWallpaper);
    window.addEventListener("resize", drawPreview);
    initMagneticHover();
    initMockupTilt();
  }

  function initMagneticHover() {
    all(".magnetic").forEach(function (button) {
      button.addEventListener("pointermove", function (event) {
        var rect = button.getBoundingClientRect();
        var x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
        var y = ((event.clientY - rect.top) / rect.height - 0.5) * 16;
        button.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)";
      });
      button.addEventListener("pointerleave", function () {
        button.style.transform = "";
      });
    });
  }

  function initMockupTilt() {
    var mockup = $("#deviceMockup");
    $(".mockup-wrap").addEventListener("pointermove", function (event) {
      var rect = mockup.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      mockup.style.transform = "rotateY(" + (x * 8).toFixed(2) + "deg) rotateX(" + (-y * 7).toFixed(2) + "deg)";
    });
    $(".mockup-wrap").addEventListener("pointerleave", function () {
      mockup.style.transform = "";
    });
  }

  function downloadWallpaper() {
    if (state.busy) return;
    state.busy = true;
    render();
    setTimeout(function () {
      var device = currentDevice();
      var out = document.createElement("canvas");
      out.width = device.w;
      out.height = device.h;
      var outCtx = out.getContext("2d");
      drawWallpaper(outCtx, device.w, device.h, true);
      out.toBlob(function (blob) {
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = "geomood-" + state.location.city.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + device.w + "x" + device.h + ".png";
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        out.width = 0;
        out.height = 0;
        state.busy = false;
        render();
      }, "image/png");
    }, 90);
  }

  var glState = null;

  function initAurora() {
    var bg = document.getElementById("aurora-bg");
    var gl = bg.getContext("webgl", { antialias: false, depth: false, stencil: false, premultipliedAlpha: false });
    if (!gl) return;
    var vert = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
    var frag = "precision highp float;varying vec2 v;uniform float t;uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;uniform vec3 c4;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}float n(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}float fbm(vec2 p){float a=.5;float s=0.;for(int i=0;i<5;i++){s+=a*n(p);p*=2.02;a*=.5;}return s;}void main(){vec2 uv=v;vec2 q=uv*2.-1.;q.x*=1.45;float tt=t*.035;float d=fbm(q*1.6+vec2(tt,-tt*.6));vec2 flow=vec2(fbm(q*2.1+d+tt),fbm(q*2.4-d-tt));float a=smoothstep(.0,1.,fbm(q*1.2+flow*.9));float b=smoothstep(.1,1.,fbm(q*2.2-flow*.55));float r=length(q);vec3 col=mix(c4,c0,a);col=mix(col,c1,b*.72);col=mix(col,c2,smoothstep(.22,.88,flow.x)*.58);col=mix(col,c3,smoothstep(.18,.92,flow.y)*.44);col*=1.-smoothstep(.35,1.15,r)*.62;col+=pow(max(0.,1.-r),3.)*.06;gl_FragColor=vec4(col,1.);}";
    var program = gl.createProgram();
    function shader(type, source) {
      var item = gl.createShader(type);
      gl.shaderSource(item, source);
      gl.compileShader(item);
      return item;
    }
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vert));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(program);
    gl.useProgram(program);
    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    glState = {
      canvas: bg,
      gl: gl,
      program: program,
      time: gl.getUniformLocation(program, "t"),
      colorLocs: [0,1,2,3,4].map(function (i) { return gl.getUniformLocation(program, "c" + i); }),
      current: palettes[0].colors.map(hexToUnit),
      from: palettes[0].colors.map(hexToUnit),
      target: palettes[0].colors.map(hexToUnit),
      started: performance.now(),
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    };
    resizeAurora();
    window.addEventListener("resize", resizeAurora);
    if (glState.reduced) renderAurora(0);
    else requestAnimationFrame(loopAurora);
  }

  function hexToUnit(hex) {
    var rgb = colorToRgb(hex);
    return [rgb[0] / 255, rgb[1] / 255, rgb[2] / 255];
  }

  window.setAuroraTarget = function (colors) {
    if (!glState) return;
    glState.from = glState.current.map(function (rgb) { return rgb.slice(); });
    glState.target = colors.map(hexToUnit);
    glState.started = performance.now();
    if (glState.reduced) renderAurora(performance.now());
  };

  function resizeAurora() {
    if (!glState) return;
    var dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2) * 0.75);
    var w = Math.floor(window.innerWidth * dpr);
    var h = Math.floor(window.innerHeight * dpr);
    glState.canvas.width = w;
    glState.canvas.height = h;
    glState.gl.viewport(0, 0, w, h);
  }

  function easeOutCubic(x) {
    return 1 - Math.pow(1 - x, 3);
  }

  function renderAurora(now) {
    var gl = glState.gl;
    var p = Math.min(1, (now - glState.started) / 1500);
    var e = easeOutCubic(p);
    glState.current = glState.current.map(function (_, index) {
      return [
        glState.from[index][0] + (glState.target[index][0] - glState.from[index][0]) * e,
        glState.from[index][1] + (glState.target[index][1] - glState.from[index][1]) * e,
        glState.from[index][2] + (glState.target[index][2] - glState.from[index][2]) * e
      ];
    });
    gl.uniform1f(glState.time, now / 1000);
    glState.current.forEach(function (rgb, index) {
      gl.uniform3f(glState.colorLocs[index], rgb[0], rgb[1], rgb[2]);
    });
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  function loopAurora(now) {
    renderAurora(now);
    requestAnimationFrame(loopAurora);
  }

  function init() {
    $("#paletteDots").innerHTML = palettes.map(function (palette) {
      return "<button class=\"palette-dot\" type=\"button\" data-palette=\"" + palette.id + "\" aria-label=\"" + palette.name + "\" title=\"" + palette.name + "\" style=\"background: linear-gradient(135deg," + palette.colors[0] + "," + palette.colors[1] + "," + palette.colors[4] + ")\"></button>";
    }).join("");
    $("#filterGrid").innerHTML = filters.map(function (filter) {
      return "<button class=\"filter-tile\" type=\"button\" data-filter=\"" + filter.id + "\"><i class=\"filter-thumb\"></i><span>" + filter.name + "</span></button>";
    }).join("");
    $("#curated").innerHTML = locations.slice(0, 8).map(function (loc) {
      return "<button class=\"chip\" type=\"button\" data-curated=\"" + escapeHtml(loc.city) + "\">" + escapeHtml(loc.city) + "</button>";
    }).join("");
    initAurora();
    initControls();
    render();
    setAuroraTarget(selectedPalette().colors);
  }

  init();
})();
`;

function markup(variant) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" href="data:,">
  <title>Geomood - Variant ${variant.letter} ${variant.name}</title>
  <style>${css}</style>
</head>
<body>
  <canvas id="aurora-bg" aria-hidden="true"></canvas>
  <div class="grain" aria-hidden="true"></div>
  <main class="app ${variant.id}">
    <header class="topbar">
      <div class="brand">
        <h1>Geomood</h1>
        <span class="variant-kicker">Variant ${variant.letter} / ${variant.name}</span>
      </div>
      <div class="top-actions">
        <span class="variant-kicker" id="resLabel">1290 x 2796</span>
        <button class="icon-button glass magnetic" type="button" aria-label="Shuffle curated location" onclick="document.querySelectorAll('[data-curated]')[Math.floor(Math.random()*8)].click()">↗</button>
      </div>
    </header>
    <section class="shell" aria-label="${variant.name} wallpaper customizer">
      <section class="main-stage" aria-label="Wallpaper preview">
        <div class="mockup-wrap">
          <div id="deviceMockup" class="device-mockup phone">
            <div class="device-frame"></div>
            <div class="screen">
              <canvas id="previewCanvas"></canvas>
              <div id="overlayText" class="overlay-text"></div>
            </div>
          </div>
        </div>
        <div class="meta-strip glass">
          <span class="meta-item"><span class="meta-label mono">Place</span><span class="meta-value" id="metaLocation"></span></span>
          <span class="meta-item"><span class="meta-label mono">Style</span><span class="meta-value" id="metaFilter"></span></span>
          <span class="meta-item"><span class="meta-label mono">Output</span><span class="meta-value" id="metaDevice"></span></span>
        </div>
      </section>
      <aside class="customizer glass" aria-label="Customizer panel">
        <div class="customizer-inner">
          <section class="control-group">
            <div class="control-head"><span class="control-label">Locate</span></div>
            <div class="location-shell">
              <input id="locationInput" class="search-input glass" type="search" autocomplete="off" aria-label="Search a location">
              <div id="results" class="results glass" role="listbox"></div>
            </div>
            <div id="curated" class="curated" aria-label="Curated locations"></div>
          </section>

          <section class="control-group">
            <div class="control-head"><span class="control-label">Style</span></div>
            <div id="filterGrid" class="filter-grid" aria-label="Filters"></div>
          </section>

          <section class="control-group">
            <div class="control-head"><span class="control-label">Color</span></div>
            <div id="paletteDots" class="palette-row glass" aria-label="Palettes"></div>
          </section>

          <section class="control-group">
            <div class="control-head"><span class="control-label">Device</span></div>
            <div class="device-row">
              <div class="tabs" role="tablist" aria-label="Device class">
                <button class="tab" type="button" data-device-class="phone" aria-label="iPhone"><span class="phone-icon"></span></button>
                <button class="tab" type="button" data-device-class="mac" aria-label="Mac"><span class="mac-icon"></span></button>
              </div>
              <select id="deviceSelect" class="glass-select" aria-label="Device variant"></select>
            </div>
          </section>

          <section class="control-group">
            <div class="control-head"><span class="control-label">Overlay</span></div>
            <div class="toggle-row">
              <button class="toggle" type="button" data-toggle="city">City</button>
              <button class="toggle" type="button" data-toggle="region">Region</button>
              <button class="toggle" type="button" data-toggle="coords">Coords</button>
            </div>
            <div id="phonePositions" class="position-grid phone" aria-label="Phone text position">
              <button class="position-btn" type="button" data-phone-pos="top">Top</button>
              <button class="position-btn" type="button" data-phone-pos="middle">Mid</button>
              <button class="position-btn" type="button" data-phone-pos="bottom">Bottom</button>
            </div>
            <div id="macPositions" class="position-grid mac" aria-label="Mac text position">
              <button class="position-btn" type="button" data-mac-pos="top-left">Top Left</button>
              <button class="position-btn" type="button" data-mac-pos="top-right">Top Right</button>
              <button class="position-btn" type="button" data-mac-pos="bottom-left">Bottom Left</button>
              <button class="position-btn" type="button" data-mac-pos="bottom-right">Bottom Right</button>
            </div>
          </section>

          <section class="control-group">
            <button id="downloadButton" class="download magnetic" type="button">
              <span id="downloadLabel" class="download-label">Download</span>
              <span id="resolutionHover" class="resolution-hover">1290 x 2796 PNG</span>
            </button>
          </section>
        </div>
      </aside>
    </section>
  </main>
  <footer class="footer-strip glass"><span>MIT</span><span class="attribution">Mapbox attribution required in production</span></footer>
  <script>${js}</script>
</body>
</html>`;
}

for (const variant of variants) {
  writeFileSync(join("design-exploration", variant.file), markup(variant));
}

console.log(`Generated ${variants.length} design variants.`);
