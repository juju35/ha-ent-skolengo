// ── The illustrated header's picture ──
// A middle school's corridor: the lockers (one open), the timetable on its board, a schoolbag and the classroom's door.
export const schoolRoomSvg = (night) => {
  const k = (day, dark) => (night ? dark : day);
  const lamp = (x) => `<rect x="${x}" y="3" width="34" height="2.2" rx="1" fill="${k("#fff", "#dff0ff")}"/>`;
  const locker = (_, i) => {
    const x = 226 + i * 17;
    return `<rect x="${x}" y="16" width="16" height="64" rx=".8" fill="${i % 2 ? k("#3f7fc8", "#284f7d") : k("#4f8fd8", "#2f5b8e")}"/><path d="M${x + 4} 22h8M${x + 4} 25h8M${x + 4} 28h8" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".6"/><rect x="${x + 12}" y="46" width="2" height="6" rx=".6" fill="#dfe5ea"/>`;
  };
  // The timetable: one letter per lesson, a column per day.
  const colors = { b: "#cfe6fb", o: "#fdebd0", g: "#d9f2de", v: "#e9e0fb" };
  const lessons = ["bobob", "gvgvg", "ogobo", "vgvgv", "bobob"].map((day, c) => [...day].map((x, r) => `<rect x="${359 + c * 6.4}" y="${20 + r * 6.5}" width="5.6" height="5.6" rx=".5" fill="${colors[x]}"/>`).join("")).join("");
  return `<rect x="200" y="0" width="230" height="3" fill="${k("#c3ccd6", "#4a5563")}"/>${[238, 300, 362].map(lamp).join("")}
    ${Array.from({ length: 7 }, locker).join("")}
    <rect x="295.5" y="18" width="13" height="60" fill="#182b45"/>
    <rect x="295.5" y="42" width="13" height="1.5" fill="#8fb0d8"/>
    <rect x="296.5" y="30" width="5" height="12" fill="#e2574c" rx="0.4"/>
    <rect x="301.9" y="33" width="5" height="9" fill="#f2b03d" rx="0.4"/>
    <path d="M297 78V58h9v20Z" fill="#d9574a"/>
    <path d="M294 16l-8 4V84l8 -4Z" fill="${k("#6aa3e3", "#3a6a9f")}"/>
    <rect x="354" y="12" width="40" height="44" fill="${k("#a87447", "#6b4d35")}" rx="1"/>
    <rect x="356.5" y="14.5" width="35" height="39" fill="#fffaf0"/>
    ${lessons}
    <circle cx="374" cy="14.5" r="1.4" fill="#e5383b"/>
    <g transform="translate(374 80) scale(0.92)"><path d="M-5 -25q0 -6 5 -6t5 6" stroke="#b86405" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-12 -18q0 -8 12 -8t12 8V-3q0 3 -3 3H-9q-3 0 -3 -3Z" fill="#e8890c"/><rect x="-8" y="-12" width="16" height="9" fill="#b86405" rx="2"/><path d="M-8 -9H8" stroke="#fff" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/><rect x="-2" y="-10.5" width="4" height="3.5" fill="#ffd257" rx="0.8"/></g>
    <rect x="402" y="20" width="24" height="60" fill="${k("#dfe7ee", "#59636f")}" rx="1"/>
    <rect x="405" y="24" width="18" height="20" fill="${k("#bfe2f7", "#ffd86b")}"/>
    <rect x="405" y="50" width="18" height="27" fill="#000" rx="0.6" opacity=".07"/>
    <rect x="420" y="52" width="2" height="7" fill="#8b98a8" rx="1"/>`;
};
