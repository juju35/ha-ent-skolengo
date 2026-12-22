// ── The top bar's scenes ──
// One per tab, at the middle school: the corridor and its lockers, the board of the hall, the open schoolbag, the gym's
// scoreboard and the school office. `k` is the drawing kit (hdKit), `d` what the tab says (hdFacts); each gives its
// wall (day and night), what is behind it, its picture and the part kept on a phone.

const hdToday = (k, d) => {
  const { night, p, R, C, F, L, TL, T, I, glow, shade, box, card, books, kid, bag, backdrop } = k;
  const s = [];
  // The lockers, one open
  s.push([30, 170, 310, 450].map((x) => R(x, 0, 62, 3.4, night ? "#dff0ff" : "#fff", 1) + glow(x + 31, 5, 50, 12, "#fff", night ? 0.3 : 0.6)).join(""), shade(108, 80, 112));
  for (let i = 0; i < 10; i++) {
    const x = 4 + i * 21;
    const blue = i % 2 ? (night ? "#284f7d" : "#3f7fc8") : night ? "#2f5b8e" : "#5596dc";
    s.push(box(x, 10, 20, 70, blue, 1), L(`M${x + 5} 17h9M${x + 5} 20.5h9M${x + 5} 24h9`, "#fff", 1.1, 'opacity=".6"'), R(x + 14, 43, 2.6, 8, p.metal, 1), R(x + 5, 31, 9, 5, "#fff", 1, 'opacity=".35"'));
    if (i === 6) s.push(R(x + 1.5, 13, 17, 64, "#14243c", 1), R(x + 1.5, 36, 17, 2, "#8fb0d8"), books(x + 2.5, 36, 15, 17, 2), bag(x + 10, 77, 0.56, "#e2574c", "#a93931"), F(`M${x} 10l-11 5V84l11 -4Z`, night ? "#3a6a9f" : "#74aae6"), R(x - 8, 26, 6, 9, "#ffd257", 0.5));
  }
  s.push(kid(238, 80, 1.62, { top: "#3f8fe0", leg: "#2b3a55", bag: "#ef7f4d" }), kid(272, 80, 1.56, { top: "#d6568f", leg: "#3a3f5c", hair: "#2b2320", long: true, skin: "#c98f63", bag: "#4aa564" }));
  // The classroom's door
  s.push(R(296, 4, 58, 76, p.metal2, 1), box(300, 8, 50, 72, night ? "#6b4d35" : "#c98f5a", 1), R(308, 15, 34, 26, p.glass, 1), L("M325 15v26", p.metal2, 1.4), R(341, 46, 5, 3, p.metal, 1), R(300, 72, 50, 8, p.metal, 0, 'opacity=".6"'));
  // The sign: the lesson going on or the next one
  if (!d.closed) {
    const l = d.lesson;
    const color = l?.canceled ? "#e03131" : l ? "#2f6fde" : "#6b7a8c";
    s.push(card(362, 6, 190, 66, 7), R(362, 6, 60, 66, color, 7), R(412, 6, 10, 66, color));
    if (l) {
      s.push(T(392, l.room ? 36 : 44, 17, "#fff", l.time, 52), T(392, 53, 10, "#fff", l.room, 50), C(439, 25, 6, l.color), TL(450, 25.5, 12, p.ink, l.subject, 66, "", l.canceled ? 'text-decoration="line-through"' : ""), TL(450, 37, 8.6, p.mut, l.teacher, 66));
      const [soft, ink] = l.canceled ? (night ? ["#5a2329", "#ffb0b0"] : ["#fbdcdc", "#b3261e"]) : night ? ["#1f3f6e", "#a9cbff"] : ["#dbe8fd", "#1d52b5"];
      s.push(R(431, 47, 84, 16, soft, 8), T(473, 58.3, 8.8, ink, l.note, 74));
    } else s.push(I("sleep", 392, 39, 26, "#fff"), TL(431, 43, 10.5, p.mut, d.tr("no_more_lessons"), 84));
    s.push(C(534, 26, 10, d.todo.length ? "#f08c00" : "#2f9e44"), I(d.todo.length ? "pencil" : "checkBold", 534, 26, 12, "#fff"), T(534, 57, 13, p.ink, String(d.todo.length), 20));
  }
  return { wall: ["#e8f0fa", "#cbdbef", "#1c2940", "#121c2e"], back: backdrop({ floor: "tiles" }), scene: s.join(""), focus: d.closed ? [492, 84] : [426, 126] };
};

const hdTimetable = (k, d) => {
  const { night, p, R, C, L, A, TL, I, kid, clock, backdrop } = k;
  const s = [];
  // The stairs
  s.push(Array.from({ length: 7 }, (_, i) => R(0, 70 - i * 10, 84 - i * 12, 10, i % 2 ? (night ? "#4a4470" : "#b9b3e6") : night ? "#544e7e" : "#c8c3ee") + R(0, 70 - i * 10, 84 - i * 12, 2, "#fff", 0, 'opacity=".4"')).join(""), kid(63, 60, 1.05, { top: "#ef7f4d", bag: "#3f8fe0" }), L("M88 78V46L16 -12", p.metal2, 3), L("M72 66V34M54 50V18M36 34V3", p.metal2, 2));
  // The board of the hall: the lesson going on and the next ones
  s.push(L("M150 0v8M340 0v8", p.metal2, 4), R(108, 7, 276, 66, "#0b1d33", 5, 'opacity=".25"'), R(106, 5, 276, 66, "#141d2e", 5, 'stroke="#46566f" stroke-width="2"'), R(110, 9, 268, 12, "#2f6fde", 2), TL(116, 18.4, 8.6, "#fff", d.day, 170), I("door", 272, 15, 10, "#fff"), I("informationOutline", 312, 15, 10, "#fff"));
  d.coming.slice(0, 4).forEach((l, i) => {
    const y = 32 + i * 12;
    const [text, color] = l.canceled ? [d.tr("canceled"), "#ff7d7d"] : l.running ? [`→ ${l.end}`, "#5fe08e"] : ["", l.past ? "#6b7c95" : "#cfd9e8"];
    if (i % 2 === 0) s.push(R(110, y - 9, 268, 12, "#fff", 1, 'opacity=".06"'));
    s.push(TL(116, y, 10, "#ffd257", l.time, 40), TL(162, y, 10, "#fff", l.subject, 98, "", l.canceled ? 'text-decoration="line-through" opacity=".7"' : ""), TL(266, y, 10, "#a9cbff", l.room, 38), C(311, y - 3.5, 2.6, color, l.running ? 'class="hd-blink"' : ""), TL(318, y, 10, color, text, 58));
  });
  if (!d.coming.length) s.push(I("sleep", 244, 46, 26, "#6b7c95"));
  // The clock and the bell
  s.push(clock(424, 32, 24, d.clock, "#2f6fde"), A("sway", C(478, 22, 13, "#e2574c") + C(478, 22, 7, "#fff", 'opacity=".35"') + C(478, 22, 3, "#8f2f28")), R(474, 34, 8, 6, p.metal2, 1), A("glow", L("M496 14q5 8 0 16M502 10q8 12 0 24", "#e2574c", 2.2)));
  s.push(kid(456, 80, 1.05, { top: "#4aa564", hair: "#8a4a24", long: true, bag: "#8f6bd0" }), kid(520, 80, 1.5, { top: "#3f8fe0", leg: "#2b3a55", hair: "#2b2320", skin: "#a8714b", bag: "#f2b03d" }), kid(546, 80, 1.42, { top: "#f2b03d", leg: "#33486b" }));
  return { wall: ["#eceafd", "#d2cef8", "#232046", "#17142f"], back: backdrop({ pattern: "stone", floor: "concrete", skirt: false }), scene: s.join(""), focus: [396, 104] };
};

const hdHomework = (k, d) => {
  const { night, p, R, C, F, L, G, TL, T, I, shade, box, mark, backdrop } = k;
  const s = [];
  // The schoolbag lying open
  s.push(shade(112, 80, 112), F("M6 74Q0 34 26 22Q60 8 106 14L118 80H14Q8 80 6 74Z", night ? "#2c5aa6" : "#3f7fe0"), F("M14 72Q10 44 34 34Q62 26 98 30L106 72Q106 76 100 76H20Q15 76 14 72Z", night ? "#234a8c" : "#2f68c4"), R(26, 46, 56, 24, night ? "#1b3b71" : "#255aac", 5), L("M26 53H82", "#ffd257", 1.8, 'stroke-dasharray="3 2"'), R(50, 50, 9, 7, "#ffd257", 2), L("M20 28Q26 6 50 10", "#1b3b71", 5), F("M106 14Q124 22 126 48T118 80Q110 50 106 14Z", "#16294c"), I("starFourPoints", 92, 40, 13, "#fff", 'opacity=".6"'));
  // One book per subject of the homework
  const ICONS_OF = ["bookOpenPageVariant", "pencilRuler", "flask", "earth"];
  d.subjects.slice(0, 4).forEach(({ name, color }, i) => {
    const x = 128 + i * 46;
    const h = [58, 64, 58, 66][i];
    s.push(`<g transform="rotate(${[9, 4, 0, 0][i]} ${x} 80)">${R(x - 1, 82 - h, 42, h, "#0b1d33", 2, 'opacity=".2"')}${R(x - 2, 80 - h, 42, h, color, 2)}${R(x - 2, 80 - h, 6, h, "#000", 2, 'opacity=".18"')}${R(x + 7, 86 - h, 30, 13, "#fff", 1.5)}${T(x + 22, 95.6 - h, 7.6, "#33445c", name, 27)}${I(ICONS_OF[i], x + 22, 116 - h, 23, "#fff")}</g>`);
  });
  // The calculator and the compass
  s.push(G(334, 80, 1, box(-14, -48, 28, 48, night ? "#4b5a72" : "#3a475c", 4) + R(-10, -43, 20, 10, "#b8e0c2", 1.5) + T(1, -35, 7.6, "#22402f", "3.14") + Array.from({ length: 9 }, (_, i) => R(-10 + (i % 3) * 7.2, -28 + Math.floor(i / 3) * 8, 5.6, 5.6, i === 2 ? "#ef7f4d" : "#dfe5ec", 1.5)).join("")), G(372, 80, 1, L("M0 -62v8", p.metal2, 4) + C(0, -52, 4, p.metal2) + L("M0 -50L-12 0M0 -50L12 -4", night ? "#a9b7ca" : "#aab6c4", 3.4) + L("M12 -6L14 0", "#e2574c", 2.6)));
  // The list
  s.push(`<g transform="rotate(2 474 42)">${R(404, 5, 146, 72, "#0b1d33", 3, 'opacity=".18"')}${R(402, 3, 146, 72, night ? "#efe6b8" : "#fff6c9", 3)}${R(456, -2, 38, 9, "#e2574c", 1, 'opacity=".75"')}</g>`);
  const rows = [...d.todo.map((h) => ({ ...h, left: true })), ...d.done].slice(0, 3);
  rows.forEach((h, i) => {
    const y = 21 + i * 20;
    s.push(R(411, y - 7, 13, 13, "#fff", 3, `stroke="${h.left ? h.color : "#2f9e44"}" stroke-width="2"`), h.left ? "" : L(`M414 ${y - 0.5}l3 3.5l6 -8`, "#2f9e44", 2.6), TL(430, y + 2, 9.6, "#3d3414", h.title || h.subject, 108, "", h.left ? "" : 'text-decoration="line-through" opacity=".75"'), TL(430, y + 10.5, 7.6, h.left && h.soon ? "#b3261e" : "#6f6231", h.due, 90));
  });
  if (!rows.length) s.push(I("checkDecagram", 475, 40, 36, "#2f9e44"));
  if (d.todo.length > 3) s.push(mark(544, 8, "warn", `+${d.todo.length - 3}`));
  return { wall: ["#fff4e0", "#fddfae", "#33281a", "#221a10"], back: backdrop({}), scene: s.join(""), focus: [126, 92] };
};

const hdGrades = (k, d) => {
  const { night, p, R, C, L, T, I, shade, box, kid, backdrop } = k;
  const s = [];
  // The basket
  s.push(R(0, 6, 56, 38, p.paper, 2, 'stroke="#e2574c" stroke-width="2.4"'), R(18, 20, 20, 15, "none", 0, 'stroke="#e2574c" stroke-width="2"'), L("M16 41h24", "#e8622c", 3.4), L("M17 42l5 17M39 42l-5 17M24 42l3 17M32 42l-3 17M19 49h18M21 55h14", night ? "#cbd5e2" : "#fff", 1.4), C(70, 70, 10, "#ef8a3c"), L("M60 70h20M70 60v20M63 63q7 7 0 14M77 63q-7 7 0 14", "#7a3f14", 1.2));
  // The scoreboard: the student's average and the class's (or the latest grade when the school gives none)
  const right = d.group ? { text: d.group.text, icon: "accountGroup", label: d.tr("class_average") } : d.latest ? { text: d.latest.text, icon: "star", label: d.latest.subject } : null;
  const boards = right ? [[98, 84], [198, 84]] : [[112, 156]];
  s.push(L("M130 0v6M250 0v6", p.metal2, 4), R(92, 6, 200, 64, "#0b1d33", 6, 'opacity=".25"'), R(90, 4, 200, 64, "#17233a", 6, 'stroke="#4a5d7c" stroke-width="2"'));
  const color = { ok: "#5fe08e", active: "#7fc4ff", warn: "#ffb347", crit: "#ff7d7d" }[d.overall?.tone] || "#8fa3bd";
  [{ text: d.overall?.text || "–", label: d.first, color }, right && { ...right, color: "#ffd257" }].filter(Boolean).forEach((b, i) => {
    const [x, w] = boards[i];
    s.push(T(x + w / 2, 19, 9, "#a9cbff", b.label, w - 4), R(x, 24, w, 34, "#0a1120", 4), T(x + w / 2, 51, 29, b.color, b.text, w - 8));
  });
  const lit = d.overall ? Math.round(d.overall.value / 4) : 0;
  s.push([0, 1, 2, 3, 4].map((i) => C(170 + i * 10, 63.5, 1.8, i < lit ? "#5fe08e" : "#46566f")).join(""));
  // The high jump: over the class's bar, or still on the ground
  const over = d.overall && (d.group ? d.overall.value >= d.group.value : d.overall.value >= 10);
  s.push(shade(396, 80, 82), L("M330 80V12M436 80V12", p.metal2, 4), Array.from({ length: 6 }, (_, i) => L(`M328 ${22 + i * 9}h5M433 ${22 + i * 9}h5`, "#e2574c", 1.6)).join(""), L("M330 40H436", "#fff", 4.4), L("M330 40H436", "#e2574c", 4.4, 'stroke-dasharray="10 10"'), box(352, 64, 118, 16, "#3f7fe0", 4), R(352, 70, 118, 3, "#fff", 0, 'opacity=".4"'));
  const jumper = { top: "#ef7f4d", leg: "#22385c" };
  s.push(over ? `<g transform="translate(388 28) rotate(-78) translate(0 18)">${kid(0, 0, 1.08, { ...jumper, wave: true })}</g>` : kid(312, 80, 1.35, jumper));
  if (d.group) s.push(R(441, 33, 37, 14, "#e2574c", 7), T(459.5, 43.2, 8.8, "#fff", d.group.text, 31));
  // The podium
  s.push(shade(522, 80, 40), box(484, 60, 24, 20, "#b9c5d3", 1), box(508, 48, 24, 32, "#ffc531", 1), box(532, 66, 24, 14, "#d99663", 1), T(520, 68, 14, "#fff", "1"), T(496, 75, 11, "#fff", "2"), T(544, 77, 9, "#fff", "3"), I("trophy", 520, 31, 27, over ? "#f0a81a" : p.mut));
  return { wall: ["#fff0e2", "#fbd6b4", "#35261c", "#231811"], back: backdrop({ pattern: "plank", skirt: false }), scene: s.join(""), focus: right ? [94, 92] : [132, 116] };
};

const hdLife = (k, d) => {
  const { night, p, TONE, num, R, C, L, G, T, I, glow, shade, box, card, books, kid, backdrop } = k;
  const s = [];
  const wall = night ? "#2c6a73" : "#3f9aa5";
  const dark = night ? "#1f4d55" : "#2c7b86";
  // The waiting chairs, someone on them while a record is pending
  s.push(shade(56, 80, 56), [0, 1, 2].map((i) => box(4 + i * 36, 36, 30, 22, "#ef7f4d", 5) + box(2 + i * 36, 58, 34, 6, "#d5682f", 3)).join(""), L("M4 66H108M16 66v14M96 66v14", night ? "#a9b7ca" : "#aab6c4", 3.4), d.pending ? kid(56, 80, 1.3, { top: "#8f6bd0", sit: true }) : "", R(8, 4, 94, 22, "#fff", 3, `opacity="${night ? 0.9 : 1}"`), T(55, 19, 11, "#256a74", d.tr("school_life"), 84));
  // The office
  s.push(shade(212, 80, 88), R(126, 0, 172, 80, wall), R(134, 8, 156, 42, night ? "#24485a" : "#dff3fb", 2), glow(212, 26, 80, 30, "#fff4cf", night ? 0.35 : 0.6), R(140, 12, 40, 30, p.wood2, 1), books(142, 26, 36, 12, 3), books(142, 41, 36, 12, 1), R(141, 26, 38, 1.6, p.wood3), kid(216, 76, 1.62, { top: "#2f6fc4", hair: "#3a2a1e", long: true }), R(246, 26, 34, 22, "#22303f", 2), R(248.5, 28.5, 29, 17, "#8fc6ff", 1), L("M200 8l20 22", "#fff", 5, 'opacity=".16"'), box(120, 50, 184, 8, p.wood3), R(126, 58, 172, 22, dark), I("informationOutline", 212, 69, 17, "#fff"), G(164, 50, 1, C(0, -5, 6, "#ffd257") + R(-8, -2, 16, 3, "#a87a14", 1) + C(0, -11.5, 1.6, "#a87a14")));
  // The register
  s.push(card(320, 6, 236, 66, 7), R(320, 6, 236, 13, wall, 7), R(320, 13, 236, 6, wall), [0, 1, 2, 3].map((i) => R(350 + i * 56, 2, 5, 9, p.metal2, 2)).join(""));
  const cells = d.life.slice(0, 4);
  const w = 236 / Math.max(1, cells.length);
  cells.forEach(({ icon, label, count, tone }, i) => {
    const x = 320 + i * w;
    if (i) s.push(L(`M${num(x)} 28v36`, p.line, 1.2));
    s.push(C(x + w / 2 - 14, 38, 11, TONE[tone]), I(icon, x + w / 2 - 14, 38, 14, "#fff"), T(x + w / 2 + 14, 46, 22, p.ink, count, 24), T(x + w / 2, 64.5, 8.6, p.mut, label, w - 8));
  });
  return { wall: ["#e6f6f6", "#c0e4e6", "#17333a", "#0e2227"], back: backdrop({ floor: "tiles" }), scene: s.join(""), focus: [172, 110] };
};

export const HD_SCENES = { today: hdToday, timetable: hdTimetable, homework: hdHomework, grades: hdGrades, school_life: hdLife };
