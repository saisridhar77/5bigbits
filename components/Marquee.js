import { marquee } from "@/lib/content";
export default function Marquee() {
  const run = [...marquee, ...marquee, ...marquee, ...marquee];
  return (
    <div className="border-y border-paper/15 overflow-hidden py-[22px] bg-lime text-ink">
      <div className="flex gap-12 whitespace-nowrap w-max animate-mq text-[clamp(28px,4vw,56px)] font-extrabold tracking-[-.03em]">
        {run.map((w, i) => (
          <span key={i} className="flex gap-12">
            <span className={i % 2 ? "font-serif italic font-normal" : ""}>{w}</span><span>&#10038;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
