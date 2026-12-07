// 7 Dec review: brand copy of pk31/ui31 CalendarWeek (events pink #FF3D8B, the No-show charcoal #141414 instead of Google blue/red).
import React from "react";
import { UI } from "../../pk31/ui31";
import type { CalEvent } from "../../pk31/ui31";
export const CalendarBrand: React.FC<{ w: number; h: number; days: string[]; dates: number[]; month: string; events: CalEvent[]; pop: (i: number) => number; dead: (i: number) => number; hours?: [number, number] }> =
  ({ w, h, days, dates, month, events, pop, dead, hours = [9, 17] }) => {
    const k = w / 1000; const head = 150 * k; const gutter = 78 * k;
    const colW = (w - gutter) / days.length; const span = hours[1] - hours[0]; const rowH = (h - head) / span;
    return (
      <div style={{ width: w, height: h, background: "#fff", borderRadius: 28 * k, overflow: "hidden", position: "relative", fontFamily: UI,
        boxShadow: "0 40px 100px rgba(20,20,50,.18), 0 8px 24px rgba(20,20,50,.10)" }}>
        <div style={{ position: "absolute", left: 30 * k, top: 22 * k, fontSize: 34 * k, color: "#3c4043", fontWeight: 400 }}>{month}</div>
        {days.map((d, i) => (
          <div key={d} style={{ position: "absolute", left: gutter + i * colW, width: colW, top: 70 * k, textAlign: "center", color: "#70757a" }}>
            <div style={{ fontSize: 18 * k, fontWeight: 500, letterSpacing: 1 }}>{d}</div>
            <div style={{ fontSize: 40 * k, color: "#3c4043", marginTop: 2 * k }}>{dates[i]}</div>
          </div>
        ))}
        {Array.from({ length: span + 1 }).map((_, j) => (
          <div key={j} style={{ position: "absolute", left: gutter, right: 0, top: head + j * rowH, borderTop: "1px solid #E8EAED" }}>
            <div style={{ position: "absolute", left: -gutter + 10 * k, top: -11 * k, fontSize: 17 * k, color: "#70757a" }}>{j < span ? `${((hours[0] + j - 1) % 12) + 1} ${hours[0] + j < 12 ? "AM" : "PM"}` : ""}</div>
          </div>
        ))}
        {days.map((_, i) => <div key={i} style={{ position: "absolute", top: head, bottom: 0, left: gutter + i * colW, borderLeft: "1px solid #E8EAED" }} />)}
        {events.map((e, i) => {
          const p = pop(i); const d = dead(i);
          const bg = d > 0.5 ? "#141414" : "#FF3D8B"; const fg = "#fff";
          return (
            <div key={i} style={{ position: "absolute", left: gutter + e.day * colW + 6 * k, width: colW - 12 * k, top: head + (e.start - hours[0]) * rowH + 4 * k,
              height: (e.end - e.start) * rowH - 8 * k, borderRadius: 12 * k, background: bg, color: fg, padding: `${10 * k}px ${12 * k}px`, boxSizing: "border-box",
              opacity: Math.min(1, p * 2), transform: `scale(${0.7 + 0.3 * p})`, transformOrigin: "50% 0%",
              boxShadow: d > 0.5 ? "0 10px 30px rgba(20,20,20,.45)" : "0 6px 16px rgba(255,61,139,.3)" }}>
              <div style={{ fontSize: 27 * k, fontWeight: 700, lineHeight: 1.1 }}>{d > 0.5 ? "No-show" : e.title}</div>
              <div style={{ fontSize: 21 * k, marginTop: 4 * k, opacity: 0.92, textDecoration: d > 0.5 ? "line-through" : "none" }}>{e.time}</div>
            </div>
          );
        })}
      </div>
    );
  };
