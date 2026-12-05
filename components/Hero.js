import HeroArt from "./HeroArt";
export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center px-[4vw] pt-[140px] pb-[130px] overflow-hidden">
      <HeroArt />
      <span className="mono text-lime mb-6 relative z-[2]">Freelance studio / BITS Pilani, Goa Campus</span>
      <h1 className="font-extrabold text-[clamp(52px,10.5vw,170px)] leading-[.88] tracking-[-.055em] relative z-[2]">
        <span className="hline block overflow-hidden pb-[.06em]"><span className="i">Websites,</span></span>
        <span className="hline block overflow-hidden pb-[.06em]"><span className="i">words &amp; <span className="font-serif font-normal text-lime tracking-[-.03em]">film</span></span></span>
        <span className="hline block overflow-hidden pb-[.06em]"><span className="i">that land.</span></span>
      </h1>
      <p className="max-w-[520px] my-[38px] text-[19px] leading-normal text-[#cfc9ba] relative z-[2]">
        5bigbits is a small team of students at BITS Goa. We design sites, write the copy and cut the video, so your business looks sharp in one place.
      </p>
      <div className="flex gap-3.5 flex-wrap relative z-[2]">
        <a className="btn" href="#contact">Start a project <span>&rarr;</span></a>
        <a className="btn btn-ghost" href="#work">See the work</a>
      </div>
      <div className="mono absolute left-[4vw] bottom-9 flex gap-2.5 items-center text-mut">
        <i className="w-2 h-2 rounded-full bg-lime animate-pulse" /> Taking projects now
      </div>
    </section>
  );
}
