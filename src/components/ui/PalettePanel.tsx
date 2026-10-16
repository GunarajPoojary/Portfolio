"use client";

import { useEffect, useState } from "react";

type Palette = Record<string, string>;

const GROUPS = [
  {
    title: "Page",
    fields: [
      { key: "page", label: "Page background", hint: "Behind the whole site" },
      { key: "text", label: "Page text", hint: "Body text, name, back-to-top hover, unselected filter chips" },
      { key: "muted", label: "Secondary text", hint: "Section subtitles, scroll hint, copyright" },
      { key: "divider", label: "Divider lines", hint: "Squiggly lines between sections" },
    ],
  },
  {
    title: "Cards & pills",
    fields: [
      { key: "card", label: "Card background", hint: "Nav bar, project, experience and bio cards" },
      { key: "card-line", label: "Card inner border", hint: "Thin line drawn inside each card" },
      { key: "ink", label: "Dark text & icons", hint: "Text on cards and bright buttons, footer icons" },
      { key: "paper", label: "Light tiles", hint: "Logo tile, photo frame, footer icon borders, resume hover" },
      { key: "pill", label: "Dark pill fill", hint: "Active nav button, date pill, fact boxes, tech chips, demo buttons" },
      { key: "pill-text", label: "Dark pill text", hint: "Text inside the dark pills" },
      { key: "chip", label: "Skill chip fill", hint: "Skill pills in the Bio card" },
      { key: "org", label: "Company name", hint: "Company line on experience cards, placeholder thumbnail" },
    ],
  },
  {
    title: "Section accents",
    fields: [
      { key: "home", label: "Home accent", hint: "Name highlight, start button, Home nav link, back-to-top, LinkedIn icon" },
      { key: "projects", label: "Projects accent", hint: "Projects heading, filter chips, link hover, Projects nav link, mail icon" },
      { key: "experience", label: "Experience accent", hint: "Experience heading, timeline, nav link, GitHub icon" },
      { key: "bio", label: "Bio accent", hint: "Bio heading, skill text, photo background, nav link, itch.io icon" },
    ],
  },
  {
    title: "Hero & nav",
    fields: [
      { key: "resume", label: "Resume button", hint: "Fill of the Resume button" },
      { key: "hello", label: "Greeting & name shadow", hint: "\"Hi, I'm\" text and the shadow behind the name" },
      { key: "tagline", label: "Tagline", hint: "Role line under the name" },
    ],
  },
  {
    title: "Status tabs",
    fields: [
      { key: "st-shipped", label: "Shipped", hint: "Tab on shipped projects" },
      { key: "st-ongoing", label: "On going", hint: "Tab on ongoing projects" },
      { key: "st-hold", label: "On hold", hint: "Tab on projects on hold" },
      { key: "st-canceled", label: "Canceled", hint: "Tab on canceled projects" },
    ],
  },
];

const PRESETS: { name: string; colors: Palette }[] = [
  {
    name: "Original",
    colors: { page: "#1a0f1f", text: "#f6e6ef", muted: "#c2a3b8", divider: "#4d2f57", card: "#f0d9e8", "card-line": "#a98aa0", ink: "#1f0f26", paper: "#f6e6ef", pill: "#1f0f26", "pill-text": "#f0d9e8", chip: "#2b1a33", org: "#8a2a5c", home: "#ff4fa3", projects: "#ffd84a", experience: "#ff7a59", bio: "#5fd3c8", resume: "#ff7a59", hello: "#ff7a59", tagline: "#5fd3c8", "st-shipped": "#5fd3c8", "st-ongoing": "#ffd84a", "st-hold": "#f6e6ef", "st-canceled": "#ff4fa3" },
  },
  {
    name: "Sunset",
    colors: { page: "#1f1018", text: "#fbeee6", muted: "#c9a5ad", divider: "#5a2e3d", card: "#f6e2d8", "card-line": "#b08c92", ink: "#2a1218", paper: "#fbeee6", pill: "#2a1218", "pill-text": "#f6e2d8", chip: "#331a26", org: "#a3345a", home: "#ff5ea8", projects: "#ff9f43", experience: "#ff6b6b", bio: "#c77dff", resume: "#ff6b6b", hello: "#ff6b6b", tagline: "#c77dff", "st-shipped": "#c77dff", "st-ongoing": "#ff9f43", "st-hold": "#fbeee6", "st-canceled": "#ff4fa3" },
  },
  {
    name: "Grape Soda",
    colors: { page: "#170f26", text: "#f3edfb", muted: "#b5a6d4", divider: "#3d2b66", card: "#e6dcf7", "card-line": "#9d8cc0", ink: "#1b1030", paper: "#f3edfb", pill: "#1b1030", "pill-text": "#e6dcf7", chip: "#251a40", org: "#6d3bb0", home: "#ff9ad5", projects: "#b6f24a", experience: "#ff7a59", bio: "#d58cff", resume: "#ff7a59", hello: "#ff7a59", tagline: "#d58cff", "st-shipped": "#d58cff", "st-ongoing": "#b6f24a", "st-hold": "#f3edfb", "st-canceled": "#ff4fa3" },
  },
  {
    name: "Forest & Peach",
    colors: { page: "#0f1f1a", text: "#f6efe4", muted: "#9fbfb0", divider: "#25483c", card: "#efe3d3", "card-line": "#8fae9f", ink: "#10231d", paper: "#f6efe4", pill: "#10231d", "pill-text": "#efe3d3", chip: "#17332b", org: "#2f7d5b", home: "#d9f99d", projects: "#ff9a76", experience: "#ff6b4a", bio: "#7bd88f", resume: "#ff6b4a", hello: "#ff6b4a", tagline: "#7bd88f", "st-shipped": "#7bd88f", "st-ongoing": "#ff9a76", "st-hold": "#f6efe4", "st-canceled": "#ff5c8a" },
  },
  {
    name: "Noir & Red",
    colors: { page: "#121212", text: "#f4f1ec", muted: "#a8a8a8", divider: "#3a3a3a", card: "#ece7e1", "card-line": "#8c8c8c", ink: "#151515", paper: "#f4f1ec", pill: "#151515", "pill-text": "#ece7e1", chip: "#1f1f1f", org: "#8a1f1f", home: "#ff5fa0", projects: "#ff4d4d", experience: "#ff8a3d", bio: "#b0b0b0", resume: "#ff8a3d", hello: "#ff8a3d", tagline: "#b0b0b0", "st-shipped": "#b0b0b0", "st-ongoing": "#ff4d4d", "st-hold": "#f4f1ec", "st-canceled": "#ff5fa0" },
  },
];

const DEFAULTS = PRESETS[0].colors;
const STORAGE_KEY = "palette-v2";

function apply(colors: Palette) {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(colors)) root.style.setProperty(`--${key}`, value);
}

export function PalettePanel() {
  const [open, setOpen] = useState(false);
  const [colors, setColors] = useState<Palette>(DEFAULTS);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const next = { ...DEFAULTS, ...(JSON.parse(saved) as Palette) };
      setColors(next);
      apply(next);
    } catch {
      return;
    }
  }, []);

  function update(partial: Palette) {
    const next = { ...DEFAULTS, ...partial };
    setColors(next);
    apply(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      return;
    }
  }

  function copyCss() {
    const body = Object.entries(colors)
      .map(([key, value]) => `  --${key}: ${value};`)
      .join("\n");
    navigator.clipboard
      .writeText(`:root {\n${body}\n}`)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => undefined);
  }

  return (
    <div className="pp">
      {open && (
        <div className="pp-panel" id="pp-panel" role="dialog" aria-label="Color palette tester">
          <div className="pp-presets">
            {PRESETS.map((p) => (
              <button key={p.name} type="button" className="pp-preset" onClick={() => update(p.colors)}>
                <span className="pp-sw">
                  {[p.colors.home, p.colors.projects, p.colors.experience, p.colors.bio].map((c, i) => (
                    <i key={i} style={{ background: c }} />
                  ))}
                </span>
                {p.name}
              </button>
            ))}
          </div>

          {GROUPS.map((g) => (
            <fieldset key={g.title} className="pp-group">
              <legend>{g.title}</legend>
              {g.fields.map((f) => (
                <label key={f.key} className="pp-field" title={f.hint}>
                  <input
                    type="color"
                    value={colors[f.key] ?? DEFAULTS[f.key]}
                    onChange={(e) => update({ ...colors, [f.key]: e.target.value })}
                  />
                  <span>
                    <b>{f.label}</b>
                    <small>{f.hint}</small>
                  </span>
                </label>
              ))}
            </fieldset>
          ))}

          <div className="pp-actions">
            <button type="button" onClick={copyCss}>
              {copied ? "Copied!" : "Copy CSS"}
            </button>
            <button type="button" onClick={() => update(DEFAULTS)}>
              Reset
            </button>
          </div>
        </div>
      )}
      <button
        type="button"
        className="pp-toggle"
        aria-expanded={open}
        aria-controls="pp-panel"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Palette"}
      </button>
    </div>
  );
}