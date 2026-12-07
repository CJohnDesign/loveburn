// Love Burn tokens, named by role. Colors are sampled from their own 2027
// mark (public/legacy/logo): navy #0A1637, amber #FB9F1A, coral #F93F59,
// and the cream their current site already uses (#FBF2E0).
// Each text pair has its WCAG contrast ratio beside it. AA needs 4.5 for
// body text and 3 for large text and controls.

export const palette = {
  night: "#070F26", // deepest ground. Navy, never pure black
  night2: "#0F1A3D", // raised surface on night
  sand: "#FBF2E0", // paper
  sand2: "#F3E4C6", // paper, one step down
  navy: "#0A1637", // ink on paper. The navy of the mark
  amber: "#FB9F1A", // the one accent. Fire, marquee bulbs, the top hat band
  coral: "#F93F59", // only inside the flame line gradient and the logo
  rust: "#9A3A08", // the accent as text on paper, where amber fails
} as const;

type Band = {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string; // accent used as text or line
  line: string;
  ring: string; // focus ring
};

// Bands. Each one restates its own ink and accent.
export const bands: Record<"night" | "paper" | "paperDark" | "ember", Band> = {
  night: {
    bg: palette.night,
    surface: palette.night2,
    ink: palette.sand, // 17.08 on night, 15.28 on night2
    muted: "rgba(251,242,224,0.74)", // 9.53 on night, 8.81 on night2
    accent: palette.amber, // 9.12 on night, 8.16 on night2
    line: "rgba(251,242,224,0.16)",
    ring: palette.amber, // 9.12 against night
  },
  // Paper in the light theme (the public default).
  paper: {
    bg: palette.sand,
    surface: palette.sand2,
    ink: palette.navy, // 15.96 on sand, 14.14 on sand2
    muted: "rgba(10,22,55,0.72)", // 6.80 on sand, 6.40 on sand2
    accent: palette.rust, // 6.33 on sand, 5.61 on sand2. Amber is 1.87 here, so it is never text on paper
    line: "rgba(10,22,55,0.16)",
    ring: palette.navy, // 15.96 against sand
  },
  // Paper in the dark theme: the reading bands turn to raised navy.
  paperDark: {
    bg: palette.night2,
    surface: "#16224A",
    ink: palette.sand, // 15.28
    muted: "rgba(251,242,224,0.74)", // 8.81
    accent: palette.amber, // 8.16
    line: "rgba(251,242,224,0.16)",
    ring: palette.amber,
  },
  // Ember: a short accent band. Navy ink on amber.
  ember: {
    bg: palette.amber,
    surface: "#FFB23F",
    ink: palette.navy, // 8.52 on amber
    muted: "rgba(10,22,55,0.8)", // 6.06 on amber
    accent: palette.navy,
    line: "rgba(10,22,55,0.24)",
    ring: palette.navy,
  },
};

const vars = (b: Band) =>
  `--bg:${b.bg};--surface:${b.surface};--ink:${b.ink};--muted:${b.muted};--accent:${b.accent};--line:${b.line};--ring:${b.ring};`;

// Injected once in the root layout. data-theme on <html> switches paper only.
export const themeCss = `
:root{--night:${palette.night};--night-2:${palette.night2};--sand:${palette.sand};--navy:${palette.navy};--amber:${palette.amber};--coral:${palette.coral};
--flame:linear-gradient(90deg,${palette.amber},${palette.coral});
--radius-control:6px;--radius-card:10px;${vars(bands.paper)}}
.band-night{${vars(bands.night)}}
.band-paper{${vars(bands.paper)}}
.band-ember{${vars(bands.ember)}}
[data-theme="dark"]{${vars(bands.paperDark)}}
[data-theme="dark"] .band-paper{${vars(bands.paperDark)}}
@media (prefers-color-scheme:dark){[data-theme="system"]{${vars(bands.paperDark)}}[data-theme="system"] .band-paper{${vars(bands.paperDark)}}}
`;
