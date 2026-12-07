// Love Burn tokens, named by role. Every color is sampled from their own
// 2027 SHOWTIME! poster, their flame wordmark, their 2027 mark, or is already
// on theloveburn.com (docs/research/current-site.md, "Colors").
// Each text pair has its WCAG contrast ratio beside it. AA needs 4.5 for
// body text and 3 for large text and controls.

export const palette = {
  night: "#070504", // the ground. Their site is black; the poster's night is a warm near-black
  coal: "#17100B", // raised surface on night: the poster's brown haze
  cream: "#FBF2E0", // ink. The cream already on their site
  gold: "#EFA625", // the face of the SHOWTIME! lettering
  goldHi: "#FFD772", // the lit top edge of the lettering
  goldLo: "#B95A07", // its shaded foot
  red: "#A6201C", // the show-bill red band (their site red #E93D3D, deepened so cream text passes)
  redHot: "#E93D3D", // their site red, for flame and large marks only
  yellow: "#FFE300", // the tip of the flame wordmark
  purple: "#260251", // the poster's stage light. Glow only, never a text color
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

// Bands. Each one restates its own ink and accent. The public site is night
// on every band, as their site and posters are. "paper" is the raised reading
// ground: still dark. There is no cream page.
export const bands: Record<"night" | "paper" | "ember", Band> = {
  night: {
    bg: palette.night,
    surface: palette.coal,
    ink: palette.cream, // 18.3 on night, 16.6 on coal
    muted: "rgba(251,242,224,0.78)", // 11.4 on night
    accent: palette.gold, // 9.9 on night, 9.0 on coal
    line: "rgba(239,166,37,0.28)",
    ring: palette.gold,
  },
  paper: {
    bg: palette.coal,
    surface: "#231810",
    ink: palette.cream, // 16.6
    muted: "rgba(251,242,224,0.78)", // 10.4
    accent: palette.gold, // 9.0
    line: "rgba(239,166,37,0.28)",
    ring: palette.gold,
  },
  // Ember: the red band of a show bill. Cream ink, gold-light accent.
  ember: {
    bg: palette.red,
    surface: "#8A1815",
    ink: palette.cream, // 6.9 on red
    muted: "rgba(251,242,224,0.9)", // 5.9
    accent: palette.goldHi, // 5.6 on red
    line: "rgba(255,215,114,0.45)",
    ring: palette.cream,
  },
};

const vars = (b: Band) =>
  `--bg:${b.bg};--surface:${b.surface};--ink:${b.ink};--muted:${b.muted};--accent:${b.accent};--line:${b.line};--ring:${b.ring};`;

// Injected once in the root layout. The old names (--sand, --amber, --navy,
// --coral) stay as aliases so the admin and form styles pick up the new tokens.
export const themeCss = `
:root{--night:${palette.night};--coal:${palette.coal};--cream:${palette.cream};--gold:${palette.gold};--gold-hi:${palette.goldHi};--gold-lo:${palette.goldLo};--red:${palette.red};--red-hot:${palette.redHot};--yellow:${palette.yellow};--purple:${palette.purple};
--night-2:${palette.coal};--sand:${palette.cream};--navy:${palette.night};--amber:${palette.gold};--coral:#FF7A6B;
--flame:linear-gradient(90deg,${palette.redHot},${palette.gold} 55%,${palette.yellow});
--foil:linear-gradient(180deg,${palette.goldHi} 0%,${palette.gold} 46%,${palette.goldLo} 100%);
--radius-control:4px;--radius-card:6px;${vars(bands.night)}}
.band-night{${vars(bands.night)}}
.band-paper{${vars(bands.paper)}}
.band-ember{${vars(bands.ember)}}
`;
