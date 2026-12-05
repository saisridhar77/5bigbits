import { steps, facts, site } from "@/lib/content";

export function Process() {
  return (
    <section id="process" className="relative px-[4vw] py-[130px]">
      <span className="eyebrow rev">/03 How it works</span>
      <h2 className="h2 rev">Simple. <em>Fast.</em> Yours.</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 mt-[70px] border-t border-paper/15">
        {steps.map(([n, t, p]) => (
          <div key={n} className="step rev py-[34px] pr-[26px] border-r border-paper/15 last:border-0">
            <span className="big block text-[90px] font-extrabold tracking-[-.06em] text-transparent [-webkit-text-stroke:1px_#f2ecdf]">{n}</span>
            <h4 className="text-2xl tracking-[-.03em] my-2 font-semibold">{t}</h4>
            <p className="text-[#b9b3a4] leading-normal">{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="relative px-[4vw] py-[130px] grid grid-cols-1 lg:grid-cols-2 gap-[6vw] items-center">
      <div className="rev">
        <span className="eyebrow">/04 About</span>
        <h2 className="h2">From a campus <em>by the sea.</em></h2>
        <p className="text-xl leading-[1.6] text-[#d3cdbd] mt-6">We are <b className="text-lime font-semibold">5bigbits</b>, freelancers from BITS Pilani, Goa Campus. We started by building real sites for our own campus and community, and now we take on small businesses and startups.</p>
        <p className="text-xl leading-[1.6] text-[#d3cdbd] mt-6">One team for the site, the words on it and the video that sends people to it. Student friendly rates, no agency overhead.</p>
      </div>
      <div className="rev grid grid-cols-2 gap-4">
        {facts.map(([b, s]) => (
          <div key={s} className="border border-paper/15 rounded-[22px] p-[26px] bg-[#141310]">
            <b className="block text-[46px] tracking-[-.05em] text-lime">{b}</b>
            <span className="text-mut">{s}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <>
      <section id="contact" className="relative text-center px-[4vw] py-[160px]" style={{ background: "radial-gradient(60% 60% at 50% 40%, rgba(255,90,54,.28), transparent 70%)" }}>
        <span className="eyebrow rev">/05 Let&apos;s talk</span>
        <h2 className="h2 rev mx-auto max-w-none text-[clamp(54px,12vw,200px)]">Let&apos;s build <span className="font-serif font-normal text-lime">yours.</span></h2>
        <p className="rev max-w-[480px] mx-auto my-[30px] text-[#cfc9ba] text-[19px] leading-normal">Tell us about your business. We will come back with ideas, not a sales pitch.</p>
        <div className="rev flex justify-center gap-3.5 flex-wrap">
          <a className="btn" href={site.whatsapp} target="_blank" rel="noopener">WhatsApp us &rarr;</a>
          <a className="btn btn-ghost" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="btn btn-ghost" href={site.github} target="_blank" rel="noopener">GitHub</a>
        </div>
      </section>
      <footer className="mono flex justify-between flex-wrap gap-2.5 px-[4vw] py-[26px] border-t border-paper/15 text-mut">
        <span>&copy; 2026 5bigbits</span><span>Made at BITS Goa</span>
      </footer>
    </>
  );
}
