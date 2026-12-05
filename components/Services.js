import { services } from "@/lib/content";

const Art = ({ i }) => {
  if (i === 0) return (
    <svg viewBox="0 0 300 190" fill="none" className="w-full h-[190px] mb-2.5"><rect className="w1" x="20" y="20" width="180" height="120" rx="14" stroke="#d4ff3a" strokeWidth="2" /><path d="M20 48h180" stroke="#d4ff3a" strokeWidth="2" /><rect className="w2" x="90" y="70" width="190" height="100" rx="14" fill="#d4ff3a" /><rect x="110" y="90" width="90" height="12" rx="6" fill="#0e0d0b" /><rect x="110" y="112" width="140" height="8" rx="4" fill="#0e0d0b" opacity=".5" /><path className="cur" d="M230 130l-6 28 8-6 6 12 6-3-6-12 10-2z" fill="#0e0d0b" stroke="#f2ecdf" /></svg>
  );
  if (i === 1) return (
    <svg viewBox="0 0 300 190" fill="none" className="w-full h-[190px] mb-2.5"><rect className="w1" x="40" y="20" width="150" height="150" rx="10" fill="#f2ecdf" /><g stroke="#0e0d0b" strokeWidth="3" strokeLinecap="round"><path d="M60 52h100M60 72h110M60 92h80M60 112h104M60 132h60" /></g><path className="w2" d="M170 150l70-90 22 16-70 92-30 8z" fill="#ff5a36" /><path d="M162 168l8-26 22 16z" fill="#0e0d0b" /><circle cx="250" cy="40" r="6" fill="#ff5a36" /></svg>
  );
  return (
    <svg viewBox="0 0 300 190" fill="none" className="w-full h-[190px] mb-2.5"><rect x="20" y="20" width="260" height="110" rx="12" stroke="#7cc4ff" strokeWidth="2" /><g className="ph" style={{ transformOrigin: "150px 130px" }}><rect x="40" y="90" width="10" height="30" fill="#7cc4ff" /><rect x="58" y="70" width="10" height="50" fill="#7cc4ff" /><rect x="76" y="82" width="10" height="38" fill="#7cc4ff" /></g><path d="M130 50l50 25-50 25z" fill="#7cc4ff" /><rect x="20" y="150" width="260" height="14" rx="7" fill="#1f1d19" /><rect className="w1" x="20" y="150" width="120" height="14" rx="7" fill="#7cc4ff" /><circle className="w1" cx="140" cy="157" r="11" fill="#f2ecdf" /></svg>
  );
};

export default function Services() {
  return (
    <section id="do" className="relative px-[4vw] py-[130px]">
      <span className="eyebrow rev">/01 What we do</span>
      <h2 className="h2 rev">Three crafts. <em>One</em> team.</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-[70px]">
        {services.map((s, i) => (
          <article key={s.no} className="card rev relative border border-paper/15 rounded-[28px] p-[34px] min-h-[520px] flex flex-col justify-between overflow-hidden bg-[#141310] transition duration-500 hover:-translate-y-2.5 hover:-rotate-[.6deg]" style={{ "--c": s.color }}>
            <div>
              <Art i={i} />
              <span className="mono" style={{ color: s.color }}>{s.no}</span>
              <h3 className="text-[44px] tracking-[-.04em] leading-none mt-3.5 mb-3.5 font-bold">{s.title}</h3>
              <p className="text-[#b9b3a4] leading-[1.55]">{s.text}</p>
              <ul className="list-none mt-[18px] flex flex-wrap gap-2">
                {s.tags.map((t) => <li key={t} className="border border-paper/15 rounded-full px-[13px] py-1.5 text-[13px] text-[#d8d2c3]">{t}</li>)}
              </ul>
            </div>
            <a className="mono mt-6" style={{ color: s.color }} href={s.href}>{s.cta} &darr;</a>
          </article>
        ))}
      </div>
    </section>
  );
}
