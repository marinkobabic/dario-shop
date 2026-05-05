import type { CSSProperties } from "react";

const COLLECTIONS = ["Everyday", "Occasion", "Evening", "Signature"];

const C = {
  bg: "#0E0C0A",
  sur: "#171411",
  sur2: "#1F1B17",
  brd: "#2E2822",
  txt: "#F0EAE0",
  txt2: "#B8AFA4",
  mid: "#7A7068",
  terra: "#C0501F",
  gold: "#C8A84B",
  green: "#22c55e",
  red: "#ef4444",
  blue: "#3b82f6",
};

const inp: CSSProperties = {
  background: C.sur2,
  border: `1px solid ${C.brd}`,
  color: C.txt,
  borderRadius: 6,
  padding: "9px 12px",
  fontFamily: "inherit",
  fontSize: 13,
  width: "100%",
  boxSizing: "border-box",
  outline: "none",
};

export { C, COLLECTIONS, inp };
