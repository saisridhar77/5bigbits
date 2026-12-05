"use client";
import { useRef } from "react";
import { groups } from "@/lib/content";

export default function Work() {
  const shot = useRef(null);
  const frame = useRef(null);
  const show = (url) => {
    if (!url || !frame.current) return;
    if (frame.current.dataset.u !== url) { frame.current.src = url; frame.current.dataset.u = url; }
    shot.current.classList.add("opacity-100", "scale-100");
    shot.current.classList.remove("opacity-0", "scale-[.8]");
  };
  const hide = () => {
    shot.current.classList.remove("opacity-100", "scale-100");
    shot.current.classList.add("opacity-0", "scale-[.8]");
  };
  return (
    <section id="work" className="relative px-[4vw] py-[130px] bg-paper text-ink">
      <span className="eyebrow rev" style={{ color: "#c2300f" }}>/02 Selected work</span>
      <h2 className="h2 rev">Shipped, tested, <em>used.</em></h2>
      {groups.map((g) => (
        <div key={g.title} id={g.id} className="mt-20 scroll-mt-10">
          <div className="rev flex justify-between items-baseline border-b-2 border-ink pb-3.5 mb-2.5">
            <h3 className="text-[clamp(26px,3.4vw,44px)] tracking-[-.04em] font-bold">{g.title}</h3>
            <span className="mono">{g.note}</span>
          </div>
          {g.items.map((it) => {
            const Tag = it.url ? "a" : "div";
            return (
              <Tag key={it.n} href={it.url} target={it.url ? "_blank" : undefined} rel={it.url ? "noopener" : undefined}
                onMouseEnter={() => show(it.url)} onMouseLeave={hide}
                className={`row rev grid grid-cols-1 md:grid-cols-[70px_1.2fr_2fr_160px] gap-2.5 md:gap-6 items-center py-[26px] border-b border-ink/20 relative transition-all duration-300 hover:pl-[18px] hover:bg-lime ${it.ph ? "ph" : ""}`}>
                <span className="font-mono text-[13px]">{it.n}</span>
                <div>
                  <span className={`inline-block font-mono text-[11px] tracking-[.08em] uppercase px-2.5 py-1 rounded-full border border-ink mb-2.5 ${it.live ? "bg-ink text-lime" : ""}`}>{it.tag}</span>
                  <div className={`text-[clamp(24px,3vw,40px)] font-extrabold tracking-[-.04em] leading-none ${it.ph ? "text-mut" : ""}`}>{it.title}</div>
                </div>
                <p className="text-[#4b473f] leading-normal">{it.desc}</p>
                <span className="md:justify-self-end font-semibold flex gap-2 items-center">{it.label} {it.url && <span className="ar">{"\u2197"}</span>}</span>
              </Tag>
            );
          })}
        </div>
      ))}
      <div id="shot" ref={shot} className="shot fixed w-[300px] h-[190px] rounded-[14px] pointer-events-none z-[70] opacity-0 scale-[.8] -rotate-[4deg] -translate-x-1/2 -translate-y-1/2 transition duration-200 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,.35)]">
        <iframe ref={frame} tabIndex={-1} loading="lazy" title="Live site preview" className="w-full h-full border-0 block" />
      </div>
    </section>
  );
}
